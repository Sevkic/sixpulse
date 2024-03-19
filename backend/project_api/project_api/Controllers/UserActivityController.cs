using AutoMapper;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.dto.User;
using project_api.Interfaces.ServiceInterface;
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
        public List<UserActivityDTO> GetUserActivities()
        {
            return null;
        }
    }
}
