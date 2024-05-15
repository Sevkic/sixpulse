namespace project_api.dto.User
{
    public class UserActivityDTO
    {
        public string Text { get; set; }
        public DateTime Created {  get; set; }
        public string CreatedBy { get; set; }
        public long projectId { get; set; }
        public long taskId { get; set; }
        public long userId { get; set; }
        public string profilePictureUrl { get; set; }
        public ActivityType ActivityType { get; set; }
    }
}
