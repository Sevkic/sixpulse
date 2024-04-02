using project_api.Models;
using System.ComponentModel.DataAnnotations;

namespace project_api.dto
{
    public class ProjectFilterDto
    {
        [Required(ErrorMessage = "UserId je obavezan.")]
        public long UserId { get; set; }
        public string? Title { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public long? ProjectStatusId { get; set; }
        public long? OwnerId { get; set; }
    }
}
