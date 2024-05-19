using Microsoft.AspNetCore.Mvc;
using project_api.dto;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IProjectService
    {
        // PROJECT FUNCTIONS
        Task<List<ProjectDTO>> GetAllProjectForUser(ProjectFilterDto projectFilter);
        Task<Project> GetByIdAsync(long Id);
        Task<Project> CreateAsync(AddProjectRequestDto project);
        Task<Project?> DeleteProjectAsync(long Id);
        Task<Project>? UpdateAsync(long Id, Project project);
        Task<List<GlobalRole>> GetAllGlobalRoles();

        // PROJECT MEMBERS FUNCTIONS

        Task<ProjectRole> DeleteMemberAsync(long projectId, long UserId);
        Task<List<ProjectMembersInfoDto>> GetProjectMembers(long Id);
        Task<ProjectRole> AddMemberToProject(long ProjectId, long UserId, long ProjectRoleId);

        // PROJECT STATUS FUNCTIONS

        Task<List<ProjectStatus>> GetProjectStatuses();
        Task<ProjectStatus?> GetStatusForProjectById(long Id);
        Task<Project?> UpdateProjectStatusById(long Id, long statusId);
        Task<List<Models.ProjectTaskStatus>> GetTaskStatusesForProjectAsync(long projectId);

        Task<List<Project>> GetSubprojectsForProject(long ProjectId);
        Task<List<Models.ProjectTaskStatus>>getProjectTaskStatuses(long projectId);
        Task<bool> AddTaskStatusToProjectAsync(ProjectTaskStatusDto projectTaskStatusDto);
        Task<bool> RemoveTaskStatusFromProjectAsync(long projectId, long taskStatusId);
        Task<Models.ProjectTaskStatus>updateProjectTaskStatus(ProjectTaskStatusDto projectTaskStatusDto);

        Task<long> GetCurrentUserProjectRole(long projectId);
    }
}
