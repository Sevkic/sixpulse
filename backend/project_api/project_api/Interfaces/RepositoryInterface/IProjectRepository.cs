using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IProjectRepository
    {
        ICollection<Project> GetItems();
        void Add(Project project);
        void Delete(int Id);
    }
}
