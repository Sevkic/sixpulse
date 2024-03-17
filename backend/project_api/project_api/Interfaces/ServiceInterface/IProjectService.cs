using project_api.Models;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IProjectService
    {
        Task<List<Project>> GetAllProjectForUser(long Id,string filterName);
        Task<Project> GetByIdAsync(long Id);

    }
}
