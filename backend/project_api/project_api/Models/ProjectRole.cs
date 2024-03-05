namespace project_api.Models
{
    public class ProjectRole
    {
        public long id { get; set; }
        public ProjectRoleType name { get; set; }
        public long projectId { get; set; }
    }
}
