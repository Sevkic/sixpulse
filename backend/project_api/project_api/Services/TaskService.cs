using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Models.userEntity;
using project_api.Repository;
using System.Threading.Tasks;

namespace project_api.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;
        private readonly ITodoRepository _todoRepository;
        private readonly IUserActivityService _userActivityService;
        private readonly IUserService _userService;

        public TaskService(ITaskRepository taskRepository, ITodoRepository todoRepository, IUserActivityService userActivityService, IUserService userService)
        {
            _taskRepository = taskRepository;
            _todoRepository = todoRepository;
            _userActivityService = userActivityService;
            _userService = userService;
        }

        //TASK FUNCTIONS
        public async Task<List<Models.Task>> GetAllTasksForUserAsync(long UserId, string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            return await _taskRepository.GetAllTasksForUserAsync(UserId,filterName,pageNumber,pageSize);
        }

        public async Task<Models.Task> GetByIdAsync(long Id)
        {
            return await _taskRepository.GetByIdAsync(Id);
        }

        // TASK TODOS FUNCTIONS
        public async Task<List<Todos>> GetTodosForTask(long taskId)
        {
            return await _taskRepository.GetTodosForTask(taskId);
        }

        public async Task<bool> AddTodoToTask(long taskId, string todoDescription)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " added Todo["+todoDescription+"] to task " + _taskRepository.GetTaskById(taskId).Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.AddTodoToTask(taskId,todoDescription);
        }

        public async Task<bool> RemoveTodoFromTask(long taskId, long todoId)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " deleted Todo[id=" + todoId + "] from task " + _taskRepository.GetTaskById(taskId).Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.RemoveTodoFromTask(taskId,todoId);
        }

        public async Task<bool> UpdateTodoStatus(long taskId, long todoId)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " updated Todo[id=" + todoId + "] from task " + _taskRepository.GetTaskById(taskId).Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.UpdateTodoStatus(taskId,todoId);
        }

        //TASK MEMBERS FUNCTIONS
        public async Task<List<User>> GiveAllMembersOfTask(long Id)
        {
            return await _taskRepository.GiveAllMembersOfTask(Id);
        }

        public async Task<User> AddMemberToTask(long UserId, long TaskId)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " added User[id=" + UserId + "] to task " + _taskRepository.GetTaskById(TaskId).Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.AddMemberToTask(UserId, TaskId);
        }

        public async Task<User> DeleteMemberAsync(long UserId, long TaskId)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " removed User[id=" + UserId + "] from task " + _taskRepository.GetTaskById(TaskId).Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.DeleteMemberAsync(UserId, TaskId);
        }

        public async Task<bool> UpdateResponsible(long taskId, long userId)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " set User[id=" + userId + "] as responsible for task " + _taskRepository.GetTaskById(taskId).Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.UpdateResponsible(taskId, userId);
        }


        public async Task<List<Models.TaskStatus>> GetAllTaskStatuses()
        {
            return await _taskRepository.GetAllTaskStatuses();
        }

        public async Task<bool> AddTaskStatus(string status)
        {
            return await _taskRepository.AddTaskStatus(status);
        }

        public async Task<bool> SetTaskStatus(long taskId, long statusId)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            string status = _taskRepository.GetTaskStatusById(statusId).Name;
            userActivity.Text = userActivity.User.Username + " set task status " + status + " for task " + _taskRepository.GetTaskById(taskId).Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.SetTaskStatus(taskId, statusId);
        }

        public async Task<bool> DeleteTaskStatus(long statusId)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            string status = _taskRepository.GetTaskStatusById(statusId).Name;
            userActivity.Text = userActivity.User.Username + " deleted task status " + status;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.DeleteTaskStatus(statusId);
        }

        public async Task<List<int>> GetAllPriorities()
        {
            return await _taskRepository.GetAllPriorities();
        }
        public async Task<bool> SetTaskPriority(long taskId, int priority)
        {
            return await _taskRepository.SetTaskPriority(taskId, priority);
        }

        public List<Models.Task> getLinkedTasks(long taskId)
        {
            return _taskRepository.getLinkedTasks(taskId);
        }

        public void linkTasks(LinkedTaskDto linkedTask)
        {
            _taskRepository.linkTasks(linkedTask);
        }

        public void deleteTaskLink(LinkedTaskDto linkedTask)
        {
            _taskRepository.deleteTaskLink(linkedTask);
        }
        public async Task<AddTaskToProjectDto> AddTaskToProjectAsync(AddTaskToProjectDto taskDTO)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " created task [" + taskDTO.Title+"]";
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.AddTaskToProjectAsync(taskDTO);
        }

        public async Task<PriorityEnum> GetTaskPriority(long taskId)
        {
            return await _taskRepository.getTaskPriority(taskId);
        }

        public List<Models.Task> getAllBlockedTasks(long taskId)
        {
            return _taskRepository.getBlockedTasks(taskId);
        }

        public List<Models.Task> getBlockedTaskBy(long taskId)
        {
            return _taskRepository.getBlockedTasksBy(taskId);
        }

        public void blockTask(BlockedTaskDto blockedTask)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " set task [" + blockedTask.ToTaskId + "] blocked by task ["+blockedTask.FromTaskId+"]";
            userActivity.CreatedDate = DateTime.Now;
            _userActivityService.SaveUserActivity(userActivity);
            */
            _taskRepository.blockTask(blockedTask);
        }

        public void unblockTask(BlockedTaskDto blockedTask)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " set task [" + blockedTask.ToTaskId + "] unblocked by task [" + blockedTask.FromTaskId + "]";
            userActivity.CreatedDate = DateTime.Now;
            _userActivityService.SaveUserActivity(userActivity);
            */
            _taskRepository.unblockTask(blockedTask);
        }

        public Task<List<Models.Task>> GetTasksForProject(long projectId, TaskFilterDto filter)
        {
            return _taskRepository.GetTasksForProject(projectId, filter);
        }

        public async Task<List<GanntTaskDto>> getAllTasksForProjects(long id, GanttTaskFilterDto taskFilters)
        {
            return await _taskRepository.getAllTasksForProjects(id,taskFilters);
        }

        public async Task<bool> updateDateOfTask(long taskId, long start, long end)
        {
            return await _taskRepository.updateDateOfTask(taskId, start, end);
        }

        public async Task<Models.Task>? UpdateAsync(long Id, Models.Task task)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " updated task " + task.Name;
            userActivity.CreatedDate = DateTime.Now;
            await _userActivityService.SaveUserActivity(userActivity);
            */
            return await _taskRepository.UpdateAsync(Id, task);
        }
        public Task<List<TaskDto>> GetTasksByTaskStatusId(long taskStatusId, long projectId)
        {
            return _taskRepository.GetTasksByTaskStatusId(taskStatusId, projectId);
        }

        // TASK PROJECT

        public Task<string> getProjectName(long id)
        {
            return _taskRepository.getProjectName(id);
        }

        public Task<Project> GetMainProject(long id)
        {
            return _taskRepository.GetMainProject(id);
        }
    }
}
