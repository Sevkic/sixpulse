using System.Runtime.CompilerServices;

namespace project_api.Models.DTOs
{
    public class TaskDto
    {
        public long TaskId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public PriorityEnum Priority { get; set; }
        public int Points { get; set; }
        public string Name { get; set; }
        public long ProjectId { get; set; }
        public long StatusId { get; set; }
        public string Description { get; set; }
        public long ResponsibleId { get; set; }

    }
}
