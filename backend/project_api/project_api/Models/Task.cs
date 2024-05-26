namespace project_api.Models
{
    public class Task
    {
        public long TaskId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public PriorityEnum Priority { get; set; }
        public int Points { get; set; }
        public string Description { get; set; }
        public string Name { get; set; }
        public long? ResponsibleUserId { get; set; }
        public Project Project { get; set; }
        public ProjectTaskStatus Status { get; set; }
        public ICollection<UserTask> UserTasks { get; set; }
        public ICollection<Comment> Comments { get; set; }
        public ICollection<LinkedTasks> LinkedTasks { get; set; }
        public ICollection<BlockedTasks> BlockedTasks { get; set; }
        public ICollection<Link> Links { get; set; }
        public ICollection<Todos> Todos { get; set; }
        public bool deleted { get; set; } = false;
    }
}
