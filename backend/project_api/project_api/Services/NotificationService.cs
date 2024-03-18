using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Services
{
    public class NotificationService : INotificationService
    {
        private readonly INotificationRepository notificationRepository;

        public NotificationService(INotificationRepository notificationRepository)
        {
            this.notificationRepository = notificationRepository;
        }

        public async Task<Notification> CreateAsync(Notification notification, long SenderId, long ReceiverId)
        {
            return await notificationRepository.CreateAsync(notification, SenderId, ReceiverId);
        }

        public async Task<Notification?> DeleteNotificationAsync(long Id)
        {
            return await notificationRepository.DeleteNotificationAsync(Id);
        }

        public async Task<List<Notification>> GetAllNotificationsForUserAsync(long UserId)
        {
            return await notificationRepository.GetAllNotificationsForUserAsync(UserId);
        }

        public async Task<Notification?> GetByIdAsync(long Id)
        {
            return await notificationRepository.GetByIdAsync(Id);
        }

        public async Task<Notification>? UpdateAsync(long Id, Notification notification)
        {
            return await notificationRepository.UpdateAsync(Id, notification);
        }
    }
}
