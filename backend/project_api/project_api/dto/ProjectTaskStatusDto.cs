namespace project_api.Models.DTOs
{
    public class ProjectTaskStatusDto
    {
        public long ProjectId { get; set; }
        public long? TaskStatusId { get; set; }
        public string? TaskStatusName { get; set; }
    }
}
