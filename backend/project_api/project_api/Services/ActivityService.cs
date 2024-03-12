using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Services
{
    public class ActivityService : IActivityService
    {
        private readonly IActivityRepository _activityRepository;

        public ActivityService(IActivityRepository activityRepository)
        {
            this._activityRepository = activityRepository;
        }

        public async Task<IEnumerable<Activity>> GetAllActivityForUserAsync(long UserId)
        {
            return await _activityRepository.GetAllActivityForUserAsync(UserId);
        }

        public async Task<Activity> GetByIdAsync(long Id)
        {
            return await _activityRepository.GetByIdAsync(Id);
        }
    }
}
