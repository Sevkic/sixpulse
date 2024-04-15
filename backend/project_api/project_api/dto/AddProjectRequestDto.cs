using project_api.Models;
using System.ComponentModel.DataAnnotations;

namespace project_api.dto
{
    public class AddProjectRequestDto
    {
        [Required]
        [MinLength(3, ErrorMessage = "Project Name has to be a minimum of 3 characters")]
        public string name { get; set; }
        [Required]
        [MinLength(3, ErrorMessage = "Project Description has to be a minimum of 3 characters")]
        public string description { get; set; }
        [Required]
        public DateTime deadline { get; set; }
        [Required]
        public DateTime startline { get; set; }
        public long? parentId { get; set; }
        public long? statusId { get; set; }
    }
}
