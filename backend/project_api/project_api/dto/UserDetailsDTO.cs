

using project_api.Models;

namespace project_api.dto
{
    public class UserDetailsDTO
    {
        public string FirstName {  get; set; }
        public string LastName {  get; set; }
        public string Username {  get; set; }
        public string Email { get; set; }
        public string? GlobalRole { get; set; }
        public Attachment? attachment { get; set; }
    }
}
