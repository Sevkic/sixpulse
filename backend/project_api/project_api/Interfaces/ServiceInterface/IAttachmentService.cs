using project_api.Models;

namespace project_api.Interfaces.ServiceInterface
{
    public interface IAttachmentService
    {
        public List<Attachment> GetAttachmentsForTask(long taskId);

        public List<Attachment> GetAttachmentsForProject(long projectId);
        public List<Attachment> GetAttachmentForComment(int commentId);
        public Task<bool> Delete(long id);

        public Attachment GetAttachment(long attachmentId);
        public void SaveAttachment(Attachment attachment);
        public List<Attachment> GetAttachmentsForEntity(long entityId, EntityAttachmentType type);
    }
}
