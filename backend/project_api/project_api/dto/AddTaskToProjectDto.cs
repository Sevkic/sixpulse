using project_api.Models;

namespace project_api.dto
{
    public class AddTaskToProjectDto
    {
        public DateTime? StartTime { get; set; }
        public DateTime? EndTime { get; set; }
        public PriorityEnum? Priority { get; set; }
        public int? Points { get; set; }
        public string Title { get; set; }
        public long? ProjectId { get; set; }
        public long? TaskId { get; set; } /// dodato
        public long? StatusId { get; set; }
        public string? Description { get; set; }
        public long? ResponsibleId { get; set; }
        public List<long>? Assignees { get; set; }
        public List<string>? ToDos { get; set; }
        public List<string>? Urls { get; set; }
        public List<long>? BlockedBy { get; set; }
        public List<long>? Blocking { get; set; }
        public List<long>? Linked {  get; set; }
    }
}
