using System.ComponentModel.DataAnnotations;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using LandingFinal.Api.Legal;

namespace LandingFinal.Api.Models;

public sealed class TermsAcceptanceRequest : IValidatableObject
{
    [Required]
    [StringLength(100, MinimumLength = 3)]
    [RegularExpression(@"^[\p{L}\p{M}'’ .\-]+$", ErrorMessage = "Name can only contain letters, spaces, hyphens, periods and apostrophes.")]
    public string? Name { get; set; }

    // A este correo se manda el enlace con los archivos finales
    [Required]
    [StringLength(254)]
    [RegularExpression(@"^[A-Za-z0-9._%+'\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$", ErrorMessage = "Email has an invalid format.")]
    public string? Email { get; set; }

    public bool Accepted { get; set; }

    [Required]
    public string? Language { get; set; }

    [Required]
    [StringLength(20)]
    public string? Version { get; set; }

    [Required]
    [StringLength(2048)]
    public string? TurnstileToken { get; set; }

    public void Normalize()
    {
        Name = Name is null ? null : Regex.Replace(Name.Normalize(NormalizationForm.FormC), @"\s+", " ").Trim();
        Email = Email?.Trim().ToLowerInvariant();
        TurnstileToken = TurnstileToken?.Trim();
    }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (!Accepted)
            yield return new ValidationResult("The terms must be accepted.", [nameof(Accepted)]);
        if (!TermsDocument.SupportsLanguage(Language))
            yield return new ValidationResult("Language must be es or en.", [nameof(Language)]);
        if (Name is not null && !PdfWriter.CanEncode(Name))
            yield return new ValidationResult("Name must use the Latin alphabet.", [nameof(Name)]);
    }

    public string CreateFingerprint() =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(string.Join('\n', "terms", Name, Email, Language, Version))));
}
