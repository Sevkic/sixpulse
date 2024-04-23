using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Repository;

namespace project_api.Services
{
    public class ProjectService : IProjectService
    {
        private readonly IProjectRepository projectRepository;
        private readonly IGlobalRolesService globalRolesService;

        public ProjectService(IProjectRepository projectRepository, IGlobalRolesService globalRolesService)
        {
            this.projectRepository = projectRepository;
            this.globalRolesService = globalRolesService;   
        }

        // PROJECT FUNCTIONS
        public async Task<Project> CreateAsync(AddProjectRequestDto project)
        {
            return await projectRepository.CreateAsync(project);
        }
        public async Task<Project?> DeleteProjectAsync(long Id)
        {
            return await projectRepository.DeleteProjectAsync(Id);
        }

        public async Task<List<ProjectDTO>> GetAllProjectForUser(ProjectFilterDto projectFilter)
        {
            return await projectRepository.GetAllProjectForUser(projectFilter);
        }

        public async Task<Project> GetByIdAsync(long Id)
        {
            return await projectRepository.GetByIdAsync(Id);
        }

        public async Task<Project>? UpdateAsync(long Id, Project project)
        {
            return await projectRepository.UpdateAsync(Id, project);
        }

        // PROJECT MEMBERS FUNCTIONS

        public async Task<ProjectRole> AddMemberToProject(long ProjectId, long UserId, long ProjectRoleId)
        {
            return await projectRepository.AddMemberToProject(ProjectId, UserId, ProjectRoleId);
        }

        public async Task<ProjectRole> DeleteMemberAsync(long projectId, long UserId)
        {
            return await projectRepository.DeleteMemberAsync(projectId, UserId);
        }

        public async Task<List<ProjectMembersInfoDto>> GetProjectMembers(long Id)
        {
            return await projectRepository.GetProjectMembers(Id);
        }

        // PROJECT STATUS FUNCTIONS

        public async Task<List<ProjectStatus>> GetProjectStatuses()
        {
            return await projectRepository.GetProjectStatuses();
        }

        public async Task<ProjectStatus?> GetStatusForProjectById(long Id)
        {
            return await projectRepository.GetStatusForProjectById(Id);
        }

        public async Task<Project?> UpdateProjectStatusById(long Id, long statusId)
        {
            return await projectRepository.UpdateProjectStatusById(Id, statusId);
        }

        public async Task<List<Project>> GetSubprojectsForProject(long ProjectId)
        {
            return await projectRepository.getSubprojectsForProject(ProjectId);
        }

        public async Task<List<Models.ProjectTaskStatus>> GetTaskStatusesForProjectAsync(long projectId)
        {
            return await projectRepository.GetTaskStatusesForProjectAsync(projectId);
        }

        public async Task<List<Models.ProjectTaskStatus>> getProjectTaskStatuses(long projectId)
        {
            return await projectRepository.getProjectTaskStatuses(projectId);
        }
        public async Task<bool> AddTaskStatusToProjectAsync(ProjectTaskStatusDto projectTaskStatusDto)
        {
            return await projectRepository.AddTaskStatusToProjectAsync(projectTaskStatusDto);
        }
        public async Task<bool> RemoveTaskStatusFromProjectAsync(long projectId, long taskStatusId)
        {
            return await projectRepository.RemoveTaskStatusFromProjectAsync(projectId, taskStatusId);
        }

        public async Task<List<GlobalRole>> GetAllGlobalRoles()
        {
            return await globalRolesService.GetAllGlobalRoles();
        }

        public async Task<ProjectTaskStatus> updateProjectTaskStatus(ProjectTaskStatus projectTaskStatus)
        {
            return await projectRepository.updateProjectTaskStatus(projectTaskStatus);
        }
    }
}
