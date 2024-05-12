using project_api.Models;

namespace project_api.dto
{
    public class GanntTaskDto
    {
        public string id { get; set; }
        public string title { get; set; }
        public long start { get; set; }
        public long end { get; set; }
        public string group_id { get; set; }
        public GanttLink[] links { get; set; }
        public float? progress { get; set; }
    }

}
