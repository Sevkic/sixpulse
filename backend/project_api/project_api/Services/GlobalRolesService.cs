using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Services
{
    public class GlobalRolesService : IGlobalRolesService
    {
        private readonly IGlobalRoleRepository _globalRoleRepository;

        public GlobalRolesService(IGlobalRoleRepository globalRoleRepository)
        {
            _globalRoleRepository = globalRoleRepository;
        }
        public async Task<List<GlobalRole>> GetAllGlobalRoles()
        {
           return await _globalRoleRepository.GetAllGlobalRoles();
        }

        public async Task<List<ProjectRoleType>> GetAllProjectRoleTypes()
        {
            return await _globalRoleRepository.GetAllGlobalRoleTypes();
        }
    }
}
