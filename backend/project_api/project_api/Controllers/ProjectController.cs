using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models.DTOs;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectController : ControllerBase
    {
        private readonly IProjectService projectService;
        private readonly IMapper mapper;

        public ProjectController(IProjectService projectService,IMapper mapper)
        {
            this.projectService = projectService;
            this.mapper = mapper;
        }

        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<ActivityDto>))]
        public async Task<IActionResult> getAllProjectForUser(long Id, [FromQuery] string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            var projects = await projectService.GetAllProjectForUser(Id,filterName);

            return Ok(mapper.Map<List<ProjectDTO>>(projects));
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200,Type = typeof(ProjectDTO))]
        public async Task<IActionResult> getProjectById([FromRoute] long Id)
        {
            var project = await projectService.GetByIdAsync(Id);

            return Ok(mapper.Map<ProjectDTO>(project));
        }

        [HttpGet]
        [Route("Members/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(Nullable))]
        public async Task<IActionResult> getProjectMembersById([FromRoute] long Id)
        {
            return Ok();
        }

    }
}
