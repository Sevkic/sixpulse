using project_api.Models;
using System.Threading.Tasks;


namespace project_api.Interfaces
{
    public interface IUserService
    {
        Task<User> Authenticate(string username, string password);
    }
}
