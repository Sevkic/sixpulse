using Microsoft.AspNetCore.Mvc;
using Org.BouncyCastle.Crypto.Generators;
using project_api.Interfaces;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Repository;
using project_api.Services;
using System.Threading.Tasks;


namespace project_api.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IUserRepository _userRepository;


        public AuthController(IUserService userService, IUserRepository userRepository)
        {
            _userService = userService;
            _userRepository = userRepository;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest loginRequest)
        {
            var user = await _userService.Authenticate(loginRequest.Username, loginRequest.Password);

            if (user == null)
            {
                return Unauthorized("Neispravno korisničko ime ili lozinka.");
            }

            return Ok(new { poruka = "Uspešno prijavljivanje" });
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] UserRegistrationRequest registerDto)
        {
            var globalRole = await _userService.GetGlobal(registerDto.RoleId);
            var user = new User
            {
                Username = registerDto.Username,
                Password = registerDto.Password,
                Email = registerDto.Email,
                FirstName = registerDto.FirstName,
                LastName = registerDto.LastName,
                GlobalRole = globalRole,
            };
            user.Password = BCrypt.Net.BCrypt.HashPassword(registerDto.Password);

            var createdUser = await _userService.RegisterUserAsync(user);

            return Ok(new { UserId = createdUser.UserId, createdUser.Username, createdUser.Email });
        }
    }
}
