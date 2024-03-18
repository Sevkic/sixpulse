using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class NotificationRepository : INotificationRepository
    {
        private readonly DataContext dataContext;

        public NotificationRepository(DataContext dataContext)
        {
            this.dataContext = dataContext;
        }

        public async Task<Notification> CreateAsync(Notification notification,long SenderId,long ReceiverId)
        {
            notification.StartTime = DateTime.Now;
            notification.Status = false;
            notification.Sender = await dataContext.User.FirstOrDefaultAsync(u => u.UserId == SenderId);
            notification.Receiver = await dataContext.User.FirstOrDefaultAsync(u => u.UserId == ReceiverId);

            await dataContext.Notifications.AddAsync(notification);
            await dataContext.SaveChangesAsync();
            return notification;

        }

        public async Task<List<Notification>> GetAllNotificationsForUserAsync(long UserId)
        {
            var existingUser = await dataContext.User.FirstOrDefaultAsync(u => u.UserId == UserId);

            if(existingUser == null)
            {
                return null;
            }

            var notification = await dataContext.Notifications
                .Where(n => n.Receiver.UserId == UserId)
                .Include(n => n.Sender)
                .Include(n => n.Receiver)
                .ToListAsync();

            return notification;
        }

        public Task<Notification> GetByIdAsync(long Id)
        {
            throw new NotImplementedException();
        }
    }
}
