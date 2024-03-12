using project_api.Models;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IActivityService
    {
        Task<IEnumerable<Activity>> GetAllActivityForUserAsync(long UserId);
        public Task<Activity> GetByIdAsync(long Id);
    }
}
