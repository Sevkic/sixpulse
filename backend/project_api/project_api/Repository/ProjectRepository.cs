using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class ProjectRepository : IProjectRepository
    {

        private readonly DataContext dataContext;

        public ProjectRepository(DataContext dataContext)
        {
            this.dataContext = dataContext;
        }

        public async Task<Project> CreateAsync(Project project)
        {
            project.startline = DateTime.Now;
            project.Status = await dataContext.ProjectStatus.FirstOrDefaultAsync(a => a.Id == 1);

            await dataContext.Project.AddAsync(project);
            await dataContext.SaveChangesAsync();
            return project;
        }

        public async Task<List<Project>?> GetAllProjectForUser(long Id, string filterName)
        {
            if(!await dataContext.User.AnyAsync(u => u.UserId == Id))
            {
                return null;
            }

            var projects = dataContext.ProjectRole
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
            return await dataContext.Project
                .Include(p => p.Status)
                .SingleOrDefaultAsync(p => p.Id == Id);
        }

        public async Task<List<ProjectMembersInfoDto>> GetProjectMembers(long Id)
        {
            var membersInfo = await dataContext.ProjectRole
             .Where(pr => pr.project.Id == Id)
             .Include(pr => pr.RoleType)
             .Include(pr => pr.user)
             .Select(pr => new ProjectMembersInfoDto
             {
                 FirstName = pr.user.FirstName,
                 LastName = pr.user.LastName,
                 RoleName = pr.RoleType.Name
             })
             .ToListAsync();

            return membersInfo;
        }

    }
}
