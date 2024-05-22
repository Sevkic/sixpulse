using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models.userEntity;

namespace project_api.Services
{
    public class UserActivityService : IUserActivityService
    {
        private readonly IUserActivityRepository _userActivityRepository;

        public UserActivityService(IUserActivityRepository userActivityRepository)
        {
            _userActivityRepository = userActivityRepository;
        }

        public async Task<List<UserActivity>> GetUserActivityAsync(long userId)
        {
            return await _userActivityRepository.GetUserActivitiesAsync(userId);
        }

        public void SaveUserActivity(UserActivity userActivity)
        {
            _userActivityRepository.SaveUserActivity(userActivity);
        }

        public async Task<List<UserActivity>> GetAllActivitiesOnProject(long projectId)
        {
           return await _userActivityRepository.GetAllActivitiesOnProject(projectId);
        }
    }
}
