namespace project_api.dto
{
    public class UserDetailsDTO
    {
        public string FirstName {  get; set; }
        public string LastName {  get; set; }
        public string Username {  get; set; }
        public string Email { get; set; }
        // ovo nam treba za account update?
        //private string password;
        //public List<ProjectDTO> userProjects {  get; set; }
    }
}
