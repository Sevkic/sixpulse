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

        public Task<List<Notification>> GetAllNotificationsForUserAsync(long UserId)
        {
            throw new NotImplementedException();
        }

        public Task<Notification> GetByIdAsync(long Id)
        {
            throw new NotImplementedException();
        }
    }
}
