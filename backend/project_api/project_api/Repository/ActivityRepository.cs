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

        public async Task<List<Activity>> GetAllActivityForUserAsync(long UserId)
        {
            return await _dataContext.UserActivities
             .Where(x => x.UserId == UserId)
             .Include(ua => ua.Activity)
             .Include(ua => ua.Activity.Status)
             .Include(ua => ua.Activity.Project)
             .Select(y => y.Activity)
             .ToListAsync();
        }

        public async Task<Activity> GetByIdAsync(long Id)
        {
            if(await _dataContext.Activity.FirstOrDefaultAsync(a => a.ActivityId == Id) == null)
            {
                return null; 
            }
            return await _dataContext.Activity
            .Include(a => a.Status)
            .Include(a => a.Project)
            .FirstOrDefaultAsync(a => a.ActivityId == Id);
        }
    }
}
