using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;
using project_api.Models.DTOs;
using project_api.Services;

namespace project_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TaskMemberController : ControllerBase
    {
        private readonly ITaskService taskService;
        private readonly IMapper mapper;

        public TaskMemberController(ITaskService taskService,IMapper mapper)
        {
            this.taskService = taskService;
            this.mapper = mapper;
        }

        [HttpGet]
        [Route("{Id:long}")]
        [ProducesResponseType(200, Type = typeof(List<TaskMembersInfoDto>))]
        public async Task<IActionResult> GetAllMembersOfTask([FromRoute]long Id)
        {
            var domainUsers = await taskService.GiveAllMembersOfTask(Id);

            if (domainUsers == null)
            {
                return NotFound("Task with that id do not exists!");
            }

            return Ok(mapper.Map<List<TaskMembersInfoDto>>(domainUsers));
        }

        [HttpPost]
        [ProducesResponseType(200, Type = typeof(TaskMembersInfoDto))]
        public async Task<IActionResult> AddMemberToTask([FromBody] MemberTask addMember)
        {

            var User = await taskService.AddMemberToTask(addMember.UserId, addMember.TaskId);

            if (User == null)
            {
                return BadRequest("Already exist / Task,User not exist");
            }

            return Ok(mapper.Map<TaskMembersInfoDto>(User));
        }

        [HttpDelete]
        [ProducesResponseType(200, Type = typeof(TaskMembersInfoDto))]
        public async Task<IActionResult> RemoveMemberFromTask([FromBody] MemberTask requestDto)
        {
            var UserDomainModel = await taskService.DeleteMemberAsync(requestDto.UserId, requestDto.TaskId);

            if (UserDomainModel == null)
            {
                return NotFound();
            }

            return Ok(mapper.Map<TaskMembersInfoDto>(UserDomainModel));
        }

        [HttpPost]
        [Route("updateResponsibleAssignee")]
        public async Task<IActionResult> UpdateResponsible([FromBody] MemberTask requestDto)
        {
            var isUpdated = await taskService.UpdateResponsible(requestDto.TaskId, requestDto.UserId);

            if (isUpdated)
            {
                return Ok(new { message = "Responsible assignee successfully updated." });
            }
            else
            {
                return NotFound(new { message = "Unsuccessful update od responsible assignee." });
            }
        }
    }
}
