namespace project_api.Models
{
    public class Notification
    {
        public long NotificationId { get; set; }
        public string Title { get; set; }
        public string Content { get; set; }
        public bool Status { get; set; }
        public DateTime StartTime { get; set; }
        public NotificationType notificationType { get; set; }
        public User Sender { get; set; }
        public User Receiver { get; set; }
        
    }
}
