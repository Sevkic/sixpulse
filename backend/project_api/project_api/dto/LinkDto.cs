using project_api.Models;

namespace project_api.dto
{
    public class LinkDto
    {
        public long TaskId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public string Description { get; set; }
        public string Name { get; set; }

        public LinkType Type { get; set; }
    }
}
