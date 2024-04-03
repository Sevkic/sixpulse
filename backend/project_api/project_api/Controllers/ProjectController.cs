using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Services;
using System.Reflection.Metadata.Ecma335;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectController : ControllerBase
    {
        private readonly IProjectService projectService;
        private readonly FileService fileService;
        private readonly IMapper mapper;
        private readonly IAttachmentService attachmentService;

        public ProjectController(IProjectService projectService, FileService fileService, IMapper mapper, IAttachmentService attachmentService)
        {
            this.projectService = projectService;
            this.fileService = fileService;
            this.mapper = mapper;
            this.attachmentService = attachmentService;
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

        [HttpGet]
        [Route("Subproject/{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<ProjectDTO>))]
        public async Task<IActionResult> getSubprojectsForProject([FromRoute] long Id)
        {
            var subprojects = await projectService.GetSubprojectsForProject(Id);

            if(subprojects == null)
            {
                return NotFound();
            }

            var subprojectDto = mapper.Map<List<ProjectDTO>>(subprojects);

            return Ok(subprojectDto);
        }

        [HttpPost]
        [Route("File/{Id:long}")]
        public void uploadProjectFile([FromRoute] long Id, IFormFile file)
        {
            String path = "..\\..\\..\\..\\Files\\Project\\" + Id;

            fileService.SaveFile(file, path, Id, EntityAttachmentType.Project);
        }

        [HttpGet("{projectId}/getAllAttachments")]
        public List<Attachment> GetAttachments(long projectId)
        {
            return attachmentService.GetAttachmentsForProject(projectId);
        }
       
    }
}
