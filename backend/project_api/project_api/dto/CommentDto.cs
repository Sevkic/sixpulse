using project_api.Models;

namespace project_api.dto
{
    public class CommentDto
    {
        public long TaskId { get; set; }
        public string Description { get; set; }
    }
}
