using DemoProjectAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace DemoProjectAPI.Data
{
    public class DemoProjectDbContext : DbContext
    {
        public DemoProjectDbContext(DbContextOptions options) : base(options)
        {
        }

        public DbSet<Zaposleni> Zaposleni { get; set; }
    }
}
