using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces;
using project_api.Interfaces.ServiceInterface;
using project_api.Services;

namespace project_api.Controllers
{
    [Authorize]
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
        public void updateUserDetails(UserDetailsDTO dto)
        {
            userService.UpdateUserInfo(dto);
        }

        // TODO: upload/update user image
    }
}
