using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using project_api.Models;
using System.Reflection.Emit;

namespace project_api.Data.Configurations
{
    public class UserTasksConfiguration : IEntityTypeConfiguration<UserTask>
    {
        public void Configure(EntityTypeBuilder<UserTask> builder)
        {
            builder
               .HasKey(ua => new { ua.UserId, ua.TaskId });
            builder
                .HasOne(ua => ua.User)
                .WithMany(u => u.UserTasks)
                .HasForeignKey(ua => ua.UserId);

            builder
                .HasOne(ua => ua.Task)
                .WithMany(a => a.UserTasks)
                .HasForeignKey(ua => ua.TaskId);
        }
    }
}
