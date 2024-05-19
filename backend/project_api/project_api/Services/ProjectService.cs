using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using project_api.Models.userEntity;
using project_api.Repository;

namespace project_api.Services
{
    public class ProjectService : IProjectService
    {
        private readonly IProjectRepository projectRepository;
        private readonly IGlobalRolesService globalRolesService;
        private readonly IUserActivityService userActivityService;
        private readonly IUserService userService;
        private readonly ITaskRepository taskRepository;

        public ProjectService(IProjectRepository projectRepository, IGlobalRolesService globalRolesService, IUserActivityService userActivityService, IUserService userService, ITaskRepository taskRepository)
        {
            this.projectRepository = projectRepository;
            this.globalRolesService = globalRolesService;
            this.userActivityService = userActivityService;
            this.userService = userService;
            this.taskRepository = taskRepository;
        }

        // PROJECT FUNCTIONS
        public async Task<Project> CreateAsync(AddProjectRequestDto project)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " created project [" + project.name + "]";
            userActivity.CreatedDate = DateTime.Now;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.CreateAsync(project);
        }
        public async Task<Project?> DeleteProjectAsync(long Id)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            string projectTitle = GetByIdAsync(Id).Result.name;
            userActivity.Text = userActivity.User.Username + " deleted project " + projectTitle;
            userActivity.CreatedDate = DateTime.Now;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.DeleteProjectAsync(Id);
        }

        public async Task<List<ProjectDTO>> GetAllProjectForUser(ProjectFilterDto projectFilter)
        {
            return await projectRepository.GetAllProjectForUser(projectFilter);
        }

        public async Task<Project> GetByIdAsync(long Id)
        {
            return await projectRepository.GetByIdAsync(Id);
        }

        public async Task<Project>? UpdateAsync(long Id, Project project)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            userActivity.Text = userActivity.User.Username + " updated project [" + project.name + "]";
            userActivity.CreatedDate = DateTime.Now;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.UpdateAsync(Id, project);
        }

        // PROJECT MEMBERS FUNCTIONS

        public async Task<ProjectRole> AddMemberToProject(long ProjectId, long UserId, long ProjectRoleId)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            string projectTitle = GetByIdAsync(ProjectId).Result.name;
            string username = userService.getById(UserId).Username;
            userActivity.Text = userActivity.User.Username + " added member "+ username + " to project " + projectTitle;
            userActivity.CreatedDate = DateTime.Now;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.AddMemberToProject(ProjectId, UserId, ProjectRoleId);
        }

        public async Task<ProjectRole> DeleteMemberAsync(long projectId, long UserId)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            string projectTitle = GetByIdAsync(projectId).Result.name;
            string username = userService.getById(UserId).Username;
            userActivity.Text = userActivity.User.Username + " removed member " + username + " from project " + projectTitle;
            userActivity.CreatedDate = DateTime.Now;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.DeleteMemberAsync(projectId, UserId);
        }

        public async Task<List<ProjectMembersInfoDto>> GetProjectMembers(long Id)
        {
            return await projectRepository.GetProjectMembers(Id);
        }

        // PROJECT STATUS FUNCTIONS

        public async Task<List<ProjectStatus>> GetProjectStatuses()
        {
            return await projectRepository.GetProjectStatuses();
        }

        public async Task<ProjectStatus?> GetStatusForProjectById(long Id)
        {
            return await projectRepository.GetStatusForProjectById(Id);
        }

        public async Task<Project?> UpdateProjectStatusById(long Id, long statusId)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            string projectTitle = GetByIdAsync(Id).Result.name;
            userActivity.Text = userActivity.User.Username + " updated status of project  " + projectTitle;
            userActivity.CreatedDate = DateTime.Now;
            userActivity.projectId = Id;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.UpdateProjectStatusById(Id, statusId);
        }

        public async Task<List<Project>> GetSubprojectsForProject(long ProjectId)
        {
            return await projectRepository.getSubprojectsForProject(ProjectId);
        }

        public async Task<List<Models.ProjectTaskStatus>> GetTaskStatusesForProjectAsync(long projectId)
        {
            return await projectRepository.GetTaskStatusesForProjectAsync(projectId);
        }

        public async Task<List<Models.ProjectTaskStatus>> getProjectTaskStatuses(long projectId)
        {
            return await projectRepository.getProjectTaskStatuses(projectId);
        }
        public async Task<bool> AddTaskStatusToProjectAsync(ProjectTaskStatusDto projectTaskStatusDto)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            string projectTitle = GetByIdAsync(projectTaskStatusDto.ProjectId).Result.name;
            userActivity.Text = userActivity.User.Username + " added status " + projectTaskStatusDto.TaskStatusName + " to project " + projectTitle;
            userActivity.CreatedDate = DateTime.Now;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.AddTaskStatusToProjectAsync(projectTaskStatusDto);
        }
        public async Task<bool> RemoveTaskStatusFromProjectAsync(long projectId, long taskStatusId)
        {
            UserActivity userActivity = new UserActivity();
            userActivity.User = userService.getUserByUsername(userService.GetUserDetails().Username);
            string projectTitle = GetByIdAsync(projectId).Result.name;
            string taskStatus = taskRepository.GetTaskStatusById(taskStatusId).Name;
            userActivity.Text = userActivity.User.Username + " removed status " + taskStatus + " from project " + projectTitle;
            userActivity.CreatedDate = DateTime.Now;
            userActivityService.SaveUserActivity(userActivity);
            return await projectRepository.RemoveTaskStatusFromProjectAsync(projectId, taskStatusId);
        }

        public async Task<List<GlobalRole>> GetAllGlobalRoles()
        {
            return await globalRolesService.GetAllGlobalRoles();
        }

        public async Task<ProjectTaskStatus> updateProjectTaskStatus(ProjectTaskStatusDto projectTaskStatusDto)
        {
            return await projectRepository.updateProjectTaskStatus(projectTaskStatusDto);
        }

        public async Task<long> GetCurrentUserProjectRole(long projectId)
        {
            long userId = this.userService.GetUserId();

            return await projectRepository.GetUserProjectRole(userId, projectId);
        }
    }
}
