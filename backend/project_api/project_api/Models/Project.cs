namespace project_api.Models
{
    public class Project
    {
        public long id { get; set; }
        public Project? parent { get; set; }
        public string name { get; set; }
        public DateTime deadline { get; set; }

    }
}
