using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Services
{
    public class AttachmentService : IAttachmentService
    {
        private readonly IAttachmentRepository repository;

        public AttachmentService(IAttachmentRepository repository)
        {
            this.repository = repository;
        }

        public List<Attachment> GetAttachmentsForTask(long taskId)
        {
            return repository.GetAttachmentsForTask(taskId);
        }

        public List<Attachment> GetAttachmentsForProject(long projectId)
        {
            return repository.GetAttachmentsForProject(projectId);
        }

        public List<Attachment> GetAttachmentForComment(int commentId) 
        {
            return repository.GetAttachmentForComment(commentId);
        }

        public Attachment GetAttachment(long attachmentId)
        {
            return repository.GetAttachment(attachmentId);
        }

        public void SaveAttachment(Attachment attachment)
        {
            repository.SaveAttachment(attachment);
        }

        public List<Attachment> GetAttachmentsForEntity(long entityId, EntityAttachmentType type)
        {
            return repository.GetAttachmentsForEntity(entityId, type);
        }

        public async Task<bool> Delete(long id)
        {
            return await repository.Delete(id);
        }
    }
}
