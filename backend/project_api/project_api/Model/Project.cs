namespace project_api.Model
{
    public class Project
    {
        private long id {  get; set; }
        private long parentId { get; set; }
        private string name { get; set; }
        private DateTime deadline { get; set; }

    }
}
