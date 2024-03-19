using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Controllers
{
    public class TodosController : ControllerBase
    {
        private readonly IActivityRepository _activityRepository;

        public TodosController(IActivityRepository activityRepository)
        {
            _activityRepository = activityRepository;
        }

        // GET: api/todos/{activityId}
        [HttpGet("{activityId}")]
        public async Task<IActionResult> GetTodosForActivity(long activityId)
        {
            var todos = await _activityRepository.GetTodosForActivity(activityId);

            if (todos == null)
            {
                return NotFound();
            }

            return Ok(todos);
        }

        [HttpPost("{activityId}/todos")]
        public async Task<IActionResult> AddTodosToActivity(long activityId, List<Todos> todos)
        {
            try
            {
                await _activityRepository.AddTodosToActivity(activityId, todos);
                return Ok("Todo items added successfully.");
            }
            catch (ArgumentException ex)
            {
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}
