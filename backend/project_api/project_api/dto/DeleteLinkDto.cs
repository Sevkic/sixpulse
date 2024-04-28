using project_api.Models;

namespace project_api.dto
{
    public class DeleteLinkDto
    {
        public long FirstTaskId { get; set; }
        public long SecondTaskId { get; set; }
        public LinkType Type { get; set; }
    }
}
