using project_api.Models;

namespace project_api.dto
{
    public class AddNotificationRequestDto
    {
        public string Title { get; set; }
        public string Content { get; set; }
        public long SenderId { get; set; }
        public long ReceiverId { get; set; }
    }
}
