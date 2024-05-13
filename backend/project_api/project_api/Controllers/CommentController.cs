using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.Models;
using project_api.dto;
using project_api.Services;
using project_api.Interfaces.ServiceInterface;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CommentController : ControllerBase
    {

        private readonly CommentService service;
        private readonly IAttachmentService attachmentService;
        private readonly FileService fileService;

        public CommentController(CommentService service, FileService fileService, IAttachmentService attachmentService)
        {
            this.service = service;
            this.fileService = fileService;
            this.attachmentService = attachmentService;
        }

        [HttpGet]
        public IActionResult getCommentsForTask(long taskId)
        {
            return service.GetCommentsForTask(taskId) != null ? Ok(service.GetCommentsForTask(taskId)) : BadRequest();
        }

        [HttpDelete]
        public void deleteComment(long commentId)
        {
            service.deleteComment(commentId);
        }

        [HttpPost]
        public async System.Threading.Tasks.Task<Comment> saveCommentForTask(CommentDto comment)
        {
            return await service.Save(comment);
        }

        [HttpPut]
        public async System.Threading.Tasks.Task updateComment(CommentDto comment)
        {
            await service.update(comment);
        }

        [HttpGet("getAllCommentAttachments/{{commentId}}")]
        public List<Attachment> getCommentAttachments(int commentId)
        {
            return attachmentService.GetAttachmentForComment(commentId);
        }

        [HttpPost("upload/{commentId}")]
        public void uploadCommentFile([FromRoute] long commentId, IFormFile file)
        {
            String path = "..\\..\\..\\..\\Files\\Comment\\" + commentId;

            fileService.SaveFile(file, path, commentId, EntityAttachmentType.Comment);
        }
    }
}
