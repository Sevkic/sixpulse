using Microsoft.EntityFrameworkCore;
using project_api.Data.Configurations;
using project_api.Models;
using project_api.Models.userEntity;

namespace project_api.Data
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }


        public DbSet<Project> Project { get; set; }
        public DbSet<ProjectRole> ProjectRole { get; set; }
        public DbSet<Models.Task> Tasks { get; set; }
        public DbSet<ProjectRoleType> ProjectRoleType { get; set; }
        public DbSet<ProjectStatus> ProjectStatus { get; set; }
        public DbSet<Comment> Comment { get; set; }
        public DbSet<GlobalRole> GlobalRole { get; set; }
        public DbSet<User> User { get; set; }
        public DbSet<Models.UserTask> UserTasks { get; set; }
        public DbSet<LinkedTasks> LinkedTasks { get; set; }
        public DbSet<Link> Links { get; set; }
        public DbSet<BlockedTasks> BlockedTasks { get; set; }
        public DbSet<Models.TaskStatus> TaskStatus { get; set; }
        public DbSet<Notification> Notifications { get; set; }
        public DbSet<Models.userEntity.UserActivity> UsersActivity { get; set; }
        public DbSet<Attachment> Attachments { get; set; }
        public DbSet<Todos> Todos { get; set; }
        public DbSet<Models.ProjectTaskStatus> ProjectTaskStatus { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new UserTasksConfiguration());
            modelBuilder.ApplyConfiguration(new LinkedTasksConfiguration());
            modelBuilder.ApplyConfiguration(new BlockedTasksConfiguration());
            modelBuilder.ApplyConfiguration(new LinkConfiguration());
        }
    }
}
