using project_api.Models;

namespace project_api.Interfaces.ServiceInterface
{
    public interface ITaskService
    {
        Task<List<Models.Task>> GetAllTasksForUserAsync(long UserId,string? filterName, int pageNumber = 1, int pageSize = 1000);
        public Task<Models.Task> GetByIdAsync(long Id);
        public Task<List<Todos>> GetTodosForTask(long TaskId);
        public Task<bool> AddTodoToTask(long TaskId, string todoDescription);
        public Task<bool> RemoveTodoFromTask(long TaskId, long todoId);
        public Task<bool> UpdateTodoStatus(long TaskId, long todoId);
        List<Models.Task> getTasksForProject(long Id);
        Task<List<int>> GetAllPriorities();
        Task<bool> SetTaskPriority(long taskId, int priority);
    }
}
