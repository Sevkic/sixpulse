using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using System.Reflection.Metadata.Ecma335;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectController : ControllerBase
    {
        private readonly IProjectService projectService;
        private readonly IMapper mapper;

        public ProjectController(IProjectService projectService, IMapper mapper)
        {
            this.projectService = projectService;
            this.mapper = mapper;
        }

        [HttpGet]
        [Route("User/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<ProjectDTO>))]
        public async Task<IActionResult> getAllProjectForUser(long Id, [FromQuery] string? filterName)
        {
            var projects = await projectService.GetAllProjectForUser(Id, filterName);

            if (projects == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<List<ProjectDTO>>(projects));
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(ReturnSingleProjectDto))]
        public async Task<IActionResult> getProjectById([FromRoute] long Id)
        {
            var project = await projectService.GetByIdAsync(Id);

            return Ok(mapper.Map<ReturnSingleProjectDto>(project));
        }

        [HttpGet]
        [Route("Members/{Id:long}")]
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
        public async Task<IActionResult> CreateProject([FromBody] AddProjectRequestDto requestDto)
        {

            if (requestDto == null || !ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            //map to domain model
            var ProjectDomainModel = mapper.Map<Project>(requestDto);

            ProjectDomainModel = await projectService.CreateAsync(ProjectDomainModel);

            if (ProjectDomainModel == null)
            {
                return BadRequest("Already exist project with that name");
            }

            //mapping to dto model
            var ProjectDto = mapper.Map<ReturnSingleProjectDto>(ProjectDomainModel);

            return CreatedAtAction(nameof(getProjectById), new { Id = ProjectDomainModel.Id }, ProjectDto);
        }

        [HttpDelete]
        [Route("{Id:long}")]
        public async Task<IActionResult> DeleteProject([FromRoute] long Id)
        {
            var projectDomainModel = await projectService.DeleteProjectAsync(Id);

            if(projectDomainModel == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<ReturnSingleProjectDto>(projectDomainModel));
        }

        [HttpPost]
        [Route("Members")]
        [ProducesResponseType(200, Type = typeof(ProjectMembersInfoDto))]
        public async Task<IActionResult> AddMemberToProject([FromBody] AddMemberToProjectDto requestDto)
        {

            var ProjectRole = await projectService.AddMemberToProject(requestDto.ProjectId, requestDto.UserId, requestDto.ProjectRoleId);

            if(ProjectRole == null)
            {
                return BadRequest("Already exist / Project,User not exist");
            }

            return Ok(mapper.Map<ProjectMembersInfoDto>(ProjectRole));
        }

        [HttpDelete]
        [Route("Members")]
        public async Task<IActionResult> RemoveMemberFromProject([FromBody] RemoveMemberRequestDto requestDto)
        {
            var RoleDomainModel = await projectService.DeleteMemberAsync(requestDto.ProjectId, requestDto.UserId);

            if (RoleDomainModel == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<ProjectMembersInfoDto>(RoleDomainModel));
        }

        [HttpPut]
        [Route("{Id:long}")]
        public async Task<IActionResult> Update([FromRoute] long Id, [FromBody] UpdateProjectDto updateRequest)
        {
            var ProjectDomainModel = mapper.Map<Project>(updateRequest);

            ProjectDomainModel = await projectService.UpdateAsync(Id, ProjectDomainModel);

            if (ProjectDomainModel == null)
            {
                return NotFound();
            }

            //convert Domain Model to DTO
            var projectDto = mapper.Map<ReturnSingleProjectDto>(ProjectDomainModel);

            return Ok(projectDto);
        }

    }
}
