using project_api.Models;

namespace project_api.dto
{
    public class NotificationDto
    {
        public long NotificationId { get; set; }
        public string Title { get; set; }
        public string Content { get; set; }
        public bool Status { get; set; }

        public DateTime StartTime { get; set; }
        public long SenderId { get; set; }
        public string SenderUsername { get; set; }
        public long ReceiverId { get; set; }
    }
}
