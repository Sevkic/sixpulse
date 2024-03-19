using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IActivityRepository
    {
        Task<List<Activity>> GetAllActivityForUserAsync(long UserId, string? filterName, int pageNumber = 1, int pageSize = 1000);
        public Task<Activity> GetByIdAsync(long Id);
        public Task<List<Todos>> GetTodosForActivity(long activityId);
        public Task AddTodosToActivity(long activityId, List<Todos> todos);

    }
}
