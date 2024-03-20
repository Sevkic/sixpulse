using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class ActivityRepository : IActivityRepository
    {
        private readonly DataContext _dataContext;
        

        public ActivityRepository(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        public async Task<List<Activity>> GetAllActivityForUserAsync(long UserId, string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            var activities = _dataContext.UserActivities
                .Where(x => x.UserId == UserId)
                .Include(ua => ua.Activity)
                    .ThenInclude(a => a.Status)
                .Include(ua => ua.Activity.Project)
                .Select(y => y.Activity);

            if (!string.IsNullOrWhiteSpace(filterName))
            {
                activities = activities.Where(a => a.Name.Contains(filterName));
            }

            var skipResults = (pageNumber - 1) * pageSize;

            return await activities.Skip(skipResults).Take(pageSize).ToListAsync();
        }

        public async Task<Activity> GetByIdAsync(long Id)
        {
            return await _dataContext.Activity
                .Include(a => a.Status)
                .Include(a => a.Project)
                .FirstOrDefaultAsync(a => a.ActivityId == Id);
        }

        public async Task<List<Todos>> GetTodosForActivity(long activityId)
        {
            var activity = await _dataContext.Activity
                .Include(a => a.Todos)
                .FirstOrDefaultAsync(a => a.ActivityId == activityId);

            if (activity != null)
            {
                var todos = activity.Todos.ToList();
                return todos;
            }

            return new List<Todos>();
        }
        public async Task SaveChangesAsync()
        {
            await _dataContext.SaveChangesAsync();
        }

        public async Task<bool> AddTodoToActivity(long activityId, string todoDescription)
        {
            try
            {
                var activity = await _dataContext.Activity
                    .Include(a => a.Todos)
                    .FirstOrDefaultAsync(a => a.ActivityId == activityId);

                if (activity == null)
                {
                    throw new ArgumentException($"Activity with ID {activityId} not found.");
                }


                var todo = new Todos { Description = todoDescription , Checked = false };
                activity.Todos.Add(todo);

                await _dataContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error adding Todo item to activity: {ex.Message}");
            }
        }

    public async Task<bool> RemoveTodoFromActivity(long activityId, long todoId)
    {
        var activity = await _dataContext.Activity
            .Include(a => a.Todos)
            .FirstOrDefaultAsync(a => a.ActivityId == activityId);

        if (activity == null)
        {
            return false;
        }

        var todoToRemove = activity.Todos.FirstOrDefault(t => t.Id == todoId);

        if (todoToRemove == null)
        {
            return false;
        }

        activity.Todos.Remove(todoToRemove);
        await _dataContext.SaveChangesAsync();

        return true;
}

    public async Task<bool> UpdateTodoStatus(long activityId, long todoId, bool isChecked)
    {
        var activity = await _dataContext.Activity
            .Include(a => a.Todos)
            .FirstOrDefaultAsync(a => a.ActivityId == activityId);

        if (activity == null)
        {
            return false;
        }

        var todo = activity.Todos.FirstOrDefault(t => t.Id == todoId);

        if (todo == null)
        {
            return false;
        }

        todo.Checked = isChecked;

        await _dataContext.SaveChangesAsync();

        return true;
    }

     
    }
}
