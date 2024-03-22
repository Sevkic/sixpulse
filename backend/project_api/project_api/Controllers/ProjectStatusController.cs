using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectStatusController : ControllerBase
    {
        private readonly IProjectService projectService;

        public ProjectStatusController(IProjectService projectService)
        {
            this.projectService = projectService;
        }

        [HttpGet]
        [ProducesResponseType(200, Type = typeof(List<ProjectStatus>))]
        public async Task<IActionResult> getAllProjectStatuses()
        {
            var projectStatuses = await projectService.GetProjectStatuses();

            if (projectStatuses == null)
            {
                return NotFound();
            }

            return Ok(projectStatuses);
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<ProjectStatus>))]
        public async Task<IActionResult> getStatusForProjectById([FromRoute] long Id)
        {
            var projectStatus = await projectService.GetStatusForProjectById(Id);

            if (projectStatus == null)
            {
                return NotFound();
            }

            return Ok(projectStatus);
        }

    }
}
