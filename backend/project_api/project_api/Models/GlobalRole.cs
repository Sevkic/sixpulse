namespace project_api.Models
{
    public class GlobalRole
    {
        public int Id { get; set; }
        public string Name { get; set; } 
        public ICollection<User> Users { get; set; }
    }
}
