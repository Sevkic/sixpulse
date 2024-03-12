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
        private readonly ITokenService _tokenService;
        private readonly ILogger<AuthController> _logger; // Dodaj ILogger



        public AuthController(
            IUserService userService,
            IUserRepository userRepository,
            ITokenService tokenService,
            ILogger<AuthController> logger
            )
        {
            _userService = userService;
            _tokenService = tokenService;
            _logger = logger;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest loginRequest)
        {
            _logger.LogInformation($"Login attempt for {loginRequest.Username}");

            var user = await _userService.Authenticate(loginRequest.Username, loginRequest.Password);

            if (user == null)
            {
                _logger.LogWarning($"Login failed for {loginRequest.Username}: Invalid username or password");
                return Unauthorized("Neispravno korisničko ime ili lozinka.");
            }

            var token = _tokenService.GenerateToken(user);
            _logger.LogInformation($"User {loginRequest.Username} logged in successfully");

            return Ok(new { token = token });
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] UserRegistrationRequest registerDto)
        {
            _logger.LogInformation($"Registration attempt for {registerDto.Username}");

            var globalRole = await _userService.GetGlobal(registerDto.RoleId);
            var user = new User
            {
                Username = registerDto.Username,
                Password = BCrypt.Net.BCrypt.HashPassword(registerDto.Password),
                Email = registerDto.Email,
                FirstName = registerDto.FirstName,
                LastName = registerDto.LastName,
                GlobalRole = globalRole,
            };

            var createdUser = await _userService.RegisterUserAsync(user);
            _logger.LogInformation($"User {createdUser.Username} registered successfully");

            return Ok(new { createdUser.Username, createdUser.Email });
        }
    }
}
