namespace project_api.Models
{
    public class UserTask
    {
        public long UserId { get; set; }
        public long TaskId { get; set; }


        public User User { get; set; }
        public Task Task { get; set; }

        public bool deleted { get; set; } = false;
    }
}
