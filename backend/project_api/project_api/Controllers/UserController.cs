using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces;

namespace project_api.Controllers
{
    [Route("api/user")]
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
        public UserDetailsDTO updateUserDetails(UserDetailsDTO dto)
        {
            // TODO:
            //return userService.
            return null;
        }

        [HttpPut]
        public void leaveProject(long projectId)
        {
            // TODO:
        }

        // TODO: upload/update user image
    }
}
