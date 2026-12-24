using System.IO.Compression;
using System.Net;
using System.Text;
using System.Text.Json;
using LandingFinal.Api.Legal;
using LandingFinal.Api.Models;
using LandingFinal.Api.Options;
using LandingFinal.Api.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace LandingFinal.Api.Tests;

public sealed class TermsAcceptanceTests
{
    private static readonly DateTimeOffset AcceptedAt = DateTimeOffset.Parse("2026-12-24T03:05:09Z");

    [Fact]
    public void WebCopyOfTheTermsMatchesTheApi()
    {
        var root = new DirectoryInfo(AppContext.BaseDirectory);
        while (root is not null && !File.Exists(Path.Combine(root.FullName, "LandingFinal.sln"))) root = root.Parent;
        Assert.NotNull(root);

        static string Read(params string[] path) => File.ReadAllText(Path.Combine(path)).ReplaceLineEndings("\n");
        Assert.Equal(
            Read(root.FullName, "api", "Legal", "terms.json"),
            Read(root.FullName, "web", "src", "app", "terminos", "terms.json"));
    }

    [Theory]
    [InlineData("es")]
    [InlineData("en")]
    public void Pdf_ContainsEverySectionAndTheSignature(string language)
    {
        var pdf = TermsPdf.Build(new TermsSignature("José Ñúñez-O’Farrill (prueba)", "jose.prueba@example.com", language, AcceptedAt, "ABC1234567"));
        var output = Environment.GetEnvironmentVariable("TERMS_PDF_OUTPUT");
        if (output is not null) File.WriteAllBytes(Path.Combine(output, $"terminos-{language}.pdf"), pdf);

        var text = ReadPdfText(pdf);
        var terms = TermsDocument.Get(language);
        Assert.StartsWith("%PDF-1.4", Encoding.ASCII.GetString(pdf, 0, 8));
        foreach (var word in terms.Sections.SelectMany(section => section.Blocks)
                     .SelectMany(block => block.Items.Append(block.Paragraph ?? "")).Append(terms.Acceptance)
                     .Concat(terms.Sections.Select(section => section.Title)))
        {
            Assert.Contains(Squash(word), text);
        }

        Assert.Contains(Squash("José Ñúñez-O’Farrill (prueba)"), text);
        Assert.Contains("23/12/2026", text); // 03:05 UTC todavía es el día anterior en México
        Assert.Contains("21:05:09", text);
        Assert.Contains("ABC1234567", text);
        Assert.Contains("jose.prueba@example.com", text);
    }

    [Theory]
    [InlineData("Ana", true, "es", null)]
    [InlineData("José Ñúñez", true, "en", null)]
    [InlineData("Ana", false, "es", "accepted")]
    [InlineData("  ", true, "es", "name")]
    [InlineData("Ana <b>", true, "es", "name")]
    [InlineData("Анна Петрова", true, "es", "name")]
    [InlineData("Ana", true, "fr", "language")]
    public void Validation_RequiresNameLanguageAndAcceptance(string name, bool accepted, string language, string? invalidField)
    {
        var request = new TermsAcceptanceRequest { Name = name, Email = "ana@example.com", Accepted = accepted, Language = language, Version = TermsDocument.Version, TurnstileToken = "token" };
        request.Normalize();
        var errors = RequestValidator.Validate(request);

        if (invalidField is null) Assert.Empty(errors);
        else Assert.Contains(invalidField, errors.Keys);
    }

    [Theory]
    [InlineData(" Ana.Lopez+web@Mail.Example.com ", true)]
    [InlineData(null, false)]
    [InlineData("ana@example", false)]
    [InlineData("ana example@mail.com", false)]
    [InlineData("ana@example.com, otro@example.com", false)]
    public void Validation_ChecksTheEmail(string? email, bool valid)
    {
        var request = new TermsAcceptanceRequest { Name = "Ana", Email = email, Accepted = true, Language = "es", Version = TermsDocument.Version, TurnstileToken = "token" };
        request.Normalize();
        var errors = RequestValidator.Validate(request);

        if (valid) Assert.Empty(errors);
        else Assert.Contains("email", errors.Keys);
    }

    [Fact]
    public async Task Email_AttachesThePdfAndEscapesTheName()
    {
        var handler = new CapturingHandler();
        var service = new TermsAcceptanceEmailService(CreateSender(handler));

        var result = await service.SendAsync(new TermsSignature("Ana <b>", "ana@example.com", "es", AcceptedAt, "ABC1234567"), Guid.NewGuid(), default);

        Assert.Equal(ContactEmailSendStatus.Sent, result.Status);
        using var json = JsonDocument.Parse(handler.Body!);
        var attachment = Assert.Single(json.RootElement.GetProperty("attachments").EnumerateArray());
        Assert.Equal("RomaLabs-terminos-ABC1234567.pdf", attachment.GetProperty("filename").GetString());
        Assert.StartsWith("%PDF", Encoding.ASCII.GetString(attachment.GetProperty("content").GetBytesFromBase64()));
        Assert.DoesNotContain("<b>", json.RootElement.GetProperty("html").GetString());
        Assert.Equal("ana@example.com", json.RootElement.GetProperty("reply_to").GetString());
    }

    [Fact]
    public async Task ContactEmail_KeepsItsFormatWithoutAttachments()
    {
        var handler = new CapturingHandler();
        var service = new ContactEmailService(CreateSender(handler), Microsoft.Extensions.Options.Options.Create(EmailOptions));

        var result = await service.SendAsync(
            new ContactRequest { Name = "Ada", Email = "ada@example.com", Project = "Un sitio web", Budget = 2000, Currency = "MXN" },
            AcceptedAt, Guid.Parse("11111111-1111-1111-1111-111111111111"), default);

        Assert.Equal(ContactEmailSendStatus.Sent, result.Status);
        Assert.Equal("contact-11111111111111111111111111111111", handler.IdempotencyKey);
        using var json = JsonDocument.Parse(handler.Body!);
        Assert.Equal("ada@example.com", json.RootElement.GetProperty("reply_to").GetString());
        Assert.Equal("Nueva solicitud de proyecto | Roma Labs", json.RootElement.GetProperty("subject").GetString());
        Assert.False(json.RootElement.TryGetProperty("attachments", out _));
    }

    private static readonly ContactEmailOptions EmailOptions = new() { To = "to@example.com", From = "from@example.com", LogoUrl = "https://example.com/logo.png" };

    private static ResendEmailSender CreateSender(HttpMessageHandler handler) => new(
        new FakeHttpClientFactory(handler),
        Microsoft.Extensions.Options.Options.Create(new ResendOptions { ApiKey = "test" }),
        Microsoft.Extensions.Options.Options.Create(EmailOptions),
        NullLogger<ResendEmailSender>.Instance);

    private static string Squash(string value) => string.Concat(value.Where(character => !char.IsWhiteSpace(character)));

    // Descomprime cada hoja y junta el texto que se dibuja en ella
    private static string ReadPdfText(byte[] pdf)
    {
        var raw = Encoding.Latin1.GetString(pdf);
        var result = new StringBuilder();
        const string marker = "/FlateDecode /Length ";
        for (var start = raw.IndexOf(marker, StringComparison.Ordinal); start >= 0; start = raw.IndexOf(marker, start + 1, StringComparison.Ordinal))
        {
            var length = int.Parse(raw[(start + marker.Length)..raw.IndexOf(' ', start + marker.Length)]);
            var data = raw.IndexOf("stream\n", start, StringComparison.Ordinal) + 7;
            using var zlib = new ZLibStream(new MemoryStream(pdf, data, length), CompressionMode.Decompress);
            using var reader = new StreamReader(zlib, Encoding.ASCII);
            while (reader.ReadLine() is { } line)
            {
                if (!line.EndsWith(") Tj ET", StringComparison.Ordinal) || line.Contains("/F1 8 Tf")) continue; // sin pie de página
                var bytes = new List<byte>();
                for (var index = line.IndexOf('(') + 1; index < line.Length - 7; index++)
                {
                    if (line[index] != '\\') bytes.Add((byte)line[index]);
                    else if (char.IsDigit(line[index + 1])) { bytes.Add(Convert.ToByte(line.Substring(index + 1, 3), 8)); index += 3; }
                    else bytes.Add((byte)line[++index]);
                }

                Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
                var text = Encoding.GetEncoding(1252).GetString(bytes.ToArray());
                if (text != "\u2022") result.Append(Squash(text));
            }
        }

        return result.ToString();
    }

    private sealed class FakeHttpClientFactory(HttpMessageHandler handler) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new(handler, disposeHandler: false) { BaseAddress = new Uri("https://resend.test/") };
    }

    private sealed class CapturingHandler : HttpMessageHandler
    {
        public string? Body { get; private set; }
        public string? IdempotencyKey { get; private set; }

        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Body = await request.Content!.ReadAsStringAsync(cancellationToken);
            IdempotencyKey = request.Headers.GetValues("Idempotency-Key").Single();
            return new HttpResponseMessage(HttpStatusCode.OK) { Content = new StringContent("{\"id\":\"email-1\"}", Encoding.UTF8, "application/json") };
        }
    }
}
