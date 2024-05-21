using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Services;
using Task = project_api.Models.Task;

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
        private readonly IAttachmentService attachmentService;

        public TaskController(ITaskService taskService,IUserService userService,FileService fileService,IMapper _mapper, IAttachmentService attachmentService)
        {
            this._taskService = taskService;
            this._userService = userService;
            this.fileService = fileService;
            mapper = _mapper;
            this.attachmentService = attachmentService;
        }

        [HttpGet]
        [Route("user/tasks")]
        [ProducesResponseType(200, Type = typeof(List<Task>))]
        public async Task<IActionResult> getAllTaskForUser([FromQuery] string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            //proveriti da li User postoji,sacekati UserService
            var domainTasks = await _taskService.GetAllTasksForUserAsync(_userService.getUserByUsername(_userService.GetUserDetails().Username).UserId, filterName,pageNumber,pageSize);

            if(domainTasks == null)
            {
                return NotFound();
            }

            //mapirati podatke u DTO

            var tasksDto = mapper.Map<List<TaskDto>>(domainTasks);

            foreach(var task in tasksDto)
            {
                var parentProject = await _taskService.GetMainProject(task.ProjectId);
                task.ParentProjectId = parentProject.Id;
                task.parentProjectName = parentProject.name;
            }

            return Ok(tasksDto);
        }

        [HttpGet]
        [Route("tasks/{Id:long}")]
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

            var project = domainTask.Project;
            if (project.parent != null) 
            {
                var parentProjectName = project.parent.name;
                var parentProjectId = project.parent.Id;
                taskDto.parentProjectName = parentProjectName;
                taskDto.ParentProjectId = parentProjectId;
            }
            else
            {
                taskDto.parentProjectName = project.name;
                taskDto.ParentProjectId = project.Id;
            }
            
            
            var taskProjectName = await _taskService.getProjectName(taskDto.ProjectId);

            taskDto.ProjectTitle = taskProjectName;

            return Ok(taskDto);
        }

        [HttpGet]
        [Route("projects/{Id:long}/tasks")]
        [ProducesResponseType(200, Type = typeof(List<TaskDto>))]
        public async Task<IActionResult> getAllTasksForProject([FromRoute] long Id, [FromQuery] TaskFilterDto filter) //
        {
            /*
            var tasks = await _taskService.GetTasksForProject(Id, filter);

            if (tasks == null)
            {
                return NotFound();
            }

            var taskDtos = new List<TaskDto>();
            foreach (var task in tasks)
            {
                var taskDto = new TaskDto
                {
                    TaskId = task.TaskId,
                    StartTime = task.StartTime,
                    EndTime = task.EndTime,
                    Priority = (PriorityEnum)task.Priority,
                    Points = task.Points,
                    Name = task.Name,
                    ProjectId = task.Project != null ? task.Project.Id : 0,
                    StatusId = task.Status != null ? task.Status.ProjectTaskStatusId : 0,
                    Description = task.Description,
                    ResponsibleId = task.ResponsibleUserId ?? 0,
                    ProjectTitle = task.Project.name,
                    // process = izracunaj
                };
                taskDtos.Add(taskDto);
            }

            return Ok(taskDtos);
            */

            var tasks = await _taskService.GetTasksForProject(Id, filter);

            if (tasks == null)
            {
                return NotFound();
            }

            return Ok(tasks);
        }

        [HttpPost]
        [Route("tasks/{Id:long}/upload")]
        public void uploadTaskFile([FromRoute] long Id, IFormFile file)
        {
            String path = "..\\..\\..\\..\\Files\\Task\\" + Id;

            fileService.SaveFile(file, path, Id, EntityAttachmentType.Task);
        }

        [HttpPut]
        [Route("tasks/delete/status")]
        public async Task<IActionResult> DeleteTaskStatus(long statusId)
        {
            var isDeleted = await _taskService.DeleteTaskStatus(statusId);
            if (isDeleted)
            {
                return Ok("Activity successfully deleted.");
            }
            else
            {
                return NotFound("Activity not found.");
            }
        }

        [HttpPost]
        [Route("tasks/add")]
        public async Task<IActionResult> AddATaskStatus(string name)
        {
            var isAdded = await _taskService.AddTaskStatus(name);
            if (isAdded)
            {
                return Ok("Activity status successfully added.");
            }
            else
            {
                return BadRequest("Failed to add activity status.");
            }
        }

        [HttpPost]
        [Route("tasks/{taskId:long}/status/{statusId:long}/set")]
        public async Task<IActionResult> SetTaskStatus(long taskId, long statusId)
        {
            var isUpdated = await _taskService.SetTaskStatus(taskId, statusId);
            if (isUpdated)
            {
                return Ok(new { message = "Activity status successfully updated." });
            }
            else
            {
                return NotFound(new { message = "Activity not found." });
            }
        }

        [HttpGet]
        [Route("tasks/statuses")]
        public async Task<IActionResult> GetAllTaskStatuses()
        {
            var activity = await _taskService.GetAllTaskStatuses();
            if (activity != null)
            {
                return Ok(activity);
            }
            else
            {
                return NotFound("Activity not found.");
            }
        }

        [HttpGet]
        [Route("tasks/priorities")]
        [ProducesResponseType(200, Type = typeof(List<int>))]
        public async Task<IActionResult> GetAllPriorities()
        {
            var priorities = await _taskService.GetAllPriorities();
            return Ok(priorities);
        }

        [HttpPost]
        [Route("tasks/{taskId:long}/priority/{priority:int}/set")]
        public async Task<IActionResult> SetTaskPriority(long taskId,int priority)
        {
            var isSet = await _taskService.SetTaskPriority(taskId, priority);
            if (isSet)
            {
                return Ok(new { message = "Task priority successfully updated." });
            }
            else
            {
                return NotFound(new { message = "Task priority not updated." });
            }
        }

        [HttpGet]
        [Route("tasks/{taskId:long}/linked")]
        public async Task<IActionResult> getAllLinkedTasks(long taskId)
        {
            var tasks = _taskService.getLinkedTasks(taskId);

            if(tasks == null)
            {
                return NotFound();
            }

            return Ok(tasks);
        }

        [HttpPost]
        [Route("tasks/link")]
        public void linkTask([FromBody] LinkedTaskDto linkedTaskDto)
        {
            _taskService.linkTasks(linkedTaskDto);
        }

        [HttpPost]
        [Route("tasks/delete/link")]
        public void deleteTaskLink([FromBody] LinkedTaskDto linkedTaskDto)
        {
            _taskService.deleteTaskLink(linkedTaskDto);
        }

        [HttpGet]
        [Route("tasks/{taskId:long}/priority")]
        public async Task<IActionResult> GetTaskPriority(long taskId)
        {
            var priority = await _taskService.GetTaskPriority(taskId);

            return Ok(new { priority = priority });

        }

        [HttpGet]
        [Route("tasks/{taskId:long}/blocked")]
        [ProducesResponseType(200, Type = typeof(List<TaskDto>))]
        public async Task<IActionResult> getAllBlockedTasks(long taskId)
        {
            var tasks = _taskService.getAllBlockedTasks(taskId);

            if (tasks == null)
            {
                return NotFound();
            }

            var tasksDto = mapper.Map<List<TaskDto>>(tasks);

            return Ok(tasksDto);
        }

        [HttpGet]
        [Route("tasks/{taskId:long}/blockedBy")]
        [ProducesResponseType(200, Type = typeof(List<TaskDto>))]
        public async Task<IActionResult> getTasksBlockedBy(long taskId)
        {
            var tasks = _taskService.getBlockedTaskBy(taskId);

            if(tasks == null)
            {
                return NotFound();  
            }

            var tasksDto = mapper.Map<List<TaskDto>>(tasks);

            return Ok(tasksDto);
        }

        [HttpPost]
        [Route("tasks/block")]
        public void blockTask([FromBody] BlockedTaskDto blockedTask)
        {
            _taskService.blockTask(blockedTask);
        }

        [HttpPost]
        [Route("tasks/unblock")]
        public void unblockTask([FromBody] BlockedTaskDto blockedTask)
        {
            _taskService.unblockTask(blockedTask);
        }

        [HttpGet("{taskId}/getAllAttachments")]
        public List<Attachment> getAttachments(long taskId)
        {
            return attachmentService.GetAttachmentsForTask(taskId);
        }


        [HttpPut]
        [Route("{Id:long}")]
        public async Task<IActionResult> Update([FromRoute] long Id, [FromBody] UpdateTaskDto updateRequest)
        {
            var TaskDomainModel = mapper.Map<Models.Task>(updateRequest);

            TaskDomainModel = await _taskService.UpdateAsync(Id, TaskDomainModel);

            if (TaskDomainModel == null)
            {
                return NotFound();
            }

            //convert Domain Model to DTO
            var taskDto = mapper.Map<UpdateTaskDto>(TaskDomainModel);

            return Ok(taskDto);
        }

        [HttpGet]
        [Route("task/getAllTasksbyTaskStatus/{taskStatusId}/project/{projectId}")]
        public Task<List<TaskDto>> getTasksByTaskStatus(long taskStatusId, long projectId,[FromQuery] TaskFilterDto filter)
        {
            return _taskService.GetTasksByTaskStatusId(taskStatusId, projectId,filter);
        }

        // TASK PROJECT

        [HttpGet]
        [Route("getMainProject/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(Project))]
        public async Task<IActionResult> getMainProject([FromRoute] long Id)
        {
            //uzeti task model iz baze
            var domainTask = await _taskService.GetByIdAsync(Id);
            if (domainTask == null)
            {
                return NotFound();
            }
            //mapirati ti ga u dto

            var taskDto = mapper.Map<TaskDto>(domainTask);

            var mainProject = await _taskService.GetMainProject(taskDto.ProjectId);

            return Ok(mainProject);
        }
    }
}
