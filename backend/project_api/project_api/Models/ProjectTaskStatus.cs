namespace project_api.Models
{
    public class ProjectTaskStatus
    {
        public long ProjectTaskStatusId { get; set; }

        public long ProjectId { get; set; }

        public string Name { get; set; }
        public string Color { get; set; }
        public Project Project { get; set; }

        public long? TaskStatusId { get; set; }
        public TaskStatus TaskStatus { get; set; }
        public bool deleted { get; set; } = false;
    }
}
