namespace project_api.Models
{
    public class Comment
   {
        public int CommentId { get; set; }
        public string Description { get; set; }
        public DateTime StartTime { get; set; }
        public long UserId { get; set; }
        public long TaskId { get; set; }
        public bool Deleted { get; set; } = false;

    }
}
