using System.Runtime.CompilerServices;

namespace project_api.Models.DTOs
{
    public class ActivityDto
    {
        public long ActivityId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public int Priority { get; set; }
        public string Name { get; set; }
        public string Project { get; set; }
        public string Status { get; set; }

    }
}
