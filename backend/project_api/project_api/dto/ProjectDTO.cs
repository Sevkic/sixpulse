using project_api.Models;

namespace project_api.dto
{
    public class ProjectDTO
    {
        public string Status { get; set; }
        public string name { get; set; }
        public DateTime deadline { get; set; }
        public DateTime startline { get; set; }
    }
}
