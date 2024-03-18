namespace project_api.dto
{
    public class ProjectMembersInfoDto
    {
        public long UserId { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string RoleName { get; set; }
        public string? ProfilePicture { get; set; }
    }
}
