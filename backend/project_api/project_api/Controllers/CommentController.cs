using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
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
        public async Task<IActionResult> getCommentsForTask(long taskId)
        {
            return await service.GetCommentsForTask(taskId) != null ? Ok(service.GetCommentsForTask(taskId)) : BadRequest();
        }
    }
}
