namespace project_api.Models
{
    public class BlockedActivities
    {
        public long FromActivityId { get; set; }
        public long ToActivityId { get; set; }


        public Activity FromActivity { get; set; }
        public Activity ToActivity { get; set; }
    }
}
