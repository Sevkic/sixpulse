using project_api.Models;

namespace project_api.dto
{
    public class TaskMembersInfoDto
    {
        public long UserId { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Username { get; set; }
        public string? ProfilePhotoPath { get; set; }
    }
}
