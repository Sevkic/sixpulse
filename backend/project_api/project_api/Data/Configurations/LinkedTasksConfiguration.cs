using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using project_api.Models;
using System.Reflection.Emit;

namespace project_api.Data.Configurations
{
    public class LinkedTasksConfiguration : IEntityTypeConfiguration<LinkedTasks>
    {
        public void Configure(EntityTypeBuilder<LinkedTasks> builder)
        {
            builder
               .HasKey(la => new { la.FirstTaskId, la.SecondTaskId });

            builder
                .HasOne(la => la.FirstTask)
                .WithMany(l => l.LinkedTasks)
                .HasForeignKey(la => la.FirstTaskId);

            builder
                .HasOne(la => la.SecondTask)
                .WithMany()
                .HasForeignKey(la => la.SecondTaskId);
        }
    }
}
