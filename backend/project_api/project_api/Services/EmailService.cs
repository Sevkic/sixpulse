using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using MimeKit.Text;
using Microsoft.Extensions.Configuration;
using System;

namespace project_api.Services
{
    public class EmailService : IEmailService
    {
        private readonly IConfiguration configuration;

        public EmailService(IConfiguration configuration)
        {
            this.configuration = configuration;
        }

        public void sendEmail(EmailDto request)
        {
            if (string.IsNullOrEmpty(request.To))
            {
                throw new ArgumentException("To address is required.");
            }

            var email = new MimeMessage();
            email.From.Add(MailboxAddress.Parse(configuration.GetSection("EmailConfiguration:UserName").Value));
            email.To.Add(MailboxAddress.Parse(request.To));
            email.Subject = request.Subject;

            var emailBody = EmailTemplate.GenerateEmailBody(request.Body);

            email.Body = new TextPart(TextFormat.Html)
            {
                Text = emailBody
            };

            using var smtp = new SmtpClient();
            try
            {
                smtp.Connect(configuration.GetSection("EmailConfiguration:Host").Value, 587, SecureSocketOptions.StartTls);
                smtp.Authenticate(configuration.GetSection("EmailConfiguration:UserName").Value, configuration.GetSection("EmailConfiguration:Password").Value);
                smtp.Send(email);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error sending email: {ex.Message}");
                throw;
            }
            finally
            {
                smtp.Disconnect(true);
            }
        }
    }
}
