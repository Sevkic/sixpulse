using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Services
{
    public class FileService
    {

        private readonly IAttachmentService _attachmentService;

        public FileService(IAttachmentService attachmentService)
        {
            _attachmentService = attachmentService;
        }

        public void SaveFile(IFormFile file, String path, long entityId, EntityAttachmentType entityType)
        {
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
