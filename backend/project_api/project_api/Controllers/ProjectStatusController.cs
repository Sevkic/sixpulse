using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Services;

namespace project_api.Controllers
{
    [Route("api/[controller]/projectstatus")]
    [ApiController]
    public class ProjectStatusController : ControllerBase
    {
        private readonly IProjectService projectService;
        private readonly IMapper mapper;

        public ProjectStatusController(IProjectService projectService,IMapper mapper)
        {
            this.projectService = projectService;
            this.mapper = mapper;
        }

        [HttpGet("get/allstatuses")]
        [ProducesResponseType(200, Type = typeof(List<ProjectStatus>))]
        public async Task<IActionResult> getAllProjectStatuses()
        {
            var projectStatuses = await projectService.GetProjectStatuses();

            if (projectStatuses == null)
            {
                return NotFound();
            }

            return Ok(projectStatuses);
        }

        [HttpGet]
        [HttpGet("get/{Id:long}/status")]
        [ProducesResponseType(200, Type = typeof(List<ProjectStatus>))]
        public async Task<IActionResult> getStatusForProjectById([FromRoute] long Id)
        {
            var projectStatus = await projectService.GetStatusForProjectById(Id);

            if (projectStatus == null)
            {
                return NotFound();
            }

            return Ok(projectStatus);
        }

        [HttpPut]
        [Route("{Id:long}")]
        public async Task<IActionResult> Update([FromRoute] long Id, [FromBody] updateProjectStatusDto updateRequest)
        {
            var ProjectDomainModel = await projectService.UpdateProjectStatusById(Id, updateRequest.statusId);

            if (ProjectDomainModel == null)
            {
                return NotFound();
            }

            //convert Domain Model to DTO
            var projectDto = mapper.Map<ReturnSingleProjectDto>(ProjectDomainModel);

            return Ok(projectDto);
        }


        [HttpGet("{projectId}/taskstatuses")]
        public async Task<IActionResult> GetTaskStatusesForProject(long projectId)
        {
            var taskStatuses = await projectService.GetTaskStatusesForProjectAsync(projectId);

            if (taskStatuses == null)
            {
                return NotFound();
            }

            return Ok(taskStatuses);
        }

        //Endpoiont za pravljenje  i ubacivnaje task statusa u projekat.



        //Endpoint za dovlacenje svih taskStatusa izTaskStatusTabele koji nisu na tom projektu.
    }
}
