using Microsoft.EntityFrameworkCore;
using project_api.Models;

namespace project_api.Data
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

     //   protected override void OnModelCreating(ModelBuilder modelBuilder)
     //   {
     //       //modelBuilder.Entity<LinkedActivities>().HasKey(la => new { la.FirstActivityId, pc.sec });
     //       modelBuilder.Entity<BlockedActivities>().HasKey(ba => new { ba.FromActivityId, ba.ActivityId });
     //       modelBuilder.Entity<BlockedActivities>()
     //    .WithMany(ba => p.Pokemon)
     //    .WithMany(pc => pc.PokemonCategories)
     //    .HasForeignKey(p => p.PokemonId);

     //       /*
     //        *      modelBuilder.Entity<PokemonCategory>()
     //    .HasOne(p => p.Pokemon)
     //    .WithMany(pc => pc.PokemonCategories)
     //    .HasForeignKey(p => p.PokemonId);
     //modelBuilder.Entity<PokemonCategory>()
     //    .HasOne(p => p.Category)
     //    .WithMany(pc => pc.PokemonCategories)
     //    .HasForeignKey(c => c.CategoryId);
     //        */
     //   }

        public DbSet<Project> projects { get; set; }
        public DbSet<ProjectRole> roles { get; set; }
        public DbSet<Activity> activities { get; set; }
        public DbSet<Comment> comments { get; set; }
        public DbSet<GlobalRole> globalRoles { get; set; }
        //public DbSet<LinkedActivities> linkedActivites { get; set; }
        public DbSet<User> users { get; set; }
        //public DbSet<UserActivity> userActivities { get; set; }
        //public DbSet<BlockedActivities> blockedActivities { get; set; }
    }
}
