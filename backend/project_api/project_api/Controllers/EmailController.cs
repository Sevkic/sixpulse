using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.AspNetCore.Mvc;
using MimeKit;
using MimeKit.Text;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;

namespace project_api.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class EmailController : ControllerBase
    {
        private readonly IEmailService emailService;

        public EmailController(IEmailService emailService)
        {
            this.emailService = emailService;
        }

        [HttpPost]
        public IActionResult SendEmail([FromBody] EmailDto request)
        {
            emailService.sendEmail(request);
            return Ok();
        }
    }
}
