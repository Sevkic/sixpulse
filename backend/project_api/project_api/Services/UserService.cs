using Microsoft.EntityFrameworkCore;
using project_api.dto;
using project_api.Interfaces;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IGlobalRoleRepository _globalRoleRepository;

        public UserService(
            IUserRepository userRepository,
            IGlobalRoleRepository globalRoleRepository
            )
        {
            _userRepository = userRepository;
            _globalRoleRepository = globalRoleRepository;
        }

        public async Task<User> Authenticate(string username, string password)
        {
            var user =  _userRepository.GetByUsername(username,password);

            if (user != null && BCrypt.Net.BCrypt.Verify(password, user.Result.Password))
            {
                return user.Result; 
            }

            return null;
        }

        public async Task<User> RegisterUserAsync(User user)
        {
            return await _userRepository.Add(user);
        }

        public async Task<GlobalRole> GetGlobal(long roleId)
        {
            return await _globalRoleRepository.GetById(roleId);
        }

        public UserDetailsDTO GetUserDetails()
        {
            return null;
        }

        public UserDetailsDTO UpdateUserInfo()
        {
            // TODO: da se prepravi kad se merguje branch na kom radi nikola
            UserDetailsDTO dto = new UserDetailsDTO();
            dto.firstName = "test";
            dto.lastName = "test2";
            dto.username = "test";
            return dto;
        }

        // TODO: create getCurrentUser
    }
}
