namespace project_api.Models
{
    public class GanttTaskFilterDto
    {
        public String title { get; set; }
        public DateTime startTime { get; set; }
        public DateTime endTime { get; set; }
        public int priority { get; set; }
        public int assigneeId { get; set; }
        public int subprojectId { get; set; }
    }
}
