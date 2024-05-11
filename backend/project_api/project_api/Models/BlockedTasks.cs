namespace project_api.Models
{
    public class BlockedTasks
    {
        public long FromTaskId { get; set; }
        public long ToTaskId { get; set; }


        public Task FromTask { get; set; }
        public Task ToTask { get; set; }

        public bool deleted { get; set; } = false;
    }
}
