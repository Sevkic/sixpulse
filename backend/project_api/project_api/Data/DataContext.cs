using Microsoft.EntityFrameworkCore;
using project_api.Models;

namespace project_api.Data
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }


        public DbSet<Project> projects { get; set; }
        public DbSet<ProjectRole> roles { get; set; }
        public DbSet<Activity> activities { get; set; }
        public DbSet<ProjectRoleType> ProjectRoleTypes { get; set; }
        public DbSet<Comment> comments { get; set; }
        public DbSet<GlobalRole> globalRoles { get; set; }
        public DbSet<User> users { get; set; }
        public DbSet<UserActivity> userActivities { get; set; }
        public DbSet<LinkedActivities> linkedActivites { get; set; }
        public DbSet<BlockedActivities> blockedActivities { get; set; }
        public DbSet<AcitivityStatus> acitivityStatuses { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<UserActivity>()
                .HasKey(ua => new { ua.UserId, ua.ActivityId });
            modelBuilder.Entity<UserActivity>()
                .HasOne(ua => ua.User)
                .WithMany(u => u.UserActivities)
                .HasForeignKey(ua => ua.UserId);

            modelBuilder.Entity<UserActivity>()
                .HasOne(ua => ua.Activity)
                .WithMany(a => a.UserActivities)
                .HasForeignKey(ua => ua.ActivityId);

            modelBuilder.Entity<LinkedActivities>()
                .HasKey(la => new { la.FirstActivityId, la.SecondActivityId });

            modelBuilder.Entity<LinkedActivities>()
                .HasOne(la => la.FirstActivity)
                .WithMany(l => l.LinkedActivities)
                .HasForeignKey(la => la.FirstActivityId);

            modelBuilder.Entity<LinkedActivities>()
                .HasOne(la => la.SecondActivity)
                .WithMany()
                .HasForeignKey(la => la.SecondActivityId);

            modelBuilder.Entity<BlockedActivities>()
                .HasKey(ba => new { ba.FromActivityId, ba.ToActivityId });
            modelBuilder.Entity<BlockedActivities>()
                .HasOne(ba => ba.FromActivity)
                .WithMany(b => b.BlockedActivities)
                .HasForeignKey(ba => ba.FromActivityId);

            modelBuilder.Entity<BlockedActivities>()
                .HasOne(ba => ba.ToActivity)
                .WithMany()
                .HasForeignKey(ba => ba.ToActivityId);


        }
    }
}
