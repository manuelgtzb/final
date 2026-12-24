using System.Text.Encodings.Web;
using LandingFinal.Api.Legal;

namespace LandingFinal.Api.Services;

/// <summary>Envía a RomaLabs el PDF de los términos con el nombre, el correo, la fecha y la hora de quien los aceptó.</summary>
public sealed class TermsAcceptanceEmailService(ResendEmailSender sender)
{
    public Task<ContactEmailSendResult> SendAsync(TermsSignature signature, Guid idempotencyKey, CancellationToken cancellationToken)
    {
        var date = TermsPdf.FormatDate(signature.AcceptedAt);
        var time = $"{TermsPdf.FormatTime(signature.AcceptedAt)} (centro de México)";
        var name = HtmlEncoder.Default.Encode(signature.Name);
        var email = HtmlEncoder.Default.Encode(signature.Email);
        var html = $"""
            <!doctype html>
            <html lang="es">
              <body style="margin:0;padding:32px 16px;background:#090a0c;font-family:Arial,sans-serif;color:#f4f0e8;">
                <div style="max-width:560px;margin:0 auto;padding:32px;background:#17181b;border:1px solid #d7aa55;">
                  <h1 style="margin:0 0 20px;font-size:24px;line-height:32px;color:#d7aa55;">Términos y condiciones aceptados</h1>
                  <p style="margin:0 0 8px;font-size:18px;line-height:26px;color:#f4f0e8;"><strong>{name}</strong></p>
                  <p style="margin:0 0 8px;font-size:15px;line-height:24px;"><a href="mailto:{email}" style="color:#f0c86b;">{email}</a></p>
                  <p style="margin:0 0 20px;font-size:15px;line-height:24px;color:#c9c9c9;">{date}, {time}<br>Folio {signature.Folio}, versión {TermsDocument.Version}</p>
                  <p style="margin:0;font-size:15px;line-height:24px;color:#c9c9c9;">Envía a ese correo el enlace de Google Drive con los archivos finales. El PDF adjunto incluye los términos completos y los datos de la aceptación.</p>
                </div>
              </body>
            </html>
            """;
        var text = $"""
            TÉRMINOS Y CONDICIONES ACEPTADOS

            Nombre: {signature.Name}
            Correo: {signature.Email}
            Fecha: {date}
            Hora: {time}
            Folio: {signature.Folio}
            Versión: {TermsDocument.Version}

            El PDF adjunto incluye los términos completos y los datos de la aceptación.
            """;

        return sender.SendAsync(
            new OutgoingEmail(
                $"Términos aceptados: {signature.Name} | Roma Labs",
                html,
                text,
                $"terms-{idempotencyKey:N}",
                ReplyTo: signature.Email,
                Attachments: [new EmailAttachment($"RomaLabs-terminos-{signature.Folio}.pdf", TermsPdf.Build(signature))]),
            cancellationToken);
    }
}
