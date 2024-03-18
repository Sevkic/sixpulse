using project_api.Models;
using System.ComponentModel.DataAnnotations;

namespace project_api.dto
{
    public class AddNotificationRequestDto
    {
        [Required]
        public string Title { get; set; }
        [Required]
        public string Content { get; set; }
        [Required]
        public long SenderId { get; set; }
        [Required]
        public long ReceiverId { get; set; }
    }
}
