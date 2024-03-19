namespace project_api.Models
{
    public class Activity
    {
        public long ActivityId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public int Priority { get; set; }
        public int Points { get; set; }
        public string Description { get; set; }
        public string Name { get; set; }

        public Project Project { get; set; }
        public ActivityStatus Status { get; set; }
        public ICollection<UserActivity> UserActivities { get; set; }
        public ICollection<Comment> Comments { get; set; }
        public ICollection<LinkedActivities> LinkedActivities { get; set; }
        public ICollection<BlockedActivities> BlockedActivities { get; set; }
        public ICollection<Todos> Todos { get; set; }
    }
}
