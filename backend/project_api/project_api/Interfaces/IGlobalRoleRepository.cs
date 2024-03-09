using project_api.Models;

namespace project_api.Interfaces
{
    public interface IGlobalRoleRepository
    {

        public Task<GlobalRole> GetById(long roleId);
    }
}
