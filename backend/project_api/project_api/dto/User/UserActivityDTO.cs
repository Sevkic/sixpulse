namespace project_api.dto.User
{
    public class UserActivityDTO
    {
        public string Text { get; set; }
        public long Created {  get; set; }
        public string CreatedBy { get; set; }
        public long projecId { get; set; }
        public long taskId { get; set; }
    }
}
