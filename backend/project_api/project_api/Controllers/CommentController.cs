using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.Models;
using project_api.dto;
using project_api.Services;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CommentController : ControllerBase
    {

        private readonly CommentService service;


        public CommentController(CommentService service)
        {
            this.service = service;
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
        public async System.Threading.Tasks.Task saveCommentForTask(CommentDto comment)
        {
            await service.Save(comment);
        }

        [HttpPut]
        public async System.Threading.Tasks.Task updateComment(CommentDto comment)
        {
            await service.update(comment);
        }
    }
}
