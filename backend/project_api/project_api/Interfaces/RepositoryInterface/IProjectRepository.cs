using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IProjectRepository
    {
        Task<List<Project>> GetAllProjectForUser(long Id, string filterName);
        Task<Project> GetByIdAsync(long Id);

    }
}
