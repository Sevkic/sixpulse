using System.ComponentModel.DataAnnotations;

namespace project_api.dto
{
    public class EmailDto
    {
        [Required(ErrorMessage = "To address is required.")]
        [EmailAddress(ErrorMessage = "Invalid email address.")]
        public string To { get; set; } = string.Empty;

        [Required(ErrorMessage = "Subject is required.")]
        public string Subject { get; set; } = string.Empty;

        [Required(ErrorMessage = "Body is required.")]
        public string Body { get; set; } = string.Empty;
    }
}
