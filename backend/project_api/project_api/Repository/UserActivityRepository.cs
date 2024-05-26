using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models.userEntity;

namespace project_api.Repository
{
    public class UserActivityRepository : IUserActivityRepository
    {
        private readonly DataContext _dataContext;

        public UserActivityRepository(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        public async Task<List<UserActivity>> GetUserActivitiesAsync(long UserId)
        {
            var activities = _dataContext.UsersActivity
                             .Where(x => x.User.UserId == UserId)
                             .Include(u => u.User)
                              .OrderByDescending(x => x.CreatedDate);

            return await activities.ToListAsync();
        }

        public void SaveUserActivity(UserActivity userActivity)
        {
            _dataContext.UsersActivity.Add(userActivity);
            _dataContext.SaveChanges();
        }

        public async Task<List<UserActivity>> GetAllActivitiesOnProject(long projctId)
        {
            
            var activities = _dataContext.UsersActivity
                .Where(x => x.projectId == projctId || (x.taskId != 0 && _dataContext.Tasks.Any(t => t.Project.Id == projctId && t.TaskId == x.taskId )))
                .Include(u => u.User)
                .ToListAsync();

            return await activities;
        }
    }
}
