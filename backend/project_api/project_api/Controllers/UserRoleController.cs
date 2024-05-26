using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Services;

namespace project_api.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class UserRoleController : Controller
    {
        private readonly IGlobalRolesService _globalRolesService;

        public UserRoleController(IGlobalRolesService globalRoleService)
        {
            this._globalRolesService = globalRoleService ;
        }

        [HttpGet]
        [Route("globalRoles")]
        public async Task<List<GlobalRole>> getAllGlobalRoles()
        {
            return await _globalRolesService.GetAllGlobalRoles();
        }

        [HttpGet]
        [Route("globarRoleTypes")]
        public async Task<List<ProjectRoleType>> getAllProjectRoleTypes()
        {
            return await _globalRolesService.GetAllProjectRoleTypes();
        }
    }
}
