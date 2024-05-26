using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using project_api.Models;
using System.Reflection.Emit;

namespace project_api.Data.Configurations
{
    public class BlockedTasksConfiguration : IEntityTypeConfiguration<BlockedTasks>
    {
        public void Configure(EntityTypeBuilder<BlockedTasks> builder)
        {
            builder
                .HasKey(ba => new { ba.FromTaskId, ba.ToTaskId });
            builder
                .HasOne(ba => ba.FromTask)
                .WithMany(b => b.BlockedTasks)
                .HasForeignKey(ba => ba.FromTaskId);

            builder
                .HasOne(ba => ba.ToTask)
                .WithMany()
                .HasForeignKey(ba => ba.ToTaskId);
        }
    }
}
