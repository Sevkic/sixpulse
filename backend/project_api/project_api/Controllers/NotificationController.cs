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
        private readonly INotificationService notificationService;
        private readonly IMapper mapper;

        public NotificationController(INotificationService notificationService,IMapper mapper)
        {
            this.notificationService = notificationService;
            this.mapper = mapper;
        }

        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<NotificationDto>))]
        public async Task<IActionResult> getAllUserNotifications(long Id, bool? isReaded)
        {
            return Ok();
        }

        [HttpPost]
        public async Task<IActionResult> CreateNotification([FromBody] AddNotificationRequestDto requestDto)
        {

            if (requestDto == null || !ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            //map to domain model
            var NotificationDomainModel = mapper.Map<Notification>(requestDto);

            NotificationDomainModel = await notificationService.CreateAsync(NotificationDomainModel,requestDto.SenderId,requestDto.ReceiverId);

            if (NotificationDomainModel == null)
            {
                return BadRequest("Sender/Receiver doesnt exist");
            }

            //mapping to dto model
            var NotificationDto = mapper.Map<NotificationDto>(NotificationDomainModel);

            return Ok(NotificationDto);
            
            //odraditi CreatedAtAction
            //return CreatedAtAction(nameof(getProjectById), new { Id = ProjectDomainModel.Id }, ProjectDto);
        }
    }
}
