using project_api.Models;
using System;


namespace project_api.Data
{
    public class Seed
    {
        private readonly DataContext _dataContext;

        public Seed(DataContext dataContext)
        {
            this._dataContext = dataContext;
        }

        public void SeedDataContext()
        {
            if (!_dataContext.globalRoles.Any())
            {

                var roles = new List<GlobalRole>
                {
                    new GlobalRole
                    {
                        Id = 1,
                        Name = "ADMIN"
                    },
                    new GlobalRole
                    {
                        Id = 2,
                        Name = "PROJECT MANAGER"
                    },
                    new GlobalRole
                    {
                        Id = 3,
                        Name = "DEVELOPER"
                    },
                };

                _dataContext.globalRoles.AddRange(roles);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.ProjectRoleTypes.Any())
            {

                var projectRolesTypes = new List<ProjectRoleType>
                {
                    new ProjectRoleType
                    {
                        Id = 1,
                        Name = "TEAM LEADER"
                    },
                    new ProjectRoleType
                    {
                        Id = 2,
                        Name = "DEVELOPER"
                    },
                    new ProjectRoleType
                    {
                        Id = 3,
                        Name = "BASIC"
                    },
                };

                _dataContext.ProjectRoleTypes.AddRange(projectRolesTypes);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.users.Any())
            {
                var users = new List<User>
                {
                    new User
                    {
                        UserId = 1,
                        FirstName = "John",
                        LastName = "Doe",
                        Username = "johndoe",
                        Password = BCrypt.Net.BCrypt.HashPassword("password1"),
                        Email = "john@gmail.com",
                        GlobalRole = _dataContext.globalRoles.FirstOrDefault(gr => gr.Name == "ADMIN"),

                    },
                    new User
                    {
                        UserId = 2,
                        FirstName = "Jane",
                        LastName = "Smith",
                        Username = "janesmith",
                        Password = BCrypt.Net.BCrypt.HashPassword("password2"),
                        Email = "jane@gmail.com",
                        GlobalRole = _dataContext.globalRoles.FirstOrDefault(gr => gr.Name == "PROJECT MANAGER")
                    },
                    new User
                    {
                        UserId = 3,
                        FirstName = "Mike",
                        LastName = "Johnson",
                        Username = "mikejohnson",
                        Password = BCrypt.Net.BCrypt.HashPassword("password3"),
                        Email = "mike@gmail.com",
                        GlobalRole = _dataContext.globalRoles.FirstOrDefault(gr => gr.Name == "DEVELOPER")
                    },
                     new User
                    {
                        UserId = 4,
                        FirstName = "Derick",
                        LastName = "Rose",
                        Username = "derickrose",
                        Password = BCrypt.Net.BCrypt.HashPassword("password4"),
                        Email = "derick@gmail.com",
                        GlobalRole = _dataContext.globalRoles.FirstOrDefault(gr => gr.Name == "DEVELOPER")
                    },
                };

                _dataContext.users.AddRange(users);
                _dataContext.SaveChanges();
            }
            if (!_dataContext.projects.Any())
            {
                var projects = new List<Project>
                {
                    new Project
                    {
                        id = 1,
                        name = "Project 1",
                        deadline = DateTime.Now.AddDays(30)
                    },
                    new Project
                    {
                        id = 2,
                        name = "Project 2",
                        deadline = DateTime.Now.AddDays(30)
                    },
                    new Project
                    {
                        id = 3,
                        name = "Project 3",
                        deadline = DateTime.Now.AddDays(30),
                        parent = _dataContext.projects.FirstOrDefault(p => p.id == 2)
                    },
                };
                _dataContext.projects.AddRange(projects);
                _dataContext.SaveChanges();
            }
        }
    }
}
