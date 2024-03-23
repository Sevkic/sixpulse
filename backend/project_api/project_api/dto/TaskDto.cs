using System.Runtime.CompilerServices;

namespace project_api.Models.DTOs
{
    public class TaskDto
    {
        public long TaskId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public int Priority { get; set; }
        public string Name { get; set; }
        public string Project { get; set; }
        public string Status { get; set; }

    }
}
