using Microsoft.EntityFrameworkCore;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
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
        public async Task<IEnumerable<User>> GetAllUsersAsync()
        {
            return await _userRepository.GetAllUsersAsync();
        }
    }
}
