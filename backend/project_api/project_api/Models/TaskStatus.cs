namespace project_api.Models
{
    public class TaskStatus
    {
        public long Id { get; set; }
        public string Name { get; set; }

        public List<ProjectTaskStatus> ProjectTaskStatuses { get; set; }

    }
}
