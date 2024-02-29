using Microsoft.EntityFrameworkCore;

namespace DemoProjekat.Models
{
    public class PaymentDetailContext : DbContext
    {
        public PaymentDetailContext(DbContextOptions options) : base(options)
        {
        }

        public DbSet<PaymentCard> PaymentCard { get; set; }
    }
}
