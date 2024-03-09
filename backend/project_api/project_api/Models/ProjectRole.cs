namespace project_api.Models
{
    public class ProjectRole
    {
        public long id { get; set; }
        public ProjectRoleType RoleType { get; set; }
        public Project project { get; set; }
    }
}
