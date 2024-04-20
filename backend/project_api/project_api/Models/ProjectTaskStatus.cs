namespace project_api.Models
{
    public class ProjectTaskStatus
    {
        public long ProjectTaskStatusId { get; set; }

        public long ProjectId { get; set; }

        public string Name { get; set; }
        public string Color { get; set; }

        public string state { get; set; } = "active";
    }
}
