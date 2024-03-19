using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.RepositoryInterface;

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
    }
}
