using System.Text.Json.Serialization;

namespace project_api.Models
{
    public class TaskStatus
    {
        public long Id { get; set; }
        public string Name { get; set; }

        public string Color { get; set; } = "#FFFFFF";
        public bool isDefault { get; set; } = false;
        public bool deleted { get; set; } = false;
    }
}
