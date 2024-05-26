using project_api.Models;
using System.ComponentModel.DataAnnotations;

namespace project_api.dto
{
    public class AddProjectRequestDto
    {
        [Required]
        [MinLength(3, ErrorMessage = "Project Name has to be a minimum of 3 characters")]
        public string name { get; set; }
        public string? description { get; set; }
        public DateTime? deadline { get; set; }
        public DateTime? startline { get; set; }
        public long? parentId { get; set; }
        public long? statusId { get; set; }
    }
}
