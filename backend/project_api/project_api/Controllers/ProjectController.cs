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
using Task = project_api.Models.Task;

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
        [Route("User/filter")]
        [ProducesResponseType(200, Type = typeof(List<ProjectDTO>))]
        public async Task<IActionResult> getAllProjectForUser([FromQuery] ProjectFilterDto projectFilter)
        {
            var projects = await projectService.GetAllProjectForUser(projectFilter);

            if (projects == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<List<ProjectDTO>>(projects));
        }

        [HttpPost]
        [Route("projectTaskStatus/add")]
        public Task<bool> addProjectTaskStatus([FromBody] ProjectTaskStatusDto projectTaskStatusDto)
        {
            return this.projectService.AddTaskStatusToProjectAsync(projectTaskStatusDto);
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
        [Route("project/create")]
        public async Task<IActionResult> CreateProject([FromBody] AddProjectRequestDto requestDto)
        {

            if (requestDto == null || !ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }


            var ProjectDomainModel = await projectService.CreateAsync(requestDto);

            if (ProjectDomainModel == null)
            {
                return BadRequest("Already exist project with that name");
            }

            //mapping to dto model
            var ProjectDto = mapper.Map<ReturnSingleProjectDto>(ProjectDomainModel);

            return CreatedAtAction(nameof(getProjectById), new { Id = ProjectDomainModel.Id }, ProjectDto);
        }

        [HttpPut]
        [Route("delete/{Id:long}")]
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

        [HttpGet]
        [Route("getCurrentUserProjectRole/{projectId:long}")]
        public async Task<long> GetCurrentUserProjectRole([FromRoute] long projectId)
        {
            return await projectService.GetCurrentUserProjectRole(projectId);
        }
    }
}
