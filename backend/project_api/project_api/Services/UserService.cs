using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces;
using project_api.Models;

namespace project_api.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IGlobalRoleRepository _globalRoleRepository;
        private readonly UserManager<User> _userManager;
        private readonly IMapper mapper;

        public UserService(
            IUserRepository userRepository,
            IGlobalRoleRepository globalRoleRepository,
            UserManager<User> userManager,
            IMapper mapper
            )
        {
            _userRepository = userRepository;
            _globalRoleRepository = globalRoleRepository;
            _userManager = userManager;
            this.mapper = mapper;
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
            User? user = _userManager.Users.FirstOrDefault();
            if (user != null)
            {
                return mapper.Map<UserDetailsDTO>(user);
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
