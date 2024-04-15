using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Services;
using System;
using System.Threading.Tasks;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectTaskController : ControllerBase
    {
        private readonly ITaskService _taskService;
        private readonly IProjectService _projectService;

        public ProjectTaskController(ITaskService taskService, IProjectService projectService)
        {
            _taskService = taskService;
            _projectService = projectService;
        }

        [HttpPost]
        [Route("add")]
        public async Task<IActionResult> AddTaskToProject([FromBody] AddTaskToProjectDto taskDto)
        {
            try
            {
                var result = await _taskService.AddTaskToProjectAsync(taskDto);
                if (result != null)
                {
                    return Ok(result);
                }
                else
                {
                    return BadRequest("Failed to add task to project.");
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
        [HttpDelete("project/{projectId}/status/{taskStatusId}/delete")]
        public async Task<IActionResult> RemoveTaskStatusFromProject(long projectId, long taskStatusId)
        {
            var result = await _projectService.RemoveTaskStatusFromProjectAsync(projectId, taskStatusId);
            if (result)
            {
                return Ok(new { message = "TaskStatus successfully removed from project." });
            }
            else
            {
                return NotFound(new { message = "TaskStatus or project not found." });
            }
        }

    }
}
