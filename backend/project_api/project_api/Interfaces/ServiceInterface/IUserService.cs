using project_api.Models;
using project_api.Models.DTOs;
using System.Threading.Tasks;


namespace project_api.Interfaces.ServiceInterface
{
    public interface IUserService
    {
        Task<User> Authenticate(string username, string password);
        Task<User> RegisterUserAsync(User user);
        Task<GlobalRole> GetGlobal(long roleId);
        Task<IEnumerable<User>> GetAllUsersAsync();
    }


}
