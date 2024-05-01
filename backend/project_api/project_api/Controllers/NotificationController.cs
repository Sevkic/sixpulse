using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NotificationController : ControllerBase
    {
        private readonly INotificationService notificationService;
        private readonly IMapper mapper;
        private readonly IUserService userService;

        public NotificationController(INotificationService notificationService,IMapper mapper, IUserService userService)
        {
            this.notificationService = notificationService;
            this.mapper = mapper;
            this.userService = userService;
        }


        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<NotificationDto>))]
        public async Task<IActionResult> getAllUserNotifications(long Id)
        {
            User user = userService.getUserByUsername(userService.GetUserDetails().Username);
            var notifications = await notificationService.GetAllNotificationsForUserAsync(user.UserId);

            if (notifications == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<List<NotificationDto>>(notifications));
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(NotificationDto))]
        public async Task<IActionResult> getNotificationById([FromRoute] long Id)
        {
            var notification = await notificationService.GetByIdAsync(Id);

            return Ok(mapper.Map<NotificationDto>(notification));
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

            return CreatedAtAction(nameof(getNotificationById), new { Id = NotificationDomainModel.NotificationId}, NotificationDto);
        }

        [HttpPut]
        [Route("delete/{Id:long}")]
        public async Task<IActionResult> DeleteNotification([FromRoute] long Id)
        {
            var notificationDomainModel = await notificationService.DeleteNotificationAsync(Id);

            if (notificationDomainModel == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<NotificationDto>(notificationDomainModel));
        }

        [HttpPut]
        [Route("{Id:long}")]
        public async Task<IActionResult> Update([FromRoute] long Id, [FromBody] UpdateNotificationDto updateRequest)
        {
            var NotificationDomainModel = mapper.Map<Notification>(updateRequest);

            NotificationDomainModel = await notificationService.UpdateAsync(Id, NotificationDomainModel);

            if (NotificationDomainModel == null)
            {
                return NotFound();
            }

            //convert Domain Model to DTO
            var notificationDto = mapper.Map<NotificationDto>(NotificationDomainModel);

            return Ok(notificationDto);
        }
    }
}
