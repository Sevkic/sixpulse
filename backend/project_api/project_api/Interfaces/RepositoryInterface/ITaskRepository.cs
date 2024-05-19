using project_api.dto;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface ITaskRepository
    {

        // TASK FUNCTIONS
        Models.Task GetTaskById(long taskId);
        Task<List<Models.Task>> GetAllTasksForUserAsync(long UserId, string? filterName, int pageNumber = 1, int pageSize = 1000);
        public Task<Models.Task> GetByIdAsync(long Id);
        public Task<Models.Task>? UpdateAsync(long Id, Models.Task task);
        ProjectTaskStatus GetTaskStatusById(long id);

        Task <List<TaskDto>> GetTasksByTaskStatusId(long taskStatusId, long projectId, TaskFilterDto filter);
        // TODOS FUNCTIONS

        public Task<List<Todos>> GetTodosForTask(long TaskId);
        public Task<bool> AddTodoToTask(long TaskId, string todoDescription);
        public Task<bool> RemoveTodoFromTask(long TaskId, long todoId);
        public Task<bool> UpdateTodoStatus(long TaskId, long todoId);

        // TASK MEMBERS FUNCTIONS

        public Task<List<User>> GiveAllMembersOfTask(long Id);
        public Task<User> AddMemberToTask(long UserId,long TaskId);
        public Task<User> DeleteMemberAsync(long UserId,long TaskId);
        public Task<bool> UpdateResponsible(long taskId, long userId);


        public System.Threading.Tasks.Task SaveChangesAsync();
        public Task<List<Models.Task>> GetTasksForProject(long projectId, TaskFilterDto filter);
        Task<List<ProjectTaskStatus>> GetAllTaskStatuses();
        Task<bool> AddTaskStatus(string status);
        Task<bool> SetTaskStatus(long activityId, long statusId);
        Task<bool> DeleteTaskStatus(long statusId);
        public Task<List<int>> GetAllPriorities();
        Task<bool> SetTaskPriority(long taskId, int priority);
        Task<AddTaskToProjectDto> AddTaskToProjectAsync(AddTaskToProjectDto taskDto);


        public List<Models.Task> getLinkedTasks(long taskId);
        public void linkTasks(LinkedTaskDto linkedTask);
        public void deleteTaskLink(LinkedTaskDto linkedTask);
        Task<PriorityEnum> getTaskPriority(long taskId);

        List<Models.Task> getBlockedTasks(long taskId);
        List<Models.Task> getBlockedTasksBy(long taskId);
        void blockTask(BlockedTaskDto blockedTask);
        void unblockTask(BlockedTaskDto blockedTask);

        // GANTT FUNCTIONS

        Task<List<GanntTaskDto>> getAllTasksForProjects(long id, GanttTaskFilterDto taskFilters);
        Task<bool> updateDateOfTask(long taskId, long start, long end);

        // TASK PROJECT

        public Task<string> getProjectName(long id);
        public Task<Project> GetMainProject(long id);
    }
}
