namespace project_api.Models
{
    public class GanttLink
    {
        public LinkType Type { get; set; }
        public string Link { get; set; }
        public GanttLinkColor Color { get; set; }
    }
    public class GanttLinkColor
    {
        public string Default { get; set; }
        public string Active { get; set; }
    }
}
