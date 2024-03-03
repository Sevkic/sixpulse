using System.ComponentModel.DataAnnotations;

namespace MiniProject.Models
{
    public class MyTasks
    {
        [Key]
        public int TaskId { get; set; }
        public string name { get; set; }
        public string description { get; set; }
    }
}
