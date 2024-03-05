using Microsoft.EntityFrameworkCore;
using project_api.Model;

namespace project_api.db
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

        public DbSet<Project> projects { get; set; }

        //public DbSet<ProjectRole> roles { get; set; }
    }
}
