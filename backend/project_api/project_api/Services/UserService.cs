using Microsoft.EntityFrameworkCore;
using project_api.Interfaces;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;

        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<User> Authenticate(string username, string password)
        {
            return await _userRepository.Get(username, password);
        }

        public async Task<User> RegisterUserAsync(User user)
        {
            return await _userRepository.Add(user);
        }
    }
}
