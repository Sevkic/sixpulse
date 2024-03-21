namespace project_api.Models
{
    public class Comment
   {
        public int CommentId { get; set; }
        public string Description { get; set; }
        public DateTime StartTime { get; set; }
        public long UserId { get; set; }
        public long ActivityId { get; set; }
        public User User { get; set; }
        public Activity Activity { get; set; }

    }
}
