using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.Data;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Services;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NotificationController : ControllerBase
    {
        public NotificationController()
        {
            
        }

        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<NotificationDto>))]
        public async Task<IActionResult> getAllUserNotifications(long Id, bool? isReaded)
        {
            return Ok();
        }
    }
}
