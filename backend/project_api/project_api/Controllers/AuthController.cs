using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces;
using project_api.Models.DTOs;
using project_api.Services;
using System.Threading.Tasks;


namespace project_api.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;

        public AuthController(IUserService userService)
        {
            _userService = userService;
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
    }
}
