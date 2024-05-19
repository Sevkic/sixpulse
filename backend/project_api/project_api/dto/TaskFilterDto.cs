using project_api.Models;

namespace project_api.dto
{
    public class TaskFilterDto
    {
        public string? Title { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public long? TaskStatusId { get; set; }
        public long? projectId { get; set; }
        public PriorityEnum? TaskPriority { get; set; }
        public List<long>? Assignee {  get; set; }

    }

}
