using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectMemberController : ControllerBase
    {
        private readonly IProjectService projectService;
        private readonly IMapper mapper;

        public ProjectMemberController(IProjectService projectService, IMapper mapper)
        {
            this.projectService = projectService;
            this.mapper = mapper;
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<ProjectMembersInfoDto>))]
        public async Task<IActionResult> GetProjectMembersById([FromRoute] long Id)
        {
            var projectMembers = await projectService.GetProjectMembers(Id);

            if (projectMembers == null)
            {
                return NotFound();
            }

            return Ok(projectMembers);
        }


        [HttpPost]
        [ProducesResponseType(200, Type = typeof(ProjectMembersInfoDto))]
        public async Task<IActionResult> AddMemberToProject([FromBody] AddMemberToProjectDto requestDto)
        {

            var ProjectRole = await projectService.AddMemberToProject(requestDto.ProjectId, requestDto.UserId, requestDto.ProjectRoleId);

            if (ProjectRole == null)
            {
                return BadRequest("Already exist / Project,User not exist");
            }

            return Ok(mapper.Map<ProjectMembersInfoDto>(ProjectRole));
        }

        [HttpPut]
        [Route("delete")]
        public async Task<IActionResult> RemoveMemberFromProject([FromBody] RemoveMemberRequestDto requestDto)
        {
            var RoleDomainModel = await projectService.DeleteMemberAsync(requestDto.ProjectId, requestDto.UserId);

            if (RoleDomainModel == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<ProjectMembersInfoDto>(RoleDomainModel));
        }
    }
}
