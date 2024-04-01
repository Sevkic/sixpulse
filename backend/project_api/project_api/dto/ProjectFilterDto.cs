using project_api.Models;

namespace project_api.dto
{
    public class ProjectFilterDto
    {
        public long? UserId { get; set; }
        public string? Title { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public long? ProjectStatusId { get; set; }
        public long? OwnerId { get; set; }
    }
}
