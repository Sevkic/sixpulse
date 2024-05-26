using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.dto.User;
using project_api.Models;


namespace project_api.Interfaces.ServiceInterface
{
    public interface IUserService
    {
        Task<User> Authenticate(string username, string password);
        Task<User> RegisterUserAsync(User user);
        Task<GlobalRole> GetGlobal(long roleId);
        void UpdateUserInfo(UserDetailsDTO dto);
        UserDetailsDTO GetUserDetails();
        Task<UserInfoDto> getUserById(long userId);

        Task<int> numberOfUsers();
        Task<bool> ChangeUserPassword(string username, string newPassword);
        User getUserByUsername(string username);
        List<User> getAllProjectManagers();

        List<User> GetAllUsers(string? filterQuery = null, int pageNumber = 1, int pageSize = 1000);
        List<User> GetUsersNotOnProject(long projectId);
        List<User> GetUsersNotOnTask(long projectId, long taskId);
        bool deleteUser(long userId);
        User getById(long id);
        public void setUserProfilePicture(string url);
        IActionResult getImage(string url);





        long GetUserGlobalRole();
        long GetUserId();
    }


}
