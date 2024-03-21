using project_api.dto;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IEmailService
    {
        void sendEmail(EmailDto request);
    }
}
