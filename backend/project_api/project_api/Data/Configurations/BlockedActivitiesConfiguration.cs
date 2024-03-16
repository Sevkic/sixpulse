using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using project_api.Models;
using System.Reflection.Emit;

namespace project_api.Data.Configurations
{
    public class BlockedActivitiesConfiguration : IEntityTypeConfiguration<BlockedActivities>
    {
        public void Configure(EntityTypeBuilder<BlockedActivities> builder)
        {
            builder
                .HasKey(ba => new { ba.FromActivityId, ba.ToActivityId });
            builder
                .HasOne(ba => ba.FromActivity)
                .WithMany(b => b.BlockedActivities)
                .HasForeignKey(ba => ba.FromActivityId);

            builder
                .HasOne(ba => ba.ToActivity)
                .WithMany()
                .HasForeignKey(ba => ba.ToActivityId);
        }
    }
}
