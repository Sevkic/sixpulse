using project_api.dto.User;
using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IUserRepository
    {
        Task<User> Get(string username, string password);
        Task<User> GetByUsername(string username, string password);
        Task<UserInfoDto> getUserById(long userId);
        Task<User> Add(User user);
        Task<IEnumerable<User>> GetAllUsersAsync();
        Task<User> GetByUsername(string username);
        Task<int> numberOfUsers();
        void UpdateUser(User user);
        List<User> GetAllUsers(string? filterQuery = null,int pageNumber = 1, int pageSize = 1000);
        List<User> getAllProjectManagers();
        List<User> GetUsersNotOnProject(long projectId);

        List<User> GetUsersNotOnTask(long projectId, long taskId);
        bool deleteUser(long userId);
        User getById(long id);
        void setUserProfilePicture(User user, string url);


    }
}
