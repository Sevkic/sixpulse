namespace project_api.Models
{
    public class GlobalRole
    {
        public long Id { get; set; }
        public string Name { get; set; } 

        public override string ToString()
        {
            return Name;
        }
    }
}
