using project_api.Models;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IActivityService
    {
        Task<List<Activity>> GetAllActivityForUserAsync(long UserId,string? filterName, int pageNumber = 1, int pageSize = 1000);
        public Task<Activity> GetByIdAsync(long Id);
    }
}
