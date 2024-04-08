using project_api.Models;

namespace project_api.dto
{
    public class UpdateProjectDto
    {
        public string name { get; set; }
        public string description { get; set; }
        public DateTime deadline { get; set; }
        public DateTime startline { get; set; }
    }
}
