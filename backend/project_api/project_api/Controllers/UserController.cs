using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Services;

namespace project_api.Controllers
{
    //[Authorize]
    [Route("api/User")]
    [ApiController]
    public class UserController : ControllerBase
    {

        private readonly IUserService userService;
        private readonly FileService fileService;
        private readonly IMapper mapper;

        public UserController(IUserService userService, FileService fileService,IMapper mapper)
        {
            this.userService = userService;
            this.fileService = fileService;
            this.mapper = mapper;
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
        public async Task<IActionResult> getAllUsers([FromQuery] string? filterQuery,[FromQuery] int PageNumber = 1, [FromQuery] int pageSize = 1000)
        {
            var users = userService.GetAllUsers(filterQuery,PageNumber,pageSize);

            if(users == null)
            {
                return NotFound();
            }

            return Ok(users);
        }

        [HttpGet("NumberOfUsers")]
        public async Task<IActionResult> numberOfUsers()
        {
            return Ok(await userService.numberOfUsers());
        }

        [HttpGet("ProjectManagers")]
        public async Task<IActionResult> getAllProjectManagers()
        {
            var users = userService.getAllProjectManagers();

            if (users == null)
            {
                return NotFound();
            }

            var usersDTO = mapper.Map<List<ManagerDto>>(users);

            return Ok(usersDTO);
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

        [HttpPost]
        [Route("user/{Id:long}/upload")]
        public void uploadUserFile([FromRoute] long Id, IFormFile file)
        {
            String path = "..\\..\\..\\..\\Files\\User\\" + Id;

            fileService.SaveFile(file, path, Id, Models.EntityAttachmentType.User);
        }

        [HttpPut]
        [Route("delete")]
        public async Task<IActionResult> deleteUser(long userId)
        {
            bool deleted = userService.deleteUser(userId);

            if(deleted)
            {
                return Ok(new { message = "User successfully deleted" });
            }
            else 
            {
                return NotFound(new {message = "User not found"});
            }
        }
    }
}
