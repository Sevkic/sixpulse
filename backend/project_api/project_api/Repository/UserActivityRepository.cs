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
                             .Where(x => x.user.UserId == UserId)
                             .Include(u => u.user);

            return await activities.ToListAsync();
        }
    }
}
