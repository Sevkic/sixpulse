namespace project_api.Models.userEntity
{
    public class UserActivity
    {
        public long Id { get; set; }
        public string Text { get; set; }
        public DateTime CreatedDate { get; set; }
        public User User { get; set; }
        public long projectId { get; set; }
        public long taskId { get; set; }
        
        public ActivityType Type { get; set; }

    }
}
