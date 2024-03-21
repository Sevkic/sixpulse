using project_api.dto;
using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IProjectRepository
    {
        Task<List<ProjectDTO>?> GetAllProjectForUser(long Id, string filterName);
        Task<Project?> GetByIdAsync(long Id);
        Task<List<ProjectMembersInfoDto>> GetProjectMembers(long Id);
        Task<Project> CreateAsync(Project project);
        Task<Project?> DeleteProjectAsync(long Id);
        Task<Project>? UpdateAsync(long Id, Project project);
        Task<ProjectRole> DeleteMemberAsync(long projectId,long UserId);
        Task<ProjectRole> AddMemberToProject(long ProjectId,long UserId,long ProjectRoleId);

    }
}
