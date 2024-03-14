using AutoMapper;
using project_api.dto;
using project_api.Interfaces;
using project_api.Models;
using System.Security.Claims;

namespace project_api.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IGlobalRoleRepository _globalRoleRepository;
        private readonly IMapper mapper;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly ILogger<UserService> _logger;

        public UserService(
            IUserRepository userRepository,
            IGlobalRoleRepository globalRoleRepository,
            IMapper mapper,
            IHttpContextAccessor httpContextAccessor
            IGlobalRoleRepository globalRoleRepository,
            ILogger<UserService> logger
            )
        {
            _userRepository = userRepository;
            _globalRoleRepository = globalRoleRepository;
            this.mapper = mapper;
            _httpContextAccessor = httpContextAccessor;
            _logger = logger;
        }

        public async Task<User> Authenticate(string username, string password)
        {
            _logger.LogInformation($"Authenticating user: {username}");

            var user = await _userRepository.GetByUsername(username, password);


            if (user != null && BCrypt.Net.BCrypt.Verify(password, user.Password))
            {
                _logger.LogInformation($"User authenticated successfully: {username}");
                return user; 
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
            _logger.LogInformation($"Retrieving global role: {roleId}");

            try
            {
                var role = await _globalRoleRepository.GetById(roleId);
                _logger.LogInformation($"Global role retrieved: {roleId}");
                return role;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error retrieving global role: {roleId}");
                throw;
            }
        }

        public UserDetailsDTO GetUserDetails()
        {
            string username = _httpContextAccessor.HttpContext.User.FindFirstValue(ClaimTypes.Name);

            User? user = _userRepository.GetByUsername(username).Result;
            if (user != null)
            {
                //return mapper.Map<UserDetailsDTO>(user);
                UserDetailsDTO dto = new UserDetailsDTO();
                dto.username = user.Username;
                dto.firstName = user.FirstName;
                dto.lastName = user.LastName;
                return dto;
            }
            else
            {
                return null;
            }
            
        }

        public UserDetailsDTO UpdateUserInfo(UserDetailsDTO userDetailsDTO)
        {

            UserDetailsDTO dto = new UserDetailsDTO();
            dto.firstName = "test";
            dto.lastName = "test2";
            dto.username = "test";
            return dto;
        }

    }
}
