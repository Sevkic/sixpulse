using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;

namespace project_api.Controllers
{
    //[Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class GanttController : ControllerBase
    {

        private readonly ITaskService _taskService;
        private readonly IProjectService projectService;
        private readonly IMapper mapper;

        public GanttController(ITaskService taskService, IMapper mapper, IProjectService projectService)
        {
            _taskService = taskService;
            this.mapper = mapper;
            this.projectService = projectService;
        }

        [HttpGet]
        [Route("Subproject/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<GanttGroupDto>))]
        public async Task<IActionResult> getSubprojectsForProject([FromRoute] long Id)
        {
            var subprojects = await projectService.GetSubprojectsForProject(Id);

            if (subprojects == null)
            {
                return NotFound();
            }

            var subprojectDto = mapper.Map<List<GanttGroupDto>>(subprojects);

            return Ok(subprojectDto);
        }

        [HttpGet]
        [Route("Project/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<GanntTaskDto>))]
        public async Task<IActionResult> getAllTaskForProjects([FromRoute] long Id)
        {
            var tasks = await _taskService.getAllTasksForProjects(Id);

            if (tasks == null)
            {
                return NotFound();
            }


            return Ok(tasks);
        }

    }
}
