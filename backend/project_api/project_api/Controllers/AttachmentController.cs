using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Services;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AttachmentController : Controller
    {

        private readonly IAttachmentService _attachmentService;

        public AttachmentController(IAttachmentService attachmentService)
        {
            _attachmentService = attachmentService;
        }

        [HttpPut]
        [Route("/delete/{Id:long}")]
        public async Task<IActionResult> Delete([FromRoute] long Id)
        {
            bool response = await _attachmentService.Delete(Id);

            if (!response)
            {
                return NotFound(new {message = "Not found"});
            }

            return Ok(new {message = "Attachment deleted"});
        }

        [HttpGet("{id}")]
        public IActionResult GetAttachment(long id)
        {
            Attachment a = _attachmentService.GetAttachment(id);

            if(a == null)
            {
                return NotFound(new {message = "Attachment dont exists!"});
            }

            var bytes = System.IO.File.ReadAllBytes(a.Url);

            var filename = Path.GetFileName(a.Url);

            switch (Path.GetExtension(filename))
            {
                case ".png":
                    return new FileStreamResult(new MemoryStream(bytes), "image/png");
                case ".pdf":
                    return new FileStreamResult(new MemoryStream(bytes), "application/pdf");
                case ".jpg":
                case ".jpeg":
                    return new FileStreamResult(new MemoryStream(bytes), "image/jpeg");
                case ".doc":
                    return new FileStreamResult(new MemoryStream(bytes), "application/msword");
                case ".docx":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
                case ".xls":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.ms-excel");
                case ".xlsx":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                case ".ppt":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.ms-powerpoint");
                case ".pptx":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.openxmlformats-officedocument.presentationml.presentation");
                case ".xml":
                    return new FileStreamResult(new MemoryStream(bytes), "application/xml");
                case ".txt":
                    return new FileStreamResult(new MemoryStream(bytes), "text/plain");
                default:
                    return new FileStreamResult(new MemoryStream(bytes), "application/octet-stream") { FileDownloadName = filename };
            }
        }

    }
}
