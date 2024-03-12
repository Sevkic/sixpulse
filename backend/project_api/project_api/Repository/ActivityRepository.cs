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

        public async Task<IEnumerable<Activity>> GetAllActivityForUserAsync(long UserId)
        {
            return await _dataContext.UserActivities
                .Where(x => x.UserId == UserId)
                .Select(x => x.Activity)
                .ToListAsync();
        }

        public async Task<Activity> GetByIdAsync(long Id)
        {
            return await _dataContext.Activity.FirstOrDefaultAsync(a => a.ActivityId == Id);
        }
    }
}
