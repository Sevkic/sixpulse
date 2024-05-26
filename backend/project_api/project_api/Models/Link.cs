namespace project_api.Models
{
    public class Link
    {
        public long FirstTaskId { get; set; }
        public long SecondTaskId { get; set; }
        public LinkType Type { get; set; }
        public Task FirstTask { get; set; }
        public Task SecondTask { get; set; }
    }
}
