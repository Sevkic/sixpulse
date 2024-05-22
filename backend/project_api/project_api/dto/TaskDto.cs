using Microsoft.EntityFrameworkCore.Storage.ValueConversion.Internal;
using System.Runtime.CompilerServices;
using System.Text.Json.Serialization;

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
        public string StatusName { get; set; }
        public string StatusColor { get; set; }
        public string ProjectTitle { get; set; }
        public int DueTime { get; set; }
        public float process { get; set; }

        public long? ParentProjectId { get; set; }
        public string? parentProjectName { get; set; }
        public List<User>? Assignees { get; set; } //
    }
}
