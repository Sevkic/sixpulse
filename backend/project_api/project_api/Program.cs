
using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces;
using project_api.Repository;
using project_api.Services;

namespace project_api
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            builder.Services.AddScoped<IUserService, UserService>();
            builder.Services.AddScoped<IUserRepository, UserRepository>();
            builder.Services.AddScoped<IGlobalRoleRepository, GlobalRoleRepository>();

            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            object value = builder.Services.AddSwaggerGen();

            builder.Services.AddScoped<IProjectRepository, ProjectRepository>();

            builder.Services.AddDbContext<DataContext>(options =>
            {
                string connString = builder.Configuration.GetConnectionString("projectDB");
                options.UseMySql(connString, ServerVersion.AutoDetect(connString));
            });

            var app = builder.Build();

            //enable CORS
            app.UseCors(c => c.AllowAnyHeader().AllowAnyOrigin().AllowAnyMethod());

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseHttpsRedirection();

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
