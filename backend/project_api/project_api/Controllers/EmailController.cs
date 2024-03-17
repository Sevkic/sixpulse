using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.AspNetCore.Mvc;
using MimeKit;
using MimeKit.Text;

namespace project_api.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class EmailController : ControllerBase
    {

        [HttpPost]
        public IActionResult SendEmail(string body)
        {
            //var email = new MimeMessage();
            //email.From.Add(MailboxAddress.Parse("freda.klein@ethereal.email"));
            //email.To.Add(MailboxAddress.Parse("freda.klein@ethereal.email"));
            //email.Subject = "Test email subject";
            //email.Body = new TextPart(TextFormat.Html)
            //{
            //    Text = body
            //};

            //using var smtp = new SmtpClient();
            //smtp.Connect("smtp.ethereal.email",587,SecureSocketOptions.StartTls); //izabrati
            //smtp.Authenticate("freda.klein@ethereal.email", "7V9TGky1Ga1fWR1Jdp");
            //smtp.Send(email);
            //smtp.Disconnect(true);

            return Ok();
        }
    }
}
