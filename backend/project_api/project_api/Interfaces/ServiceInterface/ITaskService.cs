using project_api.dto;
using project_api.Models;
using project_api.Models.DTOs;
using System.Threading.Tasks;

namespace project_api.Interfaces.ServiceInterface
{
    public interface ITaskService
    {
        // TASK FUNCTIONS
        Task<List<Models.Task>> GetAllTasksForUserAsync(long UserId,string? filterName, int pageNumber = 1, int pageSize = 1000);
        public Task<Models.Task> GetByIdAsync(long Id);
        //Task<List<Models.Task>> GetTasksForProject(long Id, TaskFilterDto filter);
        Task<List<TaskDto>> GetTasksForProject(long Id, TaskFilterDto filter); //
        Task<AddTaskToProjectDto> AddTaskToProjectAsync(AddTaskToProjectDto taskDTO);
        public Task<Models.Task>? UpdateAsync(long Id, Models.Task task);
        Task<List<TaskDto>> GetTasksByTaskStatusId(long taskStatusId, long projectId,TaskFilterDto filter);


        // TASK TODOS FUNCTIONS
        public Task<List<Todos>> GetTodosForTask(long TaskId);
        public Task<bool> AddTodoToTask(long TaskId, string todoDescription);
        public Task<bool> RemoveTodoFromTask(long TaskId, long todoId);
        public Task<bool> UpdateTodoStatus(long TaskId, long todoId);

        // TASK MEMBERS FUNCTIONS
        public Task<List<User>> GiveAllMembersOfTask(long Id);
        public Task<User> AddMemberToTask(long UserId, long TaskId);
        public Task<User> DeleteMemberAsync(long UserId, long TaskId);
        public Task<bool> UpdateResponsible(long taskId, long userId);


        Task<List<Models.TaskStatus>> GetAllTaskStatuses();
        Task<bool> AddTaskStatus(string status);
        Task<bool> SetTaskStatus(long activityId, long statusId);
        Task<bool> DeleteTaskStatus(long statusId);
        Task<List<int>> GetAllPriorities();
        Task<bool> SetTaskPriority(long taskId, int priority);

        List<Models.Task> getLinkedTasks(long taskId);
        public void linkTasks(LinkedTaskDto linkedTask);
        public void deleteTaskLink(LinkedTaskDto linkedTask);
        Task<PriorityEnum> GetTaskPriority(long taskId);

        List<Models.Task> getAllBlockedTasks(long taskId);
        List<Models.Task> getBlockedTaskBy(long taskId);
        void blockTask(BlockedTaskDto blockedTask);
        void unblockTask(BlockedTaskDto blockedTask);

        // GANTT FUNCTIONS
        Task<List<GanntTaskDto>> getAllTasksForProjects(long id,GanttTaskFilterDto taskFilters);
        Task<bool> updateDateOfTask(long taskId, long start, long end);

        // TASK PROJECT
        public Task<string> getProjectName(long id);
        public Task<Project> GetMainProject(long id);

    }
}
