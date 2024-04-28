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
            var Sender = await dataContext.User.FirstOrDefaultAsync(u => u.UserId == SenderId); 
            var Receiver = await dataContext.User.FirstOrDefaultAsync(u => u.UserId == ReceiverId);

            if (Sender == null || Receiver == null)
            {
                return null;
            }

            notification.StartTime = DateTime.Now;
            notification.Status = false;
            notification.Sender = Sender;
            notification.Receiver = Receiver;

            await dataContext.Notifications.AddAsync(notification);
            await dataContext.SaveChangesAsync();
            return notification;

        }

        public async Task<Notification?> DeleteNotificationAsync(long Id)
        {
            var existingNotification = await dataContext.Notifications
                                            .Include(n => n.Sender)
                                            .Include(n => n.Receiver)
                                            .FirstOrDefaultAsync(n => n.NotificationId == Id);

            if (existingNotification == null)
            {
                return null;
            }

            existingNotification.deleted = true;
            await dataContext.SaveChangesAsync();

            return existingNotification;
        }

        public async Task<List<Notification>> GetAllNotificationsForUserAsync(long UserId)
        {
            var existingUser = await dataContext.User.FirstOrDefaultAsync(u => u.UserId == UserId);

            if(existingUser == null)
            {
                return null;
            }

            var notification = await dataContext.Notifications
                .Where(n => n.Receiver.UserId == UserId && n.deleted == false)
                .Include(n => n.Sender)
                .Include(n => n.Receiver)
                .ToListAsync();

            return notification;
        }

        public async Task<Notification?> GetByIdAsync(long Id)
        {
            return await dataContext.Notifications
                .Include(n => n.Sender)
                .Include(n => n.Receiver)
                .FirstOrDefaultAsync(p => p.NotificationId == Id);
        }

        public async Task<Notification>? UpdateAsync(long Id, Notification notification)
        {
            var existingNotification = await dataContext.Notifications
                .Include(n => n.Sender)
                .Include(n => n.Receiver)
                .FirstOrDefaultAsync(n => n.NotificationId == Id);

            if (existingNotification == null)
            {
                return null;
            }
            existingNotification.Status = true;
            await dataContext.SaveChangesAsync();

            return existingNotification;
        }
    }
}
