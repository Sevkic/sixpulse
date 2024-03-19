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
            var todos = await _dataContext.Todos
                .Where(t => t.Activity.ActivityId == activityId)
                .ToListAsync();

            return todos;
        }

        public async Task AddTodosToActivity(long activityId, List<Todos> todos)
        {
            try
            {
                var activity = await _dataContext.Activity.Include(a => a.Todos).FirstOrDefaultAsync(a => a.ActivityId == activityId);

                if (activity == null)
                {
                    throw new ArgumentException($"Activity with ID {activityId} not found.");
                }

                foreach (var todo in todos)
                {
                    activity.Todos.Add(todo);
                }

                await _dataContext.SaveChangesAsync();
            }
            catch (Exception ex)
            {
                throw new Exception($"Error adding Todo items to activity: {ex.Message}");
            }
        }
    }
}
