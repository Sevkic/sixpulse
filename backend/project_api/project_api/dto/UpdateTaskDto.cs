namespace project_api.dto
{
    public class UpdateTaskDto
    {
        public string name { get; set; }
        public string description { get; set; }
        public DateTime deadline { get; set; }
        public DateTime startline { get; set; }
    }
}
