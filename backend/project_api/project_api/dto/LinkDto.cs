using project_api.Models;

namespace project_api.dto
{
    public class LinkDto
    {
        public Models.Task Task { get; set; }

        public LinkType Type { get; set; }

    }
}
