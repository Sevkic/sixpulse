using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.Models.DTOs;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectController : ControllerBase
    {
        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<ActivityDto>))]
        public async Task<IActionResult> getAllProjectForUser(long Id, [FromQuery] string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            //proveriti da li user postoji,sacekati UserService
            //var domainProjects = await _activityService.GetAllActivityForUserAsync(Id, filterName, pageNumber, pageSize);
            //var domainProjects = await _activityService.GetAllActivityForUserAsync(Id, filterName, pageNumber, pageSize);

            //if (domainProjects == null)
            //{
            //    return NotFound();
            //}

            ////mapirati podatke u DTO

            //var activitiesDto = mapper.Map<List<ActivityDto>>(domainActivities);

            //return Ok(activitiesDto);
            return Ok();
        }
    }
}
