using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Models;


namespace project_api.Interfaces.ServiceInterface
{
    public interface IUserService
    {
        Task<User> Authenticate(string username, string password);
        Task<User> RegisterUserAsync(User user);
        Task<GlobalRole> GetGlobal(long roleId);
        UserDetailsDTO UpdateUserInfo(UserDetailsDTO dto);
        UserDetailsDTO GetUserDetails();
    }


}
