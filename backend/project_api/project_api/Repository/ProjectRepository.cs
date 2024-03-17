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

        public Task<List<Project>> GetAllProjectForUser(long Id)
        {
            var projects = context.ProjectRole
                .Where(x => x.user.UserId == Id)
                .Include(x => x.project)
                    .ThenInclude(x => x.Status)
                .Select(x => x.project);

            return null;
        }
    }
}
