using System.Globalization;

namespace LandingFinal.Api.Legal;

public sealed record TermsSignature(string Name, string Email, string Language, DateTimeOffset AcceptedAt, string Folio);

/// <summary>PDF con los términos completos y, al final, quién los aceptó y cuándo.</summary>
public static class TermsPdf
{
    private const double Margin = 60;
    private const double ContentWidth = PdfWriter.PageWidth - Margin * 2;
    private const double Bottom = PdfWriter.PageHeight - 66;
    private const string Ink = "#1b1c1f";
    private const string Muted = "#6b6d73";
    private const string Gold = "#9a6f1f";

    // México eliminó el horario de verano en 2022: el centro del país (Tampico incluido) es UTC-6 todo el año
    private static readonly TimeSpan CentralMexico = TimeSpan.FromHours(-6);

    public static string FormatDate(DateTimeOffset value) => value.ToOffset(CentralMexico).ToString("dd/MM/yyyy", CultureInfo.InvariantCulture);

    public static string FormatTime(DateTimeOffset value) => value.ToOffset(CentralMexico).ToString("HH:mm:ss", CultureInfo.InvariantCulture);

    public static byte[] Build(TermsSignature signature)
    {
        var terms = TermsDocument.Get(signature.Language);
        var spanish = signature.Language == "es";
        var pdf = new PdfWriter();
        var top = 0d;

        void NewPage() { pdf.AddPage(); top = 62; }
        void Reserve(double height) { if (top + height > Bottom) NewPage(); }
        void Lines(string text, double size, bool bold, string color, double leading, double indent = 0)
        {
            foreach (var line in PdfWriter.Wrap(text, size, bold, ContentWidth - indent))
            {
                Reserve(leading);
                top += leading;
                pdf.Text(line, Margin + indent, top, size, bold, color);
            }
        }

        // Portada: franja oscura con el logo al centro
        pdf.AddPage();
        pdf.Rectangle(0, 0, PdfWriter.PageWidth, 118, "#0b0c0e");
        pdf.Rectangle(0, 118, PdfWriter.PageWidth, 2, "#d7aa55");
        pdf.Jpeg(TermsDocument.ReadResource("logo.jpg"), 988, 306, (PdfWriter.PageWidth - 220) / 2, 25, 220);
        top = 140;
        Lines(terms.Title, 22, true, Ink, 28);
        top += 2;
        Lines(terms.Updated, 9.5, false, Muted, 14);

        for (var index = 0; index < terms.Sections.Count; index++)
        {
            var section = terms.Sections[index];
            Reserve(66); // el título nunca queda solo al final de una hoja
            top += 14;
            Lines($"{index + 1}. {section.Title}", 12, true, Gold, 17);
            foreach (var block in section.Blocks)
            {
                top += 3;
                if (block.Paragraph is not null) Lines(block.Paragraph, 10, false, Ink, 14.5);
                foreach (var item in block.Items)
                {
                    Reserve(14.5);
                    pdf.Text("\u2022", Margin + 6, top + 14.5, 10, false, Gold);
                    Lines(item, 10, false, Ink, 14.5, indent: 18);
                }
            }
        }

        // La firma va completa en una misma hoja
        var nameLines = PdfWriter.Wrap(signature.Name, 15, true, ContentWidth - 40);
        var emailLines = PdfWriter.Wrap(signature.Email, 10, true, ContentWidth - 160);
        var boxHeight = 156 + nameLines.Count * 19 + emailLines.Count * 16;
        top += 26;
        Reserve(boxHeight);
        var box = top;
        pdf.Rectangle(Margin, box, ContentWidth, boxHeight, "#f6f1e6");
        pdf.Rectangle(Margin, box, 4, boxHeight, "#d7aa55");
        top = box + 12;
        Lines(spanish ? "Aceptación" : "Acceptance", 13, true, Ink, 17, indent: 20);
        top += 4;
        Lines(terms.Acceptance, 10, false, Ink, 14.5, indent: 20);
        top += 12;
        Lines(spanish ? "Nombre" : "Name", 9, false, Muted, 12, indent: 20);
        foreach (var line in nameLines) { top += 19; pdf.Text(line, Margin + 20, top, 15, true, Ink); }
        top += 14;
        (string Label, string Value)[] details =
        [
            .. emailLines.Select((line, index) => (index > 0 ? "" : spanish ? "Correo" : "Email", line)),
            (spanish ? "Fecha" : "Date", FormatDate(signature.AcceptedAt) + (spanish ? "" : " (dd/mm/yyyy)")),
            (spanish ? "Hora" : "Time", FormatTime(signature.AcceptedAt) + (spanish ? " (centro de México, UTC-6)" : " (central Mexico, UTC-6)")),
            (spanish ? "Folio y versión" : "Reference and version", $"{signature.Folio} / {TermsDocument.Version}")
        ];
        foreach (var (label, value) in details)
        {
            top += 16;
            pdf.Text(label, Margin + 20, top, 9.5, false, Muted);
            pdf.Text(value, Margin + 140, top, 10, true, Ink);
        }

        for (var page = 0; page < pdf.PageCount; page++)
        {
            var number = spanish ? $"Página {page + 1} de {pdf.PageCount}" : $"Page {page + 1} of {pdf.PageCount}";
            pdf.Text($"RomaLabs | {terms.Title} | Folio {signature.Folio}", Margin, PdfWriter.PageHeight - 34, 8, false, Muted, page);
            pdf.Text(number, PdfWriter.PageWidth - Margin - PdfWriter.MeasureText(number, 8, false), PdfWriter.PageHeight - 34, 8, false, Muted, page);
        }

        return pdf.Save($"{terms.Title} - {signature.Name}", signature.Language, signature.AcceptedAt);
    }
}
