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

            if (!_dataContext.ActivityStatus.Any())
            {

                var statuses = new List<ActivityStatus>
                {
                    new ActivityStatus
                    {
                        Id = 1,
                        Name = "TO DO"
                    },
                    new ActivityStatus
                    {
                        Id = 2,
                        Name = "IN PROGRESS"
                    },
                    new ActivityStatus
                    {
                        Id = 3,
                        Name = "REVIEW"
                    },
                    new ActivityStatus
                    {
                        Id = 4,
                        Name = "DONE"
                    },
                };

                _dataContext.ActivityStatus.AddRange(statuses);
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


            if (!_dataContext.Activity.Any())
            {
                var activities = new List<Activity>
                {
                    new Activity
                    {
                        ActivityId = 1,
                        Name = "Task 1",
                        StartTime = DateTime.Now,
                        EndTime = DateTime.Now.AddHours(8),
                        Priority = 1,
                        Description = "Task 1 description",
                        Points = 5,
                        Status = _dataContext.ActivityStatus.FirstOrDefault(ac => ac.Id == 1),
                        Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                    },
                    new Activity
                    {
                        ActivityId = 2,
                        Name = "Task 2",
                        StartTime = DateTime.Now,
                        Description = "Task 2 description",
                        EndTime = DateTime.Now.AddHours(8),
                        Priority = 2,
                        Points = 5,
                        Status = _dataContext.ActivityStatus.FirstOrDefault(ac => ac.Id == 1),
                        Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                    },
                    new Activity
                    {
                        ActivityId = 3,
                        Name = "Task 3",
                        StartTime = DateTime.Now,
                        Description = "Task 3 description",
                        EndTime = DateTime.Now.AddHours(8),
                        Priority = 3,
                        Points = 5,
                        Status = _dataContext.ActivityStatus.FirstOrDefault(ac => ac.Id == 2),
                        Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                    },
                     new Activity
                    {
                        ActivityId = 4,
                        Name = "Task 4",
                        Description = "Task 4 description",
                        StartTime = DateTime.Now,
                        EndTime = DateTime.Now.AddHours(8),
                        Priority = 1,
                        Points = 5,
                        Status = _dataContext.ActivityStatus.FirstOrDefault(ac => ac.Id == 1),
                        Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1)
                    },

                };
                _dataContext.Activity.AddRange(activities);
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

            if (!_dataContext.UserActivities.Any())
            {

                var userActivities = new List<UserActivity>
                {
                    new UserActivity
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Activity = _dataContext.Activity.FirstOrDefault(pr => pr.ActivityId == 1),
                    },
                    new UserActivity
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Activity = _dataContext.Activity.FirstOrDefault(pr => pr.ActivityId == 2),
                    },
                    new UserActivity
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 4),
                        Activity = _dataContext.Activity.FirstOrDefault(pr => pr.ActivityId == 3),
                    },
                    new UserActivity
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 4),
                        Activity = _dataContext.Activity.FirstOrDefault(pr => pr.ActivityId == 4),
                    }
                };

                _dataContext.UserActivities.AddRange(userActivities);
                _dataContext.SaveChanges();
            }

            if(_dataContext.UsersActivity.Any())
            {
                var userActivities = new List<Models.userEntity.UserActivity>
                {
                    new Models.userEntity.UserActivity
                    {
                        Id = 1,
                        Text = "Activity 1",
                        CreatedDate = DateTime.Now,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 1)
                    }
                };

                _dataContext.UsersActivity.AddRange(userActivities);
                _dataContext.SaveChanges();
            }
        }
    }
}
