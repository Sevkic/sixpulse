using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Controllers
{
    //[Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class ActivityController : ControllerBase
    {
        private readonly IActivityService _activityService;
        private readonly IUserService _userService;

        public ActivityController(IActivityService activityService,IUserService userService)
        {
            this._activityService = activityService;
            this._userService = userService;
        }

        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<Activity>))]
        public async Task<IActionResult> getAllActivityForUser(long Id)
        {
            //proveriti da li user postoji,sacekati UserService

            var activities = await _activityService.GetAllActivityForUserAsync(Id);


            return Ok(activities);
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(Activity))]
        public async Task<IActionResult> getActivityById(long Id)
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
