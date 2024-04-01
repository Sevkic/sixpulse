namespace project_api.dto
{
    public class TaskFilterDto
    {
        public string? Title { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public long? TaskStatusId { get; set; }
        public long? OwnerId { get; set; }
    }

}
