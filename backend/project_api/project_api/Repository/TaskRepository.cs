using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class TaskRepository : ITaskRepository
    {
        private readonly DataContext _dataContext;


        public TaskRepository(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        public async Task<List<Models.Task>> GetAllTasksForUserAsync(long UserId, string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            var tasks = _dataContext.UserTasks
                .Where(x => x.UserId == UserId)
                .Include(ua => ua.Task)
                    .ThenInclude(a => a.Status)
                .Include(ua => ua.Task.Project)
                .Select(y => y.Task);

            if (!string.IsNullOrWhiteSpace(filterName))
            {
                tasks = tasks.Where(a => a.Name.Contains(filterName));
            }

            var skipResults = (pageNumber - 1) * pageSize;

            return await tasks.Skip(skipResults).Take(pageSize).ToListAsync();
        }

        public async Task<Models.Task> GetByIdAsync(long Id)
        {
            return await _dataContext.Tasks
                .Include(a => a.Status)
                .Include(a => a.Project)
                .FirstOrDefaultAsync(a => a.TaskId == Id);
        }

        public async Task<List<Todos>> GetTodosForTask(long taskId)
        {
            var task = await _dataContext.Tasks
                .Include(a => a.Todos)
                .FirstOrDefaultAsync(a => a.TaskId == taskId);

            if (task != null)
            {
                var todos = task.Todos.ToList();
                return todos;
            }

            return new List<Todos>();
        }
        public async System.Threading.Tasks.Task SaveChangesAsync()
        {
            await _dataContext.SaveChangesAsync();
        }

        public async Task<bool> AddTodoToTask(long taskId, string todoDescription)
        {
            try
            {
                var task = await _dataContext.Tasks
                    .Include(a => a.Todos)
                    .FirstOrDefaultAsync(a => a.TaskId == taskId);

                if (task == null)
                {
                    throw new ArgumentException($"Task with ID {taskId} not found.");
                }


                var todo = new Todos { Description = todoDescription, Checked = false };
                task.Todos.Add(todo);

                await _dataContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error adding Todo item to task: {ex.Message}");
            }
        }

        public async Task<bool> RemoveTodoFromTask(long taskId, long todoId)
        {
            var task = await _dataContext.Tasks
                .Include(a => a.Todos)
                .FirstOrDefaultAsync(a => a.TaskId == taskId);

            if (task == null)
            {
                return false;
            }

            var todoToRemove = task.Todos.FirstOrDefault(t => t.Id == todoId);

            if (todoToRemove == null)
            {
                return false;
            }

            task.Todos.Remove(todoToRemove);
            await _dataContext.SaveChangesAsync();

            return true;
        }

        public async Task<bool> UpdateTodoStatus(long taskId, long todoId)
        {
            var task = await _dataContext.Tasks
                .Include(a => a.Todos)
                .FirstOrDefaultAsync(a => a.TaskId == taskId);

            if (task == null)
            {
                return false;
            }

            var todo = task.Todos.FirstOrDefault(t => t.Id == todoId);

            if (todo == null)
            {
                return false;
            }

            todo.Checked = !todo.Checked;

            await _dataContext.SaveChangesAsync();

            return true;
        }

        public List<Models.Task> getTasksForProject(long Id)
        {
            var tasks = _dataContext.Tasks.Where(t => t.Project.Id == Id).ToList();

            if (tasks == null)
            {
                return null;
            }

            return tasks;
        }

        public async Task<bool> SetTaskPriority(long taskId, int priority)
        {
            var task = await _dataContext.Tasks.FirstOrDefaultAsync(t => t.TaskId == taskId);
            if (task == null)
                return false;

            task.Priority = (PriorityEnum)priority;

            await _dataContext.SaveChangesAsync();
            return true;
        }


        public async Task<List<int>> GetAllPriorities()
        {
            var priorities = Enum.GetValues(typeof(PriorityEnum)).Cast<PriorityEnum>().Select(e => (int)e).ToList();
            return await System.Threading.Tasks.Task.FromResult(priorities);


        }

    }
}
