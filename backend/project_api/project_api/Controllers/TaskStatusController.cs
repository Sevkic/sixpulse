using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.ServiceInterface;
using project_api.Services;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TaskStatusController : ControllerBase
    {
        private readonly ITaskService _taskService;
        private readonly IUserService _userService;
        private readonly FileService _fileService;
        private readonly IMapper _mapper;
        private readonly IProjectService _projectService;


        public TaskStatusController(ITaskService taskService, IUserService userService, FileService fileService, IMapper mapper, IProjectService projectService)
        {
            _taskService = taskService;
            _userService = userService;
            _fileService = fileService;
            _mapper = mapper;
            _projectService = projectService;
        }

        [HttpGet("project/{projectId}/statuses")]
        public async Task<IActionResult> GetProjectTaskStatuses(long projectId)
        {
            var taskStatuses = await _projectService.getProjectTaskStatuses(projectId);
            Console.WriteLine(taskStatuses);
            if(taskStatuses != null)
            {
                return Ok(taskStatuses);
            }

            return BadRequest();

        }
    }
}