using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface IAttachmentRepository
    {
        public List<Attachment> GetAttachmentsForTask(long taskId);
        public List<Attachment> GetAttachmentsForProject(long projectId);
        public Attachment GetAttachment(long id);
        public Task<bool> Delete(long id);
        public void SaveAttachment(Attachment attachment);
        public List<Attachment> GetAttachmentsForEntity(long entityId, EntityAttachmentType type);
    }
}
