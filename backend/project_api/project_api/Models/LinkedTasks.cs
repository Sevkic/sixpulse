namespace project_api.Models
{
    public class LinkedTasks
    {
        public long FirstTaskId { get; set; }
        public long SecondTaskId { get; set; }


        public Task FirstTask { get; set; }
        public Task SecondTask { get; set; }

        public bool deleted { get; set; } = false;
    }
}
