using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Controllers
{
    public class TodosController : ControllerBase
    {
        private readonly IActivityRepository _activityRepository;
        private readonly IActivityService _activityService;

        public TodosController(
            IActivityRepository activityRepository,
            IActivityService activityService
            )
        {
            _activityRepository = activityRepository;
            _activityService = activityService;
        }

        [HttpGet("{activityId}")]
        public async Task<IActionResult> GetTodosForActivity([FromRoute]long activityId)
        {
            var todos = await _activityService.GetTodosForActivity(activityId);

            if (todos == null)
            {
                return NotFound();
            }

            return Ok(todos);
        }

        [HttpPost("{activityId}/todos")]
        public async Task<IActionResult> AddTodoToActivity(long activityId, [FromBody] TodoDto todoDto)
        {
          

            if (todoDto == null || string.IsNullOrEmpty(todoDto.Description))
            {
                return BadRequest("Todo description is required.");
            }

            var isAdded = await _activityService.AddTodoToActivity(activityId, todoDto.Description);

            if (isAdded)
            {
                return Ok("Todo successfully added to activity.");
            }
            else
            {
                return NotFound("Activity not found.");
            }
        }

        [HttpDelete("{activityId}/todos/{todoId}")]
        public async Task<IActionResult> DeleteTodoFromActivity(long activityId, long todoId)
        {
            var isDeleted = await _activityService.RemoveTodoFromActivity(activityId, todoId);

            if (isDeleted)
            {
                return Ok("Todo successfully removed from activity.");
            }
            else
            {
                return NotFound("Todo or activity not found.");
            }
        }


    }
}
