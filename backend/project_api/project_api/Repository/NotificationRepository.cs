using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class NotificationRepository : INotificationRepository
    {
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
