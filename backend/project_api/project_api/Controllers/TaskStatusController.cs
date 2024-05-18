using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.ServiceInterface;
using project_api.Models.DTOs;
using project_api.Models;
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

            if(taskStatuses != null)
            {
                return Ok(taskStatuses);
            }

            return BadRequest();

        }

        [HttpPost]
        [Route("add")]
        public async Task<IActionResult> AddTaskStatusToProject([FromBody] ProjectTaskStatusDto projectTaskStatusDto)
        {
            try
            {
                var result = await _projectService.AddTaskStatusToProjectAsync(projectTaskStatusDto);
                if (result)
                {
                    return Ok(new { message = "Task status successfully added to project." });
                }
                else
                {
                    return BadRequest(new { message = "Failed to add task status to project."});
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPut]
        [Route("update")]
        public async Task<IActionResult> UpdateTaskStatus([FromBody] ProjectTaskStatusDto projectTaskStatusDto) // Treba DTO da  se koristi ne ProjectTaskStatus
        {
            var taskStatus = await _projectService.updateProjectTaskStatus(projectTaskStatusDto);

            if(taskStatus != null) 
            {
                return Ok(taskStatus);
            }

            return BadRequest();
        }
    }
}