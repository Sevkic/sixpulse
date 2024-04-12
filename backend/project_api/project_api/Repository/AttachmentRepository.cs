using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class AttachmentRepository : IAttachmentRepository
    {

        private readonly DataContext _context;

        public AttachmentRepository(DataContext context)
        {
            _context = context;
        }

        public List<Attachment> GetAttachmentsForProject(long projectId)
        {
            return _context.Attachments.Where(a => a.EntityType == EntityAttachmentType.Project && a.EntityId == projectId).ToList();
        }

        public List<Attachment> GetAttachmentsForTask(long taskId)
        {
            return _context.Attachments.Where(a => a.EntityType == EntityAttachmentType.Task && a.EntityId == taskId).ToList();
        }

        public Attachment? GetAttachment(long id)
        {
            return _context.Attachments.FirstOrDefault(a => a.AttachmentId == id);
        }

        public void SaveAttachment(Attachment attachment)
        {
            _context.Attachments.Add(attachment);
            _context.SaveChanges();
        }

        public List<Attachment> GetAttachmentsForEntity(long entityId, EntityAttachmentType type)
        {
            return _context.Attachments.Where(at => at.EntityId == entityId && at.EntityType == type).ToList();
        }

        public async Task<bool> Delete(long id)
        {
            var attachment = await _context.Attachments.FirstOrDefaultAsync(a => a.AttachmentId.Equals(id));

            if(attachment == null)
            {
                return false;
            }

            _context.Attachments.Remove(attachment);
            await _context.SaveChangesAsync();
            return true;

        }
    }
}
