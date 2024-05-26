using project_api.Models.userEntity;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IUserActivityService
    {
        Task<List<UserActivity>> GetUserActivityAsync(long  userId);
        void SaveUserActivity(UserActivity userActivity);
        Task<List<UserActivity>> GetAllActivitiesOnProject(long projectId);
    }
}
