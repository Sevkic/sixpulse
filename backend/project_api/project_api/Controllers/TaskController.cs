using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Services;

namespace project_api.Controllers
{
    //[Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class TaskController : ControllerBase
    {
        private readonly ITaskService _taskService;
        private readonly IUserService _userService;
        private readonly FileService fileService;
        private readonly IMapper mapper;

        public TaskController(ITaskService taskService,IUserService userService,FileService fileService,IMapper _mapper)
        {
            this._taskService = taskService;
            this._userService = userService;
            this.fileService = fileService;
            mapper = _mapper;
        }

        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<TaskDto>))]
        public async Task<IActionResult> getAllTaskForUser(long Id, [FromQuery] string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            //proveriti da li User postoji,sacekati UserService
            var domainTasks = await _taskService.GetAllTasksForUserAsync(Id, filterName,pageNumber,pageSize);

            if(domainTasks == null)
            {
                return NotFound();
            }

            //mapirati podatke u DTO

            var tasksDto = mapper.Map<List<TaskDto>>(domainTasks);

            return Ok(tasksDto);
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(TaskDto))]
        public async Task<IActionResult> getTaskById([FromRoute]long Id)
        {   
            //uzeti task model iz baze
            var domainTask = await _taskService.GetByIdAsync(Id);
            if(domainTask == null)
            {
                return NotFound();
            }
            //mapirati ti ga u dto

            var taskDto = mapper.Map<TaskDto>(domainTask);

            return Ok(taskDto);
        }

        [HttpGet]
        [Route("Project/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<TaskDto>))]
        public async Task<IActionResult> getAllTasksForProject([FromRoute] long Id)
        {
            var tasks = _taskService.getTasksForProject(Id);

            if (tasks == null)
            {
                return NotFound();
            }

            var tasksDto = mapper.Map<List<TaskDto>>(tasks);

            return Ok(tasksDto);
        }

        [HttpPost]
        [Route("File/{Id:long}")]
        public void uploadTaskFile([FromRoute] long Id, IFormFile file)
        {
            String path = "..\\..\\..\\..\\Files\\Task\\" + Id;

            fileService.SaveFile(file, path);
        }

        [HttpGet]
        [Route("Priorities")]
        [ProducesResponseType(200, Type = typeof(List<int>))]
        public async Task<IActionResult> GetAllPriorities()
        {
            var priorities = await _taskService.GetAllPriorities();
            return Ok(priorities);
        }

        [HttpPost("{taskId}/priority")]
        public async Task<IActionResult> SetTaskPriority(long taskId,int priority)
        {
            var isSet = await _taskService.SetTaskPriority(taskId, priority);
            if (isSet)
            {
                return Ok("Task priority successfully updated.");
            }
            else
            {
                return NotFound("Task not found.");
            }
        }



    }
}
