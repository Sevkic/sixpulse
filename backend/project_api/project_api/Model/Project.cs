namespace project_api.Model
{
    public class Project
    {
        public long id {  get; set; }
        public long parentId { get; set; }
        public string name { get; set; }
        public DateTime deadline { get; set; }

    }
}
