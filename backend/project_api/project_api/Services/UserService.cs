using Microsoft.EntityFrameworkCore;
using project_api.Interfaces;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IGlobalRoleRepository _globalRoleRepository;
        private readonly ILogger<UserService> _logger;

        public UserService(
            IUserRepository userRepository,
            IGlobalRoleRepository globalRoleRepository,
            ILogger<UserService> logger
            )
        {
            _userRepository = userRepository;
            _globalRoleRepository = globalRoleRepository;
            _logger = logger;
        }

        public async Task<User> Authenticate(string username, string password)
        {
            _logger.LogInformation($"Authenticating user: {username}");

            var user =  _userRepository.GetByUsername(username,password);

            if (user != null && BCrypt.Net.BCrypt.Verify(password, user.Result.Password))
            {
                _logger.LogInformation($"User authenticated successfully: {username}");
                return user.Result; 
            }

            _logger.LogWarning($"Authentication failed for user: {username}");
            return null;
        }

        public async Task<User> RegisterUserAsync(User user)
        {
            _logger.LogInformation($"Registering user: {user.Username}");

            try
            {
                var registeredUser = await _userRepository.Add(user);
                _logger.LogInformation($"User registered successfully: {user.Username}");
                return registeredUser;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error registering user: {user.Username}");
                throw;
            }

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
