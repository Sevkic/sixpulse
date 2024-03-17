using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface INotificationRepository
    {
        Task<List<Notification>> GetAllNotificationsForUserAsync(long UserId);
        public Task<Notification> GetByIdAsync(long Id);
    }
}
