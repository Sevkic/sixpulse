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

        public async Task<List<Activity>> GetAllActivityForUserAsync(long UserId, string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            return await _activityRepository.GetAllActivityForUserAsync(UserId,filterName,pageNumber,pageSize);
        }

        public async Task<Activity> GetByIdAsync(long Id)
        {
            return await _activityRepository.GetByIdAsync(Id);
        }


        public async Task<List<Todos>> GetTodosForActivity(long activityId)
        {
            return await _activityRepository.GetTodosForActivity(activityId);
        }

        public async Task<bool> AddTodoToActivity(long activityId, string todoDescription)
        {
            return await _activityRepository.AddTodoToActivity(activityId,todoDescription);
        }

    }
}
