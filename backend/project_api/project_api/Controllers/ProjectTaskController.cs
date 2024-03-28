using Microsoft.AspNetCore.Mvc;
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

        public ProjectTaskController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        [HttpPost("add")]
        public async Task<IActionResult> AddTaskToProject([FromBody] TaskDto taskDTO)
        {
            try
            {
                var result = await _taskService.AddTaskToProjectAsync(taskDTO);
                if (result)
                {
                    return Ok("Task successfully added to project.");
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
    }
}
