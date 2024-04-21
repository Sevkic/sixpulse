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
            if (!_dataContext.GlobalRole.Any())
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
                        Name = "BASIC USER"
                    },
                };

                _dataContext.GlobalRole.AddRange(roles);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.ProjectStatus.Any())
            {

                var projectStatuses = new List<ProjectStatus>
                {
                    new ProjectStatus
                    {
                        Id = 1,
                        Name = "ACTIVE"
                    },
                    new ProjectStatus
                    {
                        Id = 2,
                        Name = "ON HOLD"
                    },
                    new ProjectStatus
                    {
                        Id = 3,
                        Name = "CLOSED"
                    },
                };

                _dataContext.ProjectStatus.AddRange(projectStatuses);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.TaskStatus.Any())
            {

                var statuses = new List<Models.TaskStatus>
                {
                    new Models.TaskStatus
                    {
                        Id = 1,
                        Name = "TO DO",
                        Color = "#30abdb"
                    },
                    new Models.TaskStatus
                    {
                        Id = 2,
                        Name = "IN PROGRESS",
                        Color = "#ebf21f"
                    },
                    new Models.TaskStatus
                    {
                        Id = 3,
                        Name = "REVIEW",
                        Color = "#f59b33"
                    },
                    new Models.TaskStatus
                    {
                        Id = 4,
                        Name = "DONE",
                        Color = "#26d42f"
                    },
                };

                _dataContext.TaskStatus.AddRange(statuses);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.ProjectRoleType.Any())
            {

                var projectRolesTypes = new List<ProjectRoleType>
                {
                    new ProjectRoleType
                    {
                        Id = 1,
                        Name = "OWNER"
                    },
                    new ProjectRoleType
                    {
                        Id = 2,
                        Name = "TEAM LEADER"
                    },
                    new ProjectRoleType
                    {
                        Id = 3,
                        Name = "BASIC USER"
                    },
                };

                _dataContext.ProjectRoleType.AddRange(projectRolesTypes);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.User.Any())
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
                        ProfilePhotoPath = "",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "ADMIN"),
                    },
                    new User
                    {
                        UserId = 2,
                        FirstName = "Jane",
                        LastName = "Smith",
                        Username = "janesmith",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password2"),
                        Email = "jane@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "PROJECT MANAGER")
                    },
                    new User
                    {
                        UserId = 3,
                        FirstName = "Mike",
                        LastName = "Johnson",
                        Username = "mikejohnson",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password3"),
                        Email = "mike@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 4,
                        FirstName = "Derick",
                        LastName = "Rose",
                        Username = "derickrose",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password4"),
                        Email = "derick@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                };

                _dataContext.User.AddRange(users);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.Project.Any())
            {
                var projects = new List<Project>
                {
                    new Project
                    {
                        Id = 1,
                        name = "Project 1",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "Project 1 description",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1)
                    },
                    new Project
                    {
                        Id = 2,
                        name = "Project 2",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "Project 2 description",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                        parent = new Project
                        {
                            Id = 3,
                            name = "Project 3",
                            Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                            startline = DateTime.Now.AddDays(30),
                            description = "Project 3 description",
                            deadline = DateTime.Now.AddDays(30)
                        },
                    },
                };
                _dataContext.Project.AddRange(projects);
                _dataContext.SaveChanges();
            }


            if (!_dataContext.Tasks.Any())
            {
                var tasks = new List<Models.Task>
            {
                new Models.Task
                {
                    Name = "Task 1",
                    StartTime = DateTime.Now,
                    EndTime = DateTime.Now.AddHours(8),
                    Priority = PriorityEnum.High,
                    Description = "Task 1 description",
                    Points = 5,
                    Status = _dataContext.TaskStatus.FirstOrDefault(ac => ac.Id == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                },
                new Models.Task
                {
                    Name = "Task 2",
                    StartTime = DateTime.Now,
                    Description = "Task 2 description",
                    EndTime = DateTime.Now.AddHours(8),
                    Priority = PriorityEnum.Urgent,
                    Points = 5,
                    Status = _dataContext.TaskStatus.FirstOrDefault(ac => ac.Id == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                },
                new Models.Task
                {
                    Name = "Task 3",
                    StartTime = DateTime.Now,
                    Description = "Task 3 description",
                    EndTime = DateTime.Now.AddHours(8),
                    Priority = PriorityEnum.High,
                    Points = 5,
                    Status = _dataContext.TaskStatus.FirstOrDefault(ac => ac.Id == 2),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                },
                new Models.Task
                {
                    Name = "Task 4",
                    Description = "Task 4 description",
                    StartTime = DateTime.Now,
                    EndTime = DateTime.Now.AddHours(8),
                    Priority = PriorityEnum.Low,
                    Points = 5,
                    Status = _dataContext.TaskStatus.FirstOrDefault(ac => ac.Id == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                },
                new Models.Task
                {
                    Name = "Task 5",
                    Description = "Task 5 description",
                    StartTime = DateTime.Now,
                    EndTime = DateTime.Now.AddHours(46),
                    Priority = PriorityEnum.Low,
                    Points = 3,
                    Status = _dataContext.TaskStatus.FirstOrDefault(ac => ac.Id == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                },
            };
                _dataContext.Tasks.AddRange(tasks);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.ProjectRole.Any())
            {

                var project_roles = new List<ProjectRole>
                {
                    new ProjectRole
                    {
                        Id = 1,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 2),
                        RoleType = _dataContext.ProjectRoleType.FirstOrDefault(pr => pr.Id == 2),
                        project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1),
                    },
                     new ProjectRole
                    {
                        Id = 2,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        RoleType = _dataContext.ProjectRoleType.FirstOrDefault(pr => pr.Id == 3),
                        project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1),
                    },
                      new ProjectRole
                    {
                        Id = 3,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 4),
                        RoleType = _dataContext.ProjectRoleType.FirstOrDefault(pr => pr.Id == 3),
                        project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1),
                    }
                };

                _dataContext.ProjectRole.AddRange(project_roles);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.UserTasks.Any())
            {

                var userTasks = new List<UserTask>
                {
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 1),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 2),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 4),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 3),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 4),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 4),
                    }
                };

                _dataContext.UserTasks.AddRange(userTasks);
                _dataContext.SaveChanges();
            }

            if(!_dataContext.LinkedTasks.Any())
            {
                var linkedTasks = new List<LinkedTasks>
                { 
                    new LinkedTasks
                    {
                        FirstTask = _dataContext.Tasks.FirstOrDefault(t1 => t1.TaskId == 1),
                        SecondTask = _dataContext.Tasks.FirstOrDefault(t2 => t2.TaskId == 2),
                    },
                    new LinkedTasks
                    {
                        FirstTask = _dataContext.Tasks.FirstOrDefault(t1 => t1.TaskId == 2),
                        SecondTask = _dataContext.Tasks.FirstOrDefault(t2 => t2.TaskId == 1),
                    },
                    new LinkedTasks
                    {
                        FirstTask = _dataContext.Tasks.FirstOrDefault(t1 => t1.TaskId == 3),
                        SecondTask = _dataContext.Tasks.FirstOrDefault(t2 => t2.TaskId == 1),
                    },
                    new LinkedTasks
                    {
                        FirstTask = _dataContext.Tasks.FirstOrDefault(t1 => t1.TaskId == 1),
                        SecondTask = _dataContext.Tasks.FirstOrDefault(t2 => t2.TaskId == 3)
                    }
                };

                _dataContext.LinkedTasks.AddRange(linkedTasks);
                _dataContext.SaveChanges();
            }

            if(_dataContext.UsersActivity.Any())
            {
                var userActivities = new List<Models.userEntity.UserActivity>
                {
                    new Models.userEntity.UserActivity
                    {
                        Id = 1,
                        Text = "Task 1",
                        CreatedDate = DateTime.Now,
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 1)
                    }
                };

                _dataContext.UsersActivity.AddRange(userActivities);
                _dataContext.SaveChanges();
            }
        }
    }
}
