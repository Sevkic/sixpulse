using project_api.Interfaces;
using project_api.Models;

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
    }
}
