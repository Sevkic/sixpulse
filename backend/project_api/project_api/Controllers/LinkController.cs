using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Services;

namespace project_api.Controllers
{
    //[Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class LinkController : ControllerBase
    {
        private readonly ILinkService linkService;

        public LinkController(ILinkService linkService)
        {
            this.linkService = linkService;
        }

        [HttpGet]
        [Route("tasks/{taskId:long}/FirstLinks")]
        [ProducesResponseType(200, Type = typeof(List<LinkDto>))]
        public async Task<IActionResult> getFirstLink(long taskId)
        {
            var tasks = linkService.getFirstLinksForTask(taskId);

            if (tasks == null)
            {
                return NotFound();
            }

            return Ok(tasks);
        }

        [HttpGet]
        [Route("tasks/{taskId:long}/SecondLinks")]
        [ProducesResponseType(200, Type = typeof(List<LinkDto>))]
        public async Task<IActionResult> getSecondLink(long taskId)
        {
            var tasks = linkService.getSecondLinksForTask(taskId);

            if (tasks == null)
            {
                return NotFound();
            }

            return Ok(tasks);
        }

        public class TypeDto
        {
            public long FirstTaskId { get; set; }
            public long SecondTaskId { get; set; }
        }

        [HttpPost]
        [Route("tasks/LinkType")]
        public LinkType GetLinkType([FromBody] TypeDto type)
        {
            return linkService.GetLinkType(type.FirstTaskId, type.SecondTaskId);
        }

        [HttpPost]
        [Route("tasks/createLink")]
        public IActionResult createLink([FromBody] CreateLinkDto createLink)
        {
            return linkService.CreateLink(createLink) ? Ok() : NotFound();
        }


        [HttpPost]
        [Route("tasks/deleteLink")]
        public IActionResult deleteLink([FromBody] DeleteLinkDto deleteLink)
        {
            return linkService.DeleteLink(deleteLink) ? Ok() : NotFound();
        }
    }
}
