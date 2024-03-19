using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using project_api.Models;
using System.Reflection.Emit;

namespace project_api.Data.Configurations
{
    public class LinkedActivitiesConfiguration : IEntityTypeConfiguration<LinkedActivities>
    {
        public void Configure(EntityTypeBuilder<LinkedActivities> builder)
        {
            builder
               .HasKey(la => new { la.FirstActivityId, la.SecondActivityId });

            builder
                .HasOne(la => la.FirstActivity)
                .WithMany(l => l.LinkedActivities)
                .HasForeignKey(la => la.FirstActivityId);

            builder
                .HasOne(la => la.SecondActivity)
                .WithMany()
                .HasForeignKey(la => la.SecondActivityId);
        }
    }
}
