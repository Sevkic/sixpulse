using AutoMapper;
using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using TaskStatus = project_api.Models.TaskStatus;

namespace project_api.Repository
{
    public class ProjectRepository : IProjectRepository
    {

        private readonly DataContext dataContext;
        private readonly IMapper mapper;
        private readonly IUserService userService;

        public ProjectRepository(DataContext dataContext,IMapper mapper,IUserService userService)
        {
            this.dataContext = dataContext;
            this.mapper = mapper;
            this.userService = userService;
        }

        //PROJECT FUNCTIONS

        public async Task<Project> CreateAsync(AddProjectRequestDto projectDto)
        {
            var existingProject = await dataContext.Project.FirstOrDefaultAsync(p => p.name == projectDto.name);

            if (existingProject != null)
            {
                return null;
            }

            if(projectDto.parentId != 0)
            {
                var subproject = new Project();
                subproject.parent = await dataContext.Project.FirstOrDefaultAsync(p => p.Id == projectDto.parentId);
                subproject.name = projectDto.name;
                subproject.description = "Subproject";
                subproject.Status = await dataContext.ProjectStatus.FirstOrDefaultAsync(s => s.Id == 1);

                await dataContext.Project.AddAsync(subproject);
                await dataContext.SaveChangesAsync();

                return subproject;
            }    

            var project = mapper.Map<Project>(projectDto);

            var statusId = projectDto.statusId;
            if (statusId != 0)
            {
                project.Status = await dataContext.ProjectStatus.FirstOrDefaultAsync(a => a.Id == statusId);
            }
            else
            {
                project.Status = await dataContext.ProjectStatus.FirstOrDefaultAsync(a => a.Id == 1);
            }


            if (projectDto.parentId.HasValue)
            {
                var parentProject = await dataContext.Project.FirstOrDefaultAsync(p => p.Id == projectDto.parentId);
                if (parentProject != null)
                {
                    project.parent = parentProject;
                }
            }

            var user = userService.GetUserDetails();
     

            await dataContext.Project.AddAsync(project);
            await dataContext.SaveChangesAsync();


            if (user != null)
            {
                var projectRole = new ProjectRole();
                projectRole.RoleType = await dataContext.ProjectRoleType.FirstOrDefaultAsync(prt => prt.Id == 2);
                projectRole.user = await dataContext.User.FirstOrDefaultAsync(u => u.Username == user.Username);
                projectRole.deleted = false;
                projectRole.project = await dataContext.Project.FirstOrDefaultAsync(p => p.name == projectDto.name);
                await dataContext.ProjectRole.AddAsync(projectRole);
                await dataContext.SaveChangesAsync();
            }

            var currProject =
            await dataContext.Project.FirstOrDefaultAsync(p =>
            p.name.ToUpper() == projectDto.name.ToUpper() && (p.parent.Id == projectDto.parentId || p.parent.Id == null || p.parent.Id == 0));

            if (currProject != null)
            {
                await AddDefaultTaskStatuses(currProject.Id);
            }


            return project;
        }

        public async System.Threading.Tasks.Task AddDefaultTaskStatuses(long projectId)
        {
            var defaultTaskStatuses = await dataContext.TaskStatus.Where(t => t.isDefault).ToArrayAsync();

            foreach (var taskStatus in defaultTaskStatuses)
            {
                var newProjectTaskStatus = new ProjectTaskStatus
                {
                    TaskStatus = taskStatus,
                    ProjectId = projectId,
                    Name = taskStatus.Name,
                    Color = taskStatus.Color,
                    deleted = false
                };

                await dataContext.ProjectTaskStatus.AddAsync(newProjectTaskStatus);
            }

            await dataContext.SaveChangesAsync();
        }





        public async Task<List<ProjectDTO>?> GetAllProjectForUser(ProjectFilterDto projectFilter)
        {
            if (!await dataContext.User.AnyAsync(u => u.UserId == projectFilter.UserId))
            {
                return null;
            }

            var ownerRoleId = await dataContext.ProjectRoleType
               .Where(rt => rt.Id == 1)
               .Select(rt => rt.Id)
               .FirstOrDefaultAsync();

            var managerRoleId = await dataContext.ProjectRoleType
              .Where(rt => rt.Id == 2)
              .Select(rt => rt.Id)
              .FirstOrDefaultAsync();

            var projectIds = await dataContext.ProjectRole
            .Where(pr => pr.user.UserId == projectFilter.UserId)
            .Select(pr => pr.project.Id)
            .ToListAsync();

            foreach(var id in projectIds)
            {
                Console.WriteLine(id);
            }

            var projectsQuery = dataContext.ProjectRole
            .Where(p => projectIds.Contains(p.project.Id) &&  p.project.deleted == false)
            .Include(p => p.project.Status)
            .Include(p => p.user)
            .Include(p => p.RoleType)
            .AsQueryable();

            if (!string.IsNullOrWhiteSpace(projectFilter.Title))
            {
                projectsQuery = projectsQuery.Where(p => p.project.name.Contains(projectFilter.Title));
            }

            if (projectFilter.ProjectStatusId.HasValue && projectFilter.ProjectStatusId != 0)
            {
                projectsQuery = projectsQuery.Where(p => p.project.Status.Id == projectFilter.ProjectStatusId.Value);
            }

            if (projectFilter.OwnerId.HasValue && projectFilter.OwnerId != 0)
            {
                projectsQuery = projectsQuery.Where(p => (p.RoleType.Id == ownerRoleId || p.RoleType.Id == managerRoleId) && p.user.UserId == projectFilter.OwnerId.Value);
            }

            if (projectFilter.StartDate.HasValue)
            {
                projectsQuery = projectsQuery.Where(p => p.project.startline >= projectFilter.StartDate.Value);
            }

            if (projectFilter.EndDate.HasValue)
            {
                projectsQuery = projectsQuery.Where(p => p.project.deadline <= projectFilter.EndDate.Value);
            }


            var projects = await projectsQuery.ToListAsync();

            var groupedProjects = projects
                .GroupBy(p => p.project.Id)
                .Select(group => new ProjectDTO
                {
                    Id = group.Key,
                    Status = group.First().project.Status.Name,
                    StatusId = group.First().project.Status.Id,
                    name = group.First().project.name,
                    deadline = group.First().project.deadline,
                    description = group.First().project.description,
                    startline = group.First().project.startline,
                    Leaders = group.Where(p => p.RoleType.Id == 2)
                        .Select(p => new UserProfile
                        {
                            username = p.user.Username,
                            CreatorId = p.user.UserId,
                            profilePicture = p.user.ProfilePhotoPath
                        })
                        .ToList()
                })
                .ToList();

            return groupedProjects;
        }
        public async Task<Project?> GetByIdAsync(long Id)
        {
            return await dataContext.Project
                .Include(p => p.Status)
                .FirstOrDefaultAsync(p => p.Id == Id);
        }

        public async Task<Project?> DeleteProjectAsync(long Id)
        {
            var existingProject = await dataContext.Project.Include(p => p.Status).FirstOrDefaultAsync(p => p.Id == Id);

            if(existingProject == null)
            {
                return null;
            }

            existingProject.deleted = true;
            await dataContext.SaveChangesAsync();

            return existingProject;
        }

        public async Task<Project>? UpdateAsync(long Id, Project project)
        {
            var existingProject = await dataContext.Project
                .Include(p => p.Status)
                .FirstOrDefaultAsync(p => p.Id == Id);
            if (existingProject == null)
            {
                return null;
            }
            existingProject.name = project.name;
            existingProject.startline = project.startline;
            existingProject.deadline = project.deadline;
            existingProject.description = project.description;
            await dataContext.SaveChangesAsync();

            return existingProject;
        }

        // PROJECT MEMBERS FUNCTION
        public async Task<List<ProjectMembersInfoDto>> GetProjectMembers(long Id)
        {
            var projectIds = await dataContext.Project
                .Where(p => p.Id == Id || (p.parent != null && p.parent.Id == Id) && p.deleted == false) //&& p.deleted == false
                .Select(p => p.Id)
                .ToListAsync();

            var membersInfo = await dataContext.ProjectRole
                .Where(pr => projectIds.Contains(pr.project.Id))
                .Include(pr => pr.RoleType)
                .Include(pr => pr.user)
                .Select(pr => new ProjectMembersInfoDto
                {
                    UserId = pr.user.UserId,
                    FirstName = pr.user.FirstName,
                    LastName = pr.user.LastName,
                    RoleName = pr.RoleType.Name
                })
                .ToListAsync();

            return membersInfo;
        }
        public async Task<ProjectRole> DeleteMemberAsync(long projectId, long UserId)
        {
            var existingRole = await dataContext.ProjectRole
                .Include(pr => pr.user)
                .Include(pr => pr.RoleType)
                .FirstOrDefaultAsync(pr => pr.project.Id == projectId && pr.user.UserId == UserId);
        
            if(existingRole == null)
            {
                return null;
            }

            existingRole.deleted = true;
            await dataContext.SaveChangesAsync();

            return existingRole;
        }

        public async Task<ProjectRole> AddMemberToProject(long ProjectId, long UserId, long ProjectRoleId)
        {
            var Project = await dataContext.Project.FirstOrDefaultAsync(p => p.Id == ProjectId);
            var User = await dataContext.User.FirstOrDefaultAsync(p => p.UserId == UserId);
            var RoleType = await dataContext.ProjectRoleType.FirstOrDefaultAsync(p => p.Id == ProjectRoleId);

            if (Project == null || User == null || RoleType == null)
            {
                return null;
            }

            var alreadyExist = await dataContext.ProjectRole.FirstOrDefaultAsync(pr => pr.user == User && pr.project == Project);

            if (alreadyExist != null)
            {
                return null;
            }

            var ProjectRole = new ProjectRole { project = Project, user = User, RoleType = RoleType };

            await dataContext.ProjectRole.AddAsync(ProjectRole);
            await dataContext.SaveChangesAsync();

            return ProjectRole;
        }

        //PROJEC STATUS FUNCTIONS
        public async Task<List<ProjectStatus>> GetProjectStatuses()
        {
            var statuses = await dataContext.ProjectStatus.ToListAsync();

            return statuses;
        }

        public async Task<ProjectStatus?> GetStatusForProjectById(long Id)
        {
            var status = await dataContext.Project
                .Where(p => p.Id == Id)
                .Select(p => p.Status)
                .FirstOrDefaultAsync();

            if (status == null)
            {
                return null;
            }

            return status;
        }

        public async Task<Project?> UpdateProjectStatusById(long Id, long statusId)
        {
            var project = await dataContext.Project.FirstOrDefaultAsync(p => p.Id == Id);
            var status = await dataContext.ProjectStatus.FirstOrDefaultAsync(ps => ps.Id == statusId);

            if (project == null || status == null)
            {
                return null;
            }

            await Console.Out.WriteLineAsync(status.Name);

            project.Status = status;
            await dataContext.SaveChangesAsync();

            return project;

        }

        public async Task<List<Project>> getSubprojectsForProject(long ProjectId)
        {
            var subprojects = await dataContext.Project.Where(p => p.parent.Id == ProjectId).Include(p => p.Status).ToListAsync();

            if(subprojects == null)
            {
                return null;
            }

            return subprojects;
        }

        public async Task<List<Models.ProjectTaskStatus>> GetTaskStatusesForProjectAsync(long projectId)
        {
            var projectTaskStatuses = await dataContext.ProjectTaskStatus
                .Where(pts => pts.ProjectId == projectId && pts.deleted == false)
                .ToListAsync();

            return projectTaskStatuses;
        }

        public async Task<List<Models.ProjectTaskStatus>> getProjectTaskStatuses(long projectId)
        {
            var project = await dataContext.Project
                .Where(pr => pr.Id == projectId)
                .Include(pr => pr.parent)
                .FirstOrDefaultAsync();
            
            if (project == null) return null;
            if (project.parent != null)
            {
                var projectTaskStatuses = await dataContext.ProjectTaskStatus
                    .Where(pts =>pts.ProjectId == project.parent.Id &&  pts.deleted == false)
                    .ToListAsync();
                
                return projectTaskStatuses;

            }
            else
            {
                var projectTaskStatuses = await dataContext.ProjectTaskStatus
                    .Where(pts =>pts.ProjectId == projectId  && pts.deleted == false)
                    .ToListAsync();
                return projectTaskStatuses;

            }
           

        }


        public async Task<bool> AddTaskStatusToProjectAsync(ProjectTaskStatusDto projectTaskStatusDto)
        {
            if (projectTaskStatusDto == null) return false;

            var projectTaskStatus = await dataContext.ProjectTaskStatus
                .FirstOrDefaultAsync(t => t.Name.ToUpper() == projectTaskStatusDto.TaskStatusName.ToUpper() && t.ProjectId == projectTaskStatusDto.ProjectId);

            if (projectTaskStatus != null) return false;

            var existingTaskStatus = await dataContext.TaskStatus
                .FirstOrDefaultAsync(t => t.Name.ToUpper() == projectTaskStatusDto.TaskStatusName.ToUpper());

            if (existingTaskStatus == null)
            {
                existingTaskStatus = new TaskStatus
                {
                    Name = projectTaskStatusDto.TaskStatusName,
                    deleted = false,
                    isDefault = false,
                    Color = projectTaskStatusDto.TaskColor
                };
                await dataContext.TaskStatus.AddAsync(existingTaskStatus);
                await dataContext.SaveChangesAsync();
            }

            var newProjectTaskStatus = new ProjectTaskStatus
            {
                TaskStatus = existingTaskStatus,
                ProjectId = projectTaskStatusDto.ProjectId,
                Name = projectTaskStatusDto.TaskStatusName,
                Color = projectTaskStatusDto.TaskColor,
                deleted = false
            };

            await dataContext.ProjectTaskStatus.AddAsync(newProjectTaskStatus);
            await dataContext.SaveChangesAsync();

            return true;
        }
        
        



        public async Task<bool> RemoveTaskStatusFromProjectAsync(long projectId, long taskStatusId)
        {
            var projectTaskStatus = await dataContext.ProjectTaskStatus
                .FirstOrDefaultAsync(pts => pts.ProjectId == projectId && pts.ProjectTaskStatusId == taskStatusId);

            if (projectTaskStatus == null)
                return false;

            projectTaskStatus.deleted = true;
            await dataContext.SaveChangesAsync();
            return true;
        }

        public async Task<ProjectTaskStatus> updateProjectTaskStatus(ProjectTaskStatusDto projectTaskStatusDto)
        {
            var projectTaskStatus = await dataContext.ProjectTaskStatus.FirstOrDefaultAsync(t =>
                t.ProjectTaskStatusId == projectTaskStatusDto.projectTaskStatusId);

            if (projectTaskStatus == null)
            {
                throw new Exception("ProjectTaskStatus not found");
            }

            var existingTaskStatus = await dataContext.TaskStatus
                .FirstOrDefaultAsync(t => t.Name.ToUpper() == projectTaskStatusDto.TaskStatusName.ToUpper());

            if (existingTaskStatus == null)
            {
                existingTaskStatus = new TaskStatus
                {
                    Name = projectTaskStatusDto.TaskStatusName,
                    deleted = false,
                    isDefault = false,
                    Color = projectTaskStatusDto.TaskColor
                };
                await dataContext.TaskStatus.AddAsync(existingTaskStatus);
                await dataContext.SaveChangesAsync();
            }

            var updatedProjectTaskStatus = await dataContext.ProjectTaskStatus.FirstOrDefaultAsync(pts => pts.ProjectTaskStatusId == projectTaskStatusDto.projectTaskStatusId);

            updatedProjectTaskStatus.TaskStatus = existingTaskStatus;
            updatedProjectTaskStatus.Name = projectTaskStatusDto.TaskStatusName;
            updatedProjectTaskStatus.Color = projectTaskStatusDto.TaskColor;


            dataContext.ProjectTaskStatus.Update(updatedProjectTaskStatus);
            await dataContext.SaveChangesAsync();


            return projectTaskStatus;
        }

        public async Task<long> GetUserProjectRole(long userId, long projectId)
        {
            Console.WriteLine("USER PROJECT ROLE CHECK: user: " + userId + ", project: " + projectId);

            var member = await dataContext.ProjectRole
             .Where(pr => pr.project.Id == projectId && pr.project.deleted == false && pr.deleted == false && pr.user.UserId == userId)
             .Include(pr => pr.RoleType)
             .Include(pr => pr.user)
             .ToListAsync();

            if (member.Count == 1 && member[0].RoleType != null)
                return member[0].RoleType.Id;

            return 0;
        }
    }
}
