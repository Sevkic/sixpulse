using project_api.Models;

namespace project_api.dto
{
    public class GanntTaskDto
    {
        public string id { get; set; }
        public string title { get; set; }
        public long start { get; set; }
        public long end { get; set; }
        public PriorityEnum priority { get; set; }
        public String statusName { get; set; }
        public String statusColor { get; set; }
        public String color { get; set; }
        public string group_id { get; set; }
        public GanttLink[] links { get; set; }
        public float? progress { get; set; }
    }

}
