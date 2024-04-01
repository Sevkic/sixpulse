using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Services;

namespace project_api.Controllers
{
    [Authorize]
    [Route("api/User")]
    [ApiController]
    public class UserController : ControllerBase
    {

        private readonly IUserService userService;
        
        public UserController(IUserService userService)
        {
            this.userService = userService;
        }

        [HttpGet]
        public UserDetailsDTO getUserDetails()
        {
            return userService.GetUserDetails();
        }

        [HttpPut]
        public void updateUserDetails(UserDetailsDTO dto)
        {
            userService.UpdateUserInfo(dto);
        }

        [HttpPut("changepassword")]
        public async Task<IActionResult> ChangePassword(ChangePasswordDTO dto)
        {
            string username = HttpContext.User.Identity.Name;

            var newPass = BCrypt.Net.BCrypt.HashPassword(dto.NewPassword);

            var result = await userService.ChangeUserPassword(username, newPass);

            if (result)
            {
                return Ok("Password changed successfully.");
            }
            else
            {
                return BadRequest("Failed to change password.");
            }
        }

        [HttpGet("getAllUsers")]
        public async Task<IActionResult> getAllUsers()
        {
            var users = userService.GetAllUsers();

            if(users == null)
            {
                return NotFound();
            }

            return Ok(users);
        }

        [HttpGet("notOnProject")]
        public async Task<IActionResult> GetUsersNotOnProject(long projectId)
        {
            var users = userService.GetUsersNotOnProject(projectId);
            if(users == null)
            {
                return NotFound();
            }

            return Ok(users);
        }

        [HttpGet("notOnTask")]
        public async Task<IActionResult> GetUsersNotOnTask(long projectId,long taskId)
        {
            var users = userService.GetUsersNotOnTask(projectId, taskId);
            if (users == null)
            {
                return NotFound();
            }

            return Ok(users);
        }
    }
}
