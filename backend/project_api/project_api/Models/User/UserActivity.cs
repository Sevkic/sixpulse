namespace project_api.Models.User
{
    public class UserActivity
    {
        public long Id { get; set; }
        public string Text { get; set; }
        public DateTime CreatedDate { get; set; }

        public User user { get; set; }
    }
}
