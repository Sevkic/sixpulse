
namespace project_api.dto
{
    public class AddMemberToProjectDto
    {
        public long ProjectId { get; set; }
        public long UserId { get; set; }
        public long ProjectRoleId { get; set; }
    }
}
