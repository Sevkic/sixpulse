using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IActivityRepository
    {
        Task<List<Activity>> GetAllActivityForUserAsync(long UserId);
        public Task<Activity> GetByIdAsync(long Id);
    }
}
