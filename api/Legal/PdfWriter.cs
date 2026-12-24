using System.Globalization;
using System.IO.Compression;
using System.Text;

namespace LandingFinal.Api.Legal;

/// <summary>
/// Generador mínimo de PDF (hojas carta, texto Helvetica, líneas, rectángulos y una imagen JPEG).
/// Usa las fuentes estándar del formato, así que no necesita paquetes ni fuentes instaladas en el servidor.
/// </summary>
public sealed class PdfWriter
{
    public const double PageWidth = 612;
    public const double PageHeight = 792;

    private readonly List<StringBuilder> pages = [];
    private (byte[] Data, int Width, int Height)? image;

    public int PageCount => pages.Count;

    public void AddPage() => pages.Add(new StringBuilder());

    /// <summary>Indica si el texto se puede escribir con las fuentes estándar (alfabeto latino occidental).</summary>
    public static bool CanEncode(string text) => text.All(character => TryEncode(character, out _));

    public static double MeasureText(string text, double size, bool bold)
    {
        var widths = bold ? BoldWidths : RegularWidths;
        return Encode(text).Sum(value => value >= 32 ? widths[value - 32] : 0) * size / 1000;
    }

    public static IReadOnlyList<string> Wrap(string text, double size, bool bold, double maxWidth)
    {
        var lines = new List<string>();
        var line = string.Empty;
        foreach (var word in text.Split(' ', StringSplitOptions.RemoveEmptyEntries))
        {
            var rest = word;
            var candidate = line.Length == 0 ? rest : $"{line} {rest}";
            if (MeasureText(candidate, size, bold) <= maxWidth)
            {
                line = candidate;
                continue;
            }

            if (line.Length > 0) lines.Add(line);

            // Una sola palabra más ancha que el renglón se corta para que nunca se salga de la hoja
            while (MeasureText(rest, size, bold) > maxWidth && rest.Length > 1)
            {
                var length = rest.Length - 1;
                while (length > 1 && MeasureText(rest[..length], size, bold) > maxWidth) length--;
                lines.Add(rest[..length]);
                rest = rest[length..];
            }

            line = rest;
        }

        if (line.Length > 0) lines.Add(line);
        return lines;
    }

    /// <summary>Escribe un renglón. La posición vertical se mide desde arriba de la hoja.</summary>
    public void Text(string text, double x, double top, double size, bool bold, string color, int? page = null)
    {
        var content = pages[page ?? pages.Count - 1];
        content.Append(CultureInfo.InvariantCulture, $"BT {Rgb(color)} rg /{(bold ? "F2" : "F1")} {N(size)} Tf {N(x)} {N(PageHeight - top)} Td (");
        foreach (var value in Encode(text))
        {
            if (value is (byte)'(' or (byte)')' or (byte)'\\') content.Append('\\').Append((char)value);
            else if (value is < 32 or > 126) content.Append('\\').Append(Convert.ToString(value, 8).PadLeft(3, '0'));
            else content.Append((char)value);
        }

        content.Append(") Tj ET\n");
    }

    public void Rectangle(double x, double top, double width, double height, string color) =>
        pages[^1].Append(CultureInfo.InvariantCulture, $"{Rgb(color)} rg {N(x)} {N(PageHeight - top - height)} {N(width)} {N(height)} re f\n");

    public void Jpeg(byte[] data, int pixelWidth, int pixelHeight, double x, double top, double width)
    {
        image = (data, pixelWidth, pixelHeight);
        var height = width * pixelHeight / pixelWidth;
        pages[^1].Append(CultureInfo.InvariantCulture, $"q {N(width)} 0 0 {N(height)} {N(x)} {N(PageHeight - top - height)} cm /Im1 Do Q\n");
    }

    public byte[] Save(string title, string language, DateTimeOffset createdAt)
    {
        using var output = new MemoryStream();
        var offsets = new List<long>();
        void Write(string value) => output.Write(Encoding.Latin1.GetBytes(value));
        void Begin() { offsets.Add(output.Position); Write($"{offsets.Count} 0 obj\n"); }
        void Object(string body) { Begin(); Write($"{body}\nendobj\n"); }
        void Stream(string dictionary, byte[] data)
        {
            Begin();
            Write($"<< {dictionary} /Length {data.Length} >>\nstream\n");
            output.Write(data);
            Write("\nendstream\nendobj\n");
        }

        // 1 catálogo, 2 páginas, 3 y 4 fuentes, 5 datos del documento, 6 imagen; luego hoja + contenido
        const int firstPage = 7;
        Write("%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n");
        Object($"<< /Type /Catalog /Pages 2 0 R /Lang ({language}) /ViewerPreferences << /DisplayDocTitle true >> >>");
        Object($"<< /Type /Pages /Count {pages.Count} /Kids [{string.Join(' ', pages.Select((_, index) => $"{firstPage + index * 2} 0 R"))}] >>");
        Object("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
        Object("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
        Object($"<< /Title <FEFF{Convert.ToHexString(Encoding.BigEndianUnicode.GetBytes(title))}> /Author (RomaLabs) /CreationDate (D:{createdAt.UtcDateTime:yyyyMMddHHmmss}Z) >>");
        if (image is { } jpeg)
            Stream($"/Type /XObject /Subtype /Image /Width {jpeg.Width} /Height {jpeg.Height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode", jpeg.Data);
        else
            Object("null");

        var images = image is null ? string.Empty : " /XObject << /Im1 6 0 R >>";
        for (var index = 0; index < pages.Count; index++)
        {
            Object($"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {N(PageWidth)} {N(PageHeight)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>{images} >> /Contents {firstPage + index * 2 + 1} 0 R >>");
            Stream("/Filter /FlateDecode", Compress(Encoding.ASCII.GetBytes(pages[index].ToString())));
        }

        var xref = output.Position;
        Write($"xref\n0 {offsets.Count + 1}\n0000000000 65535 f \n");
        foreach (var offset in offsets) Write($"{offset:D10} 00000 n \n");
        Write($"trailer\n<< /Size {offsets.Count + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n{xref}\n%%EOF\n");
        return output.ToArray();
    }

    private static byte[] Compress(byte[] data)
    {
        using var output = new MemoryStream();
        using (var zlib = new ZLibStream(output, CompressionLevel.Optimal, leaveOpen: true)) zlib.Write(data);
        return output.ToArray();
    }

    private static string N(double value) => value.ToString("0.##", CultureInfo.InvariantCulture);

    private static string Rgb(string hex) => string.Join(' ', new[] { 1, 3, 5 }
        .Select(start => (Convert.ToInt32(hex.Substring(start, 2), 16) / 255d).ToString("0.###", CultureInfo.InvariantCulture)));

    private static byte[] Encode(string text) => text.Select(character => TryEncode(character, out var value) ? value : (byte)'?').ToArray();

    // Windows-1252, la codificación de las fuentes estándar
    private static bool TryEncode(char character, out byte value)
    {
        if (character is >= ' ' and <= '~' or >= '\u00a0' and <= '\u00ff')
        {
            value = (byte)character;
            return true;
        }

        var index = Windows1252Extras.IndexOf(character);
        value = index >= 0 && character != '\0' ? (byte)(0x80 + index) : (byte)0;
        return value != 0;
    }

    private const string Windows1252Extras =
        "\u20ac\0\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\0\u017d\0" +
        "\0\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\0\u017e\u0178";

    // Ancho de cada carácter (32 a 255) en milésimas del tamaño de letra
    private static readonly int[] RegularWidths =
    [
        278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
        556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
        1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
        667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
        333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
        556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 750,
        556, 750, 222, 556, 333, 1000, 556, 556, 333, 1000, 667, 333, 1000, 750, 611, 750,
        750, 222, 222, 333, 333, 350, 556, 1000, 333, 1000, 500, 333, 944, 750, 500, 667,
        278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 552,
        400, 549, 333, 333, 333, 576, 537, 333, 333, 333, 365, 556, 834, 834, 834, 611,
        667, 667, 667, 667, 667, 667, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278,
        722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611,
        556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278,
        556, 556, 556, 556, 556, 556, 556, 549, 611, 556, 556, 556, 556, 500, 556, 500,
    ];

    private static readonly int[] BoldWidths =
    [
        278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278,
        556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611,
        975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778,
        667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556,
        333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611,
        611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 750,
        556, 750, 278, 556, 500, 1000, 556, 556, 333, 1000, 667, 333, 1000, 750, 611, 750,
        750, 278, 278, 500, 500, 350, 556, 1000, 333, 1000, 556, 333, 944, 750, 500, 667,
        278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 552,
        400, 549, 333, 333, 333, 576, 556, 333, 333, 333, 365, 556, 834, 834, 834, 611,
        722, 722, 722, 722, 722, 722, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278,
        722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611,
        556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556, 278, 278, 278, 278,
        611, 611, 611, 611, 611, 611, 611, 549, 611, 611, 611, 611, 611, 556, 611, 556,
    ];
}
