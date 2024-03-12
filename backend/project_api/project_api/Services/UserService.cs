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

        public UserService(
            IUserRepository userRepository,
            IGlobalRoleRepository globalRoleRepository,
            IMapper mapper,
            IHttpContextAccessor httpContextAccessor
            )
        {
            _userRepository = userRepository;
            _globalRoleRepository = globalRoleRepository;
            this.mapper = mapper;
            _httpContextAccessor = httpContextAccessor;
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
