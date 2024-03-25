using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Mappings;
using project_api.Models;


namespace project_api.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly ITokenService _tokenService;
        private readonly ILogger<AuthController> _logger;
        private readonly IMapper _mapper;


        public AuthController(
            IUserService userService,
            ITokenService tokenService,
            ILogger<AuthController> logger,
            IMapper mapper
            )
        {
            _userService = userService;
            _tokenService = tokenService;
            _logger = logger;
            _mapper = mapper;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest loginRequest)
        {

            var user = await _userService.Authenticate(loginRequest.Username, loginRequest.Password);

            if (user == null)
            {
                _logger.LogWarning("Login failed for {Username}: Invalid username or password", loginRequest.Username); 
                return Unauthorized("Neispravno korisničko ime ili lozinka.");
            }

            var token = _tokenService.GenerateToken(user);


            return Ok(new { token = token, user.UserId });
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] UserRegistrationRequest registerDto)
        {
            var globalRole = await _userService.GetGlobal(registerDto.RoleId);
            var user = _mapper.Map<UserRegistrationRequest, User>(registerDto);
            //var User = new User
            //{
            //    Username = registerDto.Username,
            //    Password = registerDto.Password,
            //    Email = registerDto.Email,
            //    FirstName = registerDto.FirstName,
            //    LastName = registerDto.LastName,
            //    GlobalRole = globalRole,
            //};
            user.GlobalRole = globalRole;
            user.Password = BCrypt.Net.BCrypt.HashPassword(registerDto.Password);

            var createdUser = await _userService.RegisterUserAsync(user);

            return Ok(new { createdUser.Username, createdUser.Email });
        }
    }
}
