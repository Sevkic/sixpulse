using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using project_api.Models;

namespace project_api.Data.Configurations
{
    public class LinkConfiguration : IEntityTypeConfiguration<Link>
    {
        public void Configure(EntityTypeBuilder<Link> builder)
        {
            builder
                .HasKey(l => new { l.FirstTaskId, l.SecondTaskId});
            builder
                .HasOne(ba => ba.FirstTask)
                .WithMany(b => b.Links)
                .HasForeignKey(ba => ba.FirstTaskId);

            builder
                .HasOne(ba => ba.SecondTask)
                .WithMany()
                .HasForeignKey(ba => ba.SecondTaskId);
        }
    }
}
