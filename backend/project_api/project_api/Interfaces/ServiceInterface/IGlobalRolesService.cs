using project_api.Models;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IGlobalRolesService
    {
        public Task<List<GlobalRole>> GetAllGlobalRoles();
        public Task<List<ProjectRoleType>> GetAllProjectRoleTypes();

    }
}
