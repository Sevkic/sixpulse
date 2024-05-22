using project_api.Models.userEntity;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IUserActivityRepository
    {
        Task<List<UserActivity>> GetUserActivitiesAsync(long UserId);
        void SaveUserActivity(UserActivity userActivity);
        Task<List<UserActivity>> GetAllActivitiesOnProject(long projctId);
    }
}
