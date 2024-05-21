namespace project_api.Models.DTOs
{
    public class ProjectTaskStatusDto
    {
        public long? projectTaskStatusId { get; set; }
        public long ProjectId { get; set; }
        public string? TaskStatusName { get; set; }
        public string? TaskColor { get; set; }
    }
}
