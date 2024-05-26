using project_api.dto;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IProjectRepository
    {
        //PROJECT FUNCTIONS
        Task<List<ProjectDTO>?> GetAllProjectForUser(ProjectFilterDto projectFilter);
        Task<Project?> GetByIdAsync(long Id);
        Task<Project> CreateAsync(AddProjectRequestDto project);
        Task<Project?> DeleteProjectAsync(long Id);
        Task<Project>? UpdateAsync(long Id, Project project);
        
        // PROJECT MEMBERS FUNCTIONS

        Task<List<ProjectMembersInfoDto>> GetProjectMembers(long Id);
        Task<ProjectRole> DeleteMemberAsync(long projectId,long UserId);
        Task<ProjectRole> AddMemberToProject(long ProjectId,long UserId,long ProjectRoleId);

        // PROJECT STATUS FUNCTIONS
        Task<List<ProjectStatus>> GetProjectStatuses();
        Task<ProjectStatus?> GetStatusForProjectById(long Id);
        Task<Project?> UpdateProjectStatusById(long Id,long statusId);
        Task<List<Project>> getSubprojectsForProject(long ProjectId);
        Task<List<Models.ProjectTaskStatus>> GetTaskStatusesForProjectAsync(long projectId);
        Task<List<Models.ProjectTaskStatus>> getProjectTaskStatuses(long projectId);
        Task<bool> AddTaskStatusToProjectAsync(ProjectTaskStatusDto projectTaskStatusDto);
        Task<bool> RemoveTaskStatusFromProjectAsync(long projectId, long taskStatusId);
        Task<Models.ProjectTaskStatus>updateProjectTaskStatus(ProjectTaskStatusDto projectTaskStatusDto);

        Task<long> GetUserProjectRole(long userId, long projectId);

    }
}
