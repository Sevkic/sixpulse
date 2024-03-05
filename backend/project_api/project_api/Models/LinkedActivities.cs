namespace project_api.Models
{
    public class LinkedActivities
    {
        public int FirstActivityId { get; set; }
        public int SecondActivityId { get; set; }


        public Activity FirstActivity { get; set; }
        public Activity SecondActivity { get; set; }
    }
}
