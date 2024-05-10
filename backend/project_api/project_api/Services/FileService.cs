using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.userEntity;

namespace project_api.Services
{
    public class FileService
    {

        private readonly IAttachmentService _attachmentService;
        private readonly IUserService _userService;
        private readonly IUserActivityService _userActivityService;
        private readonly ITaskService _taskService;
        private readonly IProjectService _projectService;

        public FileService(IAttachmentService attachmentService, IUserService userService, IUserActivityService userActivityService, ITaskService taskService, IProjectService projectService)
        {
            _attachmentService = attachmentService;
            _userService = userService; 
            _userActivityService = userActivityService;
            _taskService = taskService;
            _projectService = projectService;
        }

        public void SaveFile(IFormFile file, String path, long entityId, EntityAttachmentType entityType)
        {
            /*
            UserActivity userActivity = new UserActivity();
            userActivity.User = _userService.getUserByUsername(_userService.GetUserDetails().Username);
            */
            string entityTitle = "";
            if (entityType == EntityAttachmentType.Task)
            {
                entityTitle = _taskService.GetByIdAsync(entityId).Result.Name;
            }else if (entityType == EntityAttachmentType.Project)
            {
                entityTitle = _projectService.GetByIdAsync(entityId).Result.name;
            }
            /*
            userActivity.Text = userActivity.User.Username + " added attachment for "+entityType+" " + entityTitle;
            userActivity.CreatedDate = DateTime.Now;
            _userActivityService.SaveUserActivity(userActivity);
            */
            var folder = Path.Combine(Directory.GetCurrentDirectory(), path);
            if (!Directory.Exists(folder))
            {
                Directory.CreateDirectory(folder);
            }
            var filePath = Path.Combine(folder,file.FileName);
            var stream = new FileStream(filePath, FileMode.Create);
            file.CopyTo(stream);
            stream.Close();

            Attachment attachment = new Attachment();
            attachment.Url = filePath;
            attachment.EntityId = entityId;
            attachment.EntityType = entityType;

            _attachmentService.SaveAttachment(attachment);
        }

    }
}
