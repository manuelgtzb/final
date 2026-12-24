using System.Text.Json;

namespace LandingFinal.Api.Legal;

/// <summary>Un bloque de texto: un párrafo o una lista de puntos.</summary>
public sealed record TermsBlock(string? Paragraph, IReadOnlyList<string> Items);

public sealed record TermsSection(string Title, IReadOnlyList<TermsBlock> Blocks);

public sealed record TermsText(string Title, string Updated, IReadOnlyList<TermsSection> Sections, string Acceptance);

/// <summary>
/// Texto oficial de los términos (Legal/terms.json). El sitio muestra una copia idéntica
/// en web/src/app/terminos/terms.json; una prueba avisa si dejan de coincidir.
/// </summary>
public static class TermsDocument
{
    private static readonly Lazy<(string Version, Dictionary<string, TermsText> Texts)> Loaded = new(Load);

    public static string Version => Loaded.Value.Version;

    public static bool SupportsLanguage(string? language) => language is "es" or "en";

    public static TermsText Get(string language) => Loaded.Value.Texts[language];

    public static byte[] ReadResource(string name)
    {
        using var stream = typeof(TermsDocument).Assembly.GetManifestResourceStream(name)
            ?? throw new InvalidOperationException($"Embedded resource '{name}' was not found.");
        using var memory = new MemoryStream();
        stream.CopyTo(memory);
        return memory.ToArray();
    }

    private static (string, Dictionary<string, TermsText>) Load()
    {
        using var json = JsonDocument.Parse(ReadResource("terms.json"));
        var root = json.RootElement;
        var texts = new[] { "es", "en" }.ToDictionary(language => language, language => ReadText(root.GetProperty(language)));
        return (root.GetProperty("version").GetString()!, texts);
    }

    private static TermsText ReadText(JsonElement element) => new(
        element.GetProperty("title").GetString()!,
        element.GetProperty("updated").GetString()!,
        element.GetProperty("sections").EnumerateArray()
            .Select(section => new TermsSection(
                section.GetProperty("title").GetString()!,
                section.GetProperty("text").EnumerateArray().Select(ReadBlock).ToArray()))
            .ToArray(),
        element.GetProperty("acceptance").GetString()!);

    private static TermsBlock ReadBlock(JsonElement element) => element.ValueKind == JsonValueKind.Array
        ? new TermsBlock(null, element.EnumerateArray().Select(item => item.GetString()!).ToArray())
        : new TermsBlock(element.GetString()!, []);
}
