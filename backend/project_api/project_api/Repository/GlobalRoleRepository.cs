using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{

    public class GlobalRoleRepository : IGlobalRoleRepository
    {
        private readonly DataContext _context;

        public GlobalRoleRepository(DataContext context)
        {
            _context = context;
        }

        public async Task<GlobalRole> GetById(long roleId)
        {
            return await _context.GlobalRole.FindAsync(roleId);
        }

    }
}
