using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface INotificationRepository
    {
        Task<List<Notification>> GetAllNotificationsForUserAsync(long UserId);
        Task<Notification?> GetByIdAsync(long Id);
        Task<Notification> CreateAsync(Notification notification,long SenderId, long ReceiverId);
        Task<Notification?> DeleteNotificationAsync(long Id);
        Task<Notification>? UpdateAsync(long Id, Notification notification);


    }
}
