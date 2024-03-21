using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Controllers
{
    //[Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class ActivityController : ControllerBase
    {
        private readonly IActivityService _activityService;
        private readonly IUserService _userService;
        private readonly IMapper mapper;

        public ActivityController(IActivityService activityService,IUserService userService,IMapper _mapper)
        {
            this._activityService = activityService;
            this._userService = userService;
            mapper = _mapper;
        }

        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<ActivityDto>))]
        public async Task<IActionResult> getAllActivityForUser(long Id, [FromQuery] string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            //proveriti da li user postoji,sacekati UserService
            var domainActivities = await _activityService.GetAllActivityForUserAsync(Id, filterName,pageNumber,pageSize);

            if(domainActivities == null)
            {
                return NotFound();
            }

            //mapirati podatke u DTO

            var activitiesDto = mapper.Map<List<ActivityDto>>(domainActivities);

            return Ok(activitiesDto);
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(ActivityDto))]
        public async Task<IActionResult> getActivityById([FromRoute]long Id)
        {   
            //uzeti activity model iz baze
            var domainActivity = await _activityService.GetByIdAsync(Id);
            if(domainActivity == null)
            {
                return NotFound();
            }
            //mapirati ti ga u dto

            var activityDto = mapper.Map<ActivityDto>(domainActivity);

            return Ok(activityDto);
        }



    }
}
