using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces;

namespace project_api.Controllers
{
    [Route("api/user")]
    [ApiController]
    public class UserController : ControllerBase
    {

        private readonly IProjectRepository projectRepository;

        public UserController(IProjectRepository projectRepository)
        {
            this.projectRepository = projectRepository;
        }

        [HttpGet]
        public UserDetailsDTO getUserDetails()
        {
            UserDetailsDTO dto = new UserDetailsDTO();
            dto.firstName = "test";
            dto.lastName = "test2";
            dto.username = "test";
            return dto;
        }
    }
}
