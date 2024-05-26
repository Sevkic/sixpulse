using project_api.Models;

namespace project_api.dto
{
    public class ProjectDTO
    {
        public long Id { get; set; }
        public string Status { get; set; }
        public long StatusId { get; set; }
        public string name { get; set; }
        public DateTime? deadline { get; set; }
        public string? description { get; set; }
        public DateTime? startline { get; set; }
        public List<UserProfile> Leaders { get; set; }
    }

    public class UserProfile
    {
        public string username { get; set; }
        public long CreatorId { get; set; }
        public string? profilePicture { get; set; }

    }

}
