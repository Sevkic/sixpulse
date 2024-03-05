namespace project_api.Models
{
    public class BlockedActivities
    {
        public int FromActivityId { get; set; }
        public int ActivityId { get; set; }


        public Activity FromActivity { get; set; }
        public Activity BlockedActivity { get; set; }
    }
}
