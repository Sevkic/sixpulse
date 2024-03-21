using AutoMapper;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.dto.User;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using System.Net.WebSockets;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserActivityController : ControllerBase
    {
        private readonly IUserActivityService _userActivityService;
        private readonly IUserService _userService;
        private readonly IMapper mapper;

        public UserActivityController(IUserActivityService userActivityService, IUserService userService, IMapper mapper)
        {
            _userActivityService = userActivityService;
            _userService = userService;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<IActionResult> GetUserActivities()
        {
            UserDetailsDTO userDetailsDTO = _userService.GetUserDetails();
            User user = _userService.getUserByUsername(userDetailsDTO.Username);

            var activities = await _userActivityService.GetUserActivityAsync(user.UserId);

            if(activities == null)
            {
               return NotFound();
            }

            var activitiesDTO = mapper.Map<UserActivityDTO>(activities);

            return Ok(activitiesDTO);
        }
    }
}
