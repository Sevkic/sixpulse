
namespace project_api.Models
{
    public class Attachment
    {
        public long AttachmentId { get; set; }
        public long EntityId { get; set; }
        public EntityAttachmentType EntityType { get; set; }
        public string Url { get; set; }
        public bool deleted { get; set; } = false;
    }
}
