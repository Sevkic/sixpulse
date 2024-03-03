using Microsoft.AspNetCore.Mvc;
using MiniProject.Data;
using MiniProject.Interfaces;
using MiniProject.Models;
using System.Threading.Tasks;

namespace MiniProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MyTaskController : Controller
    {
        private readonly IMyTaskRepository _myTaskRepository;

        public MyTaskController(IMyTaskRepository myTaskRepository)
        {
            this._myTaskRepository = myTaskRepository;
        }
        [HttpGet]
        [ProducesResponseType(200, Type = typeof(IEnumerable<MyTasks>))]
        public IActionResult GetTasks()
        {
            var tasks = _myTaskRepository.GetAllTasks();

            if(!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            return Ok(tasks);
        }

        [HttpGet("{TaskId}")]
        [ProducesResponseType(200, Type = typeof(MyTasks))]
        public IActionResult GetTasksById(int TaskId)
        {
            var tasks = _myTaskRepository.GetTaskById(TaskId);

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            return Ok(tasks);
        }

        [HttpPost]
        [ProducesResponseType(204)]
        [ProducesResponseType(400)]
        public IActionResult CreateTask([FromBody] MyTasks createdTask)
        {
            if(createdTask == null)
            {
                return BadRequest(ModelState);
            }

            var task = _myTaskRepository.GetAllTasks().Where(t => t.name.Trim().ToUpper() == createdTask.name.TrimEnd().ToUpper())
                .FirstOrDefault();

            if(task != null)
            {
                ModelState.AddModelError("", "Task already exists");
                return StatusCode(422, ModelState);
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if(!_myTaskRepository.createTask(createdTask))
            {
                ModelState.AddModelError("", "Something went wrong while saving");
                return StatusCode(422, ModelState);
            }
            return Ok(_myTaskRepository.GetAllTasks());
        }

        [HttpDelete("{TaskId}")]
        [ProducesResponseType(400)]
        [ProducesResponseType(204)]
        [ProducesResponseType(400)]
        public IActionResult DeleteTask(int TaskId)
        {
            if (!_myTaskRepository.TaskExists(TaskId))
            {
                return NotFound();
            }

            var TaskToDelete = _myTaskRepository.GetTaskById(TaskId);

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if(!_myTaskRepository.DeleteTask(TaskToDelete))
            {
                ModelState.AddModelError("", "Something went wrong deleting category");
            }

            return NoContent();
        }

        [HttpPut("{TaskId}")]
        [ProducesResponseType(400)]
        [ProducesResponseType(204)]
        [ProducesResponseType(404)]
        public IActionResult UpdateTask(int TaskId, [FromBody]MyTasks updatedTask)
        {
            if(updatedTask == null)
            {
                return BadRequest();
            }

            if(TaskId != updatedTask.TaskId)
            {
                return BadRequest(ModelState);
            }

            if (!_myTaskRepository.TaskExists(TaskId))
            {
                return NotFound();
            }

            if(!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if(!_myTaskRepository.updateTask(updatedTask))
            {
                ModelState.AddModelError("", "Something wrong with updating");
                return StatusCode(500, ModelState);
            }
            return Ok(_myTaskRepository.GetAllTasks());
        }

    }
}
