using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.dto.User;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserActivityController : ControllerBase
    {
        [HttpGet]
        public List<UserActivityDTO> GetUserActivities()
        {
            return null;
        }
    }
}
