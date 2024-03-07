namespace project_api.dto
{
    public class UserDetailsDTO
    {
        public string firstName {  get; set; }
        public string lastName {  get; set; }
        public string username {  get; set; }
        // ovo nam treba za account update?
        //private string password;
        public List<ProjectDTO> userProjects {  get; set; }
    }
}
