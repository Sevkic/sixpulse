namespace project_api.dto
{
    public class GanttTaskFilterDto
    {
        public string? title { get; set; }
        public DateTime? startTime { get; set; }
        public DateTime? endTime { get; set; }
        public long? priority { get; set; }
        public long? assigneeId { get; set; }
        public long? subprojectId { get; set; }
        public long? statusId { get; set; }
    }
}
