namespace project_api.Models
{
    public class UserActivity
    {
        public long UserId { get; set; }
        public long ActivityId { get; set; }


        public User User { get; set; }
        public Activity Activity { get; set; }
    }
}
