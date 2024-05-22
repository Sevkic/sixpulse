namespace project_api.dto.User
{
    public class UserInfoDto
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Username { get; set; }
        public string Email { get; set; }
        public int numberOfActiveProject { get; set; }
        public int currentTaskAssigned { get; set; }
        public int currentWorkload { get; set; }
        public string? GlobalRole { get; set; }
        public string? picture { get; set; }
    }
}
