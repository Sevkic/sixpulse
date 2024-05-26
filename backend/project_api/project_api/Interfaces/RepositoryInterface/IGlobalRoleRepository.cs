using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IGlobalRoleRepository
    {

        public Task<GlobalRole> GetById(long roleId);
        public Task<List<GlobalRole>> GetAllGlobalRoles();
        public Task<List<ProjectRoleType>> GetAllGlobalRoleTypes();

    }
}
