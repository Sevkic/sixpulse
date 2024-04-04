using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TodosController : ControllerBase
    {
        private readonly ITaskRepository _taskRepository;
        private readonly ITaskService _taskService;

        public TodosController(
            ITaskRepository taskRepository,
            ITaskService taskService
            )
        {
            _taskRepository = taskRepository;
            _taskService = taskService;
        }

        [HttpGet("{taskId}")]
        [ProducesResponseType(200, Type = typeof(List<Todos>))]
        public async Task<IActionResult> GetTodosForTask([FromRoute]long taskId)
        {
            var todos = await _taskService.GetTodosForTask(taskId);

            if (todos == null)
            {
                return NotFound();
            }

            return Ok(todos);
        }

        [HttpPost("{taskId}/todos")]
        public async Task<IActionResult> AddTodoToTask(long taskId, [FromBody] TodoDto todoDto)
        {
          

            if (todoDto == null || string.IsNullOrEmpty(todoDto.Description))
            {
                return BadRequest("Todo description is required.");
            }

            var isAdded = await _taskService.AddTodoToTask(taskId, todoDto.Description);

            if (isAdded)
            {
                return Ok( new { message = "Todo successfully added to task." });
            }
            else
            {
                return NotFound(new { message = "Task not found." });
            }
        }

        [HttpDelete("{taskId}/todos/{todoId}")]
        public async Task<IActionResult> DeleteTodoFromTask(long taskId, long todoId)
        {
            var isDeleted = await _taskService.RemoveTodoFromTask(taskId, todoId);

            if (isDeleted)
            {
                return Ok(new { message = "Todo successfully removed from task." });
            }
            else
            {
                return NotFound(new { message = "Todo or task not found." });
            }
        }

        [HttpPut("{taskId}/todos/{todoId}/toggle-status")]
        public async Task<IActionResult> ToggleTodoStatus(long taskId, long todoId)
        {
            try
            {
                var isToggled = await _taskService.UpdateTodoStatus(taskId, todoId);

                if (isToggled)
                {
                    return Ok(new { message = "Todo status successfully toggled." });
                }
                else
                {
                    return NotFound(new { message = "Task or Todo not found." });
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"An error occurred: {ex.Message}");
            }
        }

    }
}
