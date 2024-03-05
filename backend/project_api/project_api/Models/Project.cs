namespace project_api.Models
{
    public class Project
    {
        public long id { get; set; }
        public long parentId { get; set; }
        public string name { get; set; }
        public DateTime deadline { get; set; }

    }
}
