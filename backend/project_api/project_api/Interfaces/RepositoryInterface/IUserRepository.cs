using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IUserRepository
    {
        Task<User> Get(string username, string password);
        Task<User> GetByUsername(string username, string password);
        Task<User> Add(User user);
        Task<IEnumerable<User>> GetAllUsersAsync();
        Task<User> GetByUsername(string username);
        void UpdateUser(User user);
        List<User> GetAllUsers();
        List<User> getAllProjectManagers();
        List<User> GetUsersNotOnProject(long projectId);

        List<User> GetUsersNotOnTask(long projectId, long taskId);
        bool deleteUser(long userId);
    }
}
