namespace project_api.Models
{
    public class ProjectRole
    {
        public long Id { get; set; }
        public ProjectRoleType RoleType { get; set; }
        public Project project { get; set; }
        public User user { get; set; }
        public bool deleted { get; set; } = false;
    }
}
