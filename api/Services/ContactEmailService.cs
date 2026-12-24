using LandingFinal.Api.Email;
using LandingFinal.Api.Models;
using LandingFinal.Api.Options;
using Microsoft.Extensions.Options;

namespace LandingFinal.Api.Services;

public interface IContactEmailService
{
    Task<ContactEmailSendResult> SendAsync(ContactRequest request, DateTimeOffset submittedAt, Guid idempotencyKey, CancellationToken cancellationToken);
}

public sealed class ContactEmailService(
    ResendEmailSender sender,
    IOptions<ContactEmailOptions> contactOptions) : IContactEmailService
{
    public Task<ContactEmailSendResult> SendAsync(
        ContactRequest request,
        DateTimeOffset submittedAt,
        Guid idempotencyKey,
        CancellationToken cancellationToken)
    {
        var content = ContactEmailTemplate.Build(request, submittedAt, contactOptions.Value.LogoUrl);
        return sender.SendAsync(
            new OutgoingEmail(
                "Nueva solicitud de proyecto | Roma Labs",
                content.Html,
                content.Text,
                $"contact-{idempotencyKey:N}",
                request.Email),
            cancellationToken);
    }
}
