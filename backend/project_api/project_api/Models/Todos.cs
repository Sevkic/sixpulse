namespace project_api.Models
{
    public class Todos
    {
        public long Id { get; set; }
        public string Description { get; set; }
        public bool Checked { get; set; }
        public bool deleted { get; set; } = false;
    }
}
