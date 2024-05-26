namespace project_api.dto
{
    public class ReturnSingleProjectDto
    {
        public long Id { get; set; }
        public string Status { get; set; }
        public string name { get; set; }
        public DateTime? deadline { get; set; }
        public string? description { get; set; }
        public DateTime? startline { get; set; }
    }
}
