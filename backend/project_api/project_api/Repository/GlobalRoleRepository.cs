using Microsoft.EntityFrameworkCore;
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

        public async Task<List<GlobalRole>> GetAllGlobalRoles()
        {
            return await _context.GlobalRole.ToListAsync();
        }

        public async Task<List<ProjectRoleType>> GetAllGlobalRoleTypes()
        {
            return await _context.ProjectRoleType.ToListAsync();
        }

        public async Task<GlobalRole> GetById(long roleId)
        {
            return await _context.GlobalRole.FindAsync(roleId);
        }



    }
}
