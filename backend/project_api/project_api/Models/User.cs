namespace project_api.Models
{
    public class User
    {
        public long UserId { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Username { get; set; }
        public string Password { get; set; }
        public string Email { get; set; }
        public string? ProfilePhotoPath { get; set; }
        public long GlobalRoleId { get; set; }
        public GlobalRole GlobalRole { get; set; }
        public ICollection<Comment> Comments { get; set; }
        public ICollection<UserTask> UserTasks { get; set; }
        public ICollection<ProjectRole> ProjectRoles { get; set; }
        public bool deleted { get; set; } = false;
    }
}
