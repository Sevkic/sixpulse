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
        [ProducesResponseType(200, Type = typeof(List<AllActivityDto>))]
        public async Task<IActionResult> getAllActivityForUser(long Id)
        {
            //proveriti da li user postoji,sacekati UserService
            var domain_activities = await _activityService.GetAllActivityForUserAsync(Id);

            if(domain_activities == null)
            {
                return NotFound();
            }

            //mapirati podatke u DTO

            var activitiesDto = mapper.Map<List<AllActivityDto>>(domain_activities);

            return Ok(activitiesDto);
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(Activity))]
        public async Task<IActionResult> getActivityById([FromRoute]long Id)
        {   
            //uzeti activity model iz baze
            var activity = await _activityService.GetByIdAsync(Id);
            if(activity == null)
            {
                return NotFound();
            }

            //mapirati ti ga u dto

            return Ok(activity);
        }
    }
}
