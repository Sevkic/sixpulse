namespace project_api.Model
{
    public class ProjectRole
    {
        private long id {  get; set; }
        private ProjectRoleType name { get; set; }
        private long projectId { get; set; }
    }
}
