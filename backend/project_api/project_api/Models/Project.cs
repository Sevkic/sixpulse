namespace project_api.Models
{
    public class Project
    {
        public long Id { get; set; }
        public Project? parent { get; set; }
        public ProjectStatus Status { get; set; }
        public string name { get; set; }
        public string? description { get; set; }
        public DateTime? deadline { get; set; }
        public DateTime? startline { get; set; }
        public List<ProjectTaskStatus> ProjectTaskStatuses { get; set; }
        public bool deleted { get; set; } = false;
    }
}
