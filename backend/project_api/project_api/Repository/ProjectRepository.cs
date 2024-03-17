using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class ProjectRepository : IProjectRepository
    {

        private readonly DataContext context;

        public ProjectRepository(DataContext context)
        {
            this.context = context;
        }

        public async Task<List<Project>?> GetAllProjectForUser(long Id, string filterName)
        {
            if(!await context.User.AnyAsync(u => u.UserId == Id))
            {
                return null;
            }

            var projects = context.ProjectRole
                .Where(x => x.user.UserId == Id)
                .Include(x => x.project)
                    .ThenInclude(x => x.Status)
                .Select(x => x.project);

            if (!string.IsNullOrWhiteSpace(filterName))
            {
                projects = projects.Where(p => p.name.Contains(filterName));
            }

            return await projects.ToListAsync();
        }

        public async Task<Project?> GetByIdAsync(long Id)
        {
            return await context.Project
                .Include(p => p.Status)
                .SingleOrDefaultAsync(p => p.Id == Id);
        }
    }
}
