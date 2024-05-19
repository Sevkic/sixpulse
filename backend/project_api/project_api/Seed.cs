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
                        Color = "#30abdb",
                        isDefault = true
                    },
                    new Models.TaskStatus
                    {
                        Id = 2,
                        Name = "IN PROGRESS",
                        Color = "#ebf21f",
                        isDefault = true
                    },
                    new Models.TaskStatus
                    {
                        Id = 3,
                        Name = "REVIEW",
                        Color = "#f59b33",
                        isDefault = true
                    },
                    new Models.TaskStatus
                    {
                        Id = 4,
                        Name = "DONE",
                        Color = "#26d42f",
                        isDefault = true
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
                        Username = "john.doe",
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
                        Username = "jane.smith",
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
                        Username = "mike.johnson",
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
                        Username = "derick.rose",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password4"),
                        Email = "derick@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 5,
                        FirstName = "Sarah",
                        LastName = "Taylor",
                        Username = "sarah.teylor",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password5"),
                        Email = "sarah@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 6,
                        FirstName = "David",
                        LastName = "Jones",
                        Username = "david.jones",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password6"),
                        Email = "david@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 7,
                        FirstName = "Jennifer",
                        LastName = "Martinez",
                        Username = "jennifer.martinez",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password7"),
                        Email = "jennifer@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 8,
                        FirstName = "Christopher",
                        LastName = "Davis",
                        Username = "christopher.davis",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password8"),
                        Email = "christopher@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 9,
                        FirstName = "Jessica",
                        LastName = "Rodriguez",
                        Username = "jessica.rodriguez",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password9"),
                        Email = "jessica@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "PROJECT MANAGER")
                    },
                     new User
                    {
                        UserId = 10,
                        FirstName = "Matthew",
                        LastName = "Wilson",
                        Username = "matthew.wilson",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password10"),
                        Email = "matthew@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 11,
                        FirstName = "Amanda",
                        LastName = "Garcia",
                        Username = "amanda.garcia",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password11"),
                        Email = "amanda@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 12,
                        FirstName = "Olivia",
                        LastName = "White",
                        Username = "olivia.white",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password12"),
                        Email = "olivia@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 13,
                        FirstName = "Isabella",
                        LastName = "Moore",
                        Username = "isabella.moore",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password13"),
                        Email = "isabella@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "PROJECT MANAGER")
                    },
                     new User
                    {
                        UserId = 14,
                        FirstName = "Andrew",
                        LastName = "Adams",
                        Username = "andrew.adams",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password14"),
                        Email = "andrew@gmail.com",
                        GlobalRole = _dataContext.GlobalRole.FirstOrDefault(gr => gr.Name == "BASIC USER")
                    },
                     new User
                    {
                        UserId = 15,
                        FirstName = "Joshua",
                        LastName = "Wright",
                        Username = "joshua.wright",
                        ProfilePhotoPath = "",
                        Password = BCrypt.Net.BCrypt.HashPassword("password15"),
                        Email = "joshua@gmail.com",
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
                        name = "Developing a Mobile Task Management Application",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(200),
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


                projects = new List<Project>
                {
                    new Project
                    {
                        Id = 4,
                        name = "Requirement Gathering",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                        parent = _dataContext.Project.FirstOrDefault(p => p.Id == 1)
                    },
                    new Project
                    {
                        Id = 5,
                        name = "Design Phase",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                        parent = _dataContext.Project.FirstOrDefault(p => p.Id == 1)
                    },
                    new Project
                    {
                        Id = 6,
                        name = "Development",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                        parent = _dataContext.Project.FirstOrDefault(p => p.Id == 1)
                    },
                    new Project
                    {
                        Id = 7,
                        name = "Testing",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                        parent = _dataContext.Project.FirstOrDefault(p => p.Id == 1)
                    },
                    new Project
                    {
                        Id = 8,
                        name = "Deployment",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                        parent = _dataContext.Project.FirstOrDefault(p => p.Id == 1)
                    },
                    new Project
                    {
                        Id = 9,
                        name = "Maintenance and Support",
                        deadline = DateTime.Now.AddDays(30),
                        startline = DateTime.Now.AddDays(30),
                        description = "",
                        Status = _dataContext.ProjectStatus.FirstOrDefault(ps => ps.Id == 1),
                        parent = _dataContext.Project.FirstOrDefault(p => p.Id == 1)
                    },
                };
                _dataContext.Project.AddRange(projects);
                _dataContext.SaveChanges();

            }

            
            
            if (!_dataContext.ProjectTaskStatus.Any() && _dataContext.TaskStatus.Any())
            {

                var statuses = new List<Models.ProjectTaskStatus>
                {
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 1,
                        ProjectId = 1,
                        Name = "TO DO",
                        Color = "#30abdb",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 1),
                        
                    },
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 2,
                        ProjectId = 1,
                        Name = "IN PROGRESS",
                        Color = "#ebf21f",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 2),
                    },
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 3,
                        ProjectId = 1,
                        Name = "REVIEW",
                        Color = "#f59b33",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 3),
                    },
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 4,
                        ProjectId = 1,
                        Name = "DONE",
                        Color = "#26d42f",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 4),
                    },
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 5,
                        ProjectId = 3,
                        Name = "TO DO",
                        Color = "#30abdb",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 1),
                        
                    },
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 6,
                        ProjectId = 3,
                        Name = "IN PROGRESS",
                        Color = "#ebf21f",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 2),
                    },
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 7,
                        ProjectId = 3,
                        Name = "REVIEW",
                        Color = "#f59b33",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 3),
                    },
                    new Models.ProjectTaskStatus
                    {
                        ProjectTaskStatusId = 8,
                        ProjectId = 3,
                        Name = "DONE",
                        Color = "#26d42f",
                        TaskStatus = _dataContext.TaskStatus.FirstOrDefault(p => p.Id == 4),
                    },
                  
                };

                _dataContext.ProjectTaskStatus.AddRange(statuses);
                _dataContext.SaveChanges();
            }

            if (!_dataContext.Tasks.Any())
            {
                var tasks = new List<Models.Task>
            {
                new Models.Task
                {
                    Name = "Conduct user surveys and interviews",
                    StartTime = DateTime.Now.AddDays(-100),
                    EndTime = DateTime.Now.AddHours(8),
                    Priority = PriorityEnum.High,
                    Description = "Conduct user surveys and interviews to understand user needs and preferences.",
                    Points = 5,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 5),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 2)
                },
                new Models.Task
                {
                    Name = "Define features and functionalities",
                    StartTime = DateTime.Now,
                    Description = "Define features and functionalities based on gathered requirements.",
                    EndTime = DateTime.Now.AddHours(180),
                    Priority = PriorityEnum.Low,
                    Points = 2,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 5),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 2)
                },
                new Models.Task
                {
                    Name = "Create user stories and use cases",
                    StartTime = DateTime.Now.AddHours(200),
                    Description = "Create user stories and use cases to outline different scenarios.",
                    EndTime = DateTime.Now.AddHours(300),
                    Priority = PriorityEnum.High,
                    Points = 5,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 5),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 2)
                },
                new Models.Task
                {
                    Name = "Sketch wireframes and create mockups",
                    Description = "Sketch wireframes and create mockups for the mobile application.",
                    StartTime = DateTime.Now.AddDays(-10),
                    EndTime = DateTime.Now.AddHours(30),
                    Priority = PriorityEnum.Low,
                    Points = 1,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 5),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 3)
                },
                new Models.Task
                {
                    Name = "Design the user interface (UI) and user experience (UX)",
                    Description = "Design the user interface (UI) and user experience (UX) considering ease of use and visual appeal.",
                    StartTime = DateTime.Now.AddDays(-100),
                    EndTime = DateTime.Now.AddHours(-30),
                    Priority = PriorityEnum.Low,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 5),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 3)
                },
                new Models.Task
                {
                    Name = "Develop a prototype",
                    Description = "Develop a prototype for initial user testing and feedback.",
                    StartTime = DateTime.Now.AddDays(100),
                    EndTime = DateTime.Now.AddHours(130),
                    Priority = PriorityEnum.Low,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 5),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 3)
                },
                new Models.Task
                {
                    Name = "Set up the development environment and tools",
                    Description = "Set up the development environment and tools.",
                    StartTime = DateTime.Now.AddDays(50),
                    EndTime = DateTime.Now.AddDays(130),
                    Priority = PriorityEnum.High,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 4)
                },
                new Models.Task
                {
                    Name = "Implement the frontend",
                    Description = "Implement the frontend of the mobile application using appropriate technologies (e.g., React Native, Flutter).",
                    StartTime = DateTime.Now.AddDays(60),
                    EndTime = DateTime.Now.AddDays(230),
                    Priority = PriorityEnum.High,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 4)
                },
                new Models.Task
                {
                    Name = "Develop the backend server and database",
                    Description = "Develop the backend server and database to store user data and tasks.",
                    StartTime = DateTime.Now.AddDays(60),
                    EndTime = DateTime.Now.AddDays(230),
                    Priority = PriorityEnum.High,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 4)
                },
                new Models.Task
                {
                    Name = "Integrate features",
                    Description = "Integrate features such as task creation, assignment, notifications, and task status tracking.",
                    StartTime = DateTime.Now.AddDays(60),
                    EndTime = DateTime.Now.AddDays(230),
                    Priority = PriorityEnum.Medium,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 4)
                },
                new Models.Task
                {
                    Name = "Implement user authentication and authorization",
                    Description = "Implement user authentication and authorization mechanisms to ensure data security.",
                    StartTime = DateTime.Now.AddDays(80),
                    EndTime = DateTime.Now.AddDays(330),
                    Priority = PriorityEnum.Medium,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 4)
                },
                new Models.Task
                {
                    Name = "Conduct unit tests",
                    Description = "Conduct unit tests to ensure individual components work correctly.",
                    StartTime = DateTime.Now.AddDays(70),
                    EndTime = DateTime.Now.AddDays(80),
                    Priority = PriorityEnum.Medium,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 5)
                },
                new Models.Task
                {
                    Name = "Perform integration testing",
                    Description = "Perform integration testing to check interactions between different modules.",
                    StartTime = DateTime.Now.AddDays(70),
                    EndTime = DateTime.Now.AddDays(80),
                    Priority = PriorityEnum.Medium,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 5)
                },
                new Models.Task
                {
                    Name = "Conduct usability testing",
                    Description = "Conduct usability testing with real users to gather feedback on the application's ease of use and functionality.",
                    StartTime = DateTime.Now.AddDays(70),
                    EndTime = DateTime.Now.AddDays(80),
                    Priority = PriorityEnum.Medium,
                    Points = 3,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 5)
                },
                new Models.Task
                {
                    Name = "Fix any bugs or issues",
                    Description = "Fix any bugs or issues identified during testing.",
                    StartTime = DateTime.Now.AddDays(100),
                    EndTime = DateTime.Now.AddDays(110),
                    Priority = PriorityEnum.High,
                    Points = 2,
                    Status = _dataContext.ProjectTaskStatus.FirstOrDefault(ac => ac.ProjectTaskStatusId == 1),
                    Project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 5)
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
                    },
                      new ProjectRole
                    {
                        Id = 4,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 8),
                        RoleType = _dataContext.ProjectRoleType.FirstOrDefault(pr => pr.Id == 3),
                        project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1),
                    },
                      new ProjectRole
                    {
                        Id = 5,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 5),
                        RoleType = _dataContext.ProjectRoleType.FirstOrDefault(pr => pr.Id == 3),
                        project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1),
                    },
                      new ProjectRole
                    {
                        Id = 6,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 14),
                        RoleType = _dataContext.ProjectRoleType.FirstOrDefault(pr => pr.Id == 3),
                        project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1),
                    },
                      new ProjectRole
                    {
                        Id = 7,
                        user = _dataContext.User.FirstOrDefault(u => u.UserId == 13),
                        RoleType = _dataContext.ProjectRoleType.FirstOrDefault(pr => pr.Id == 3),
                        project = _dataContext.Project.FirstOrDefault(pr => pr.Id == 1),
                    },
                      new ProjectRole
                    {
                        Id = 8,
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
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 2),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 2),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 2),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 8),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 2),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 5),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 2),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 4),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 3),
                    },new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 3),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 4),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 4),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 5),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 6),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 7),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 9),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 7),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 14),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 7),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 13),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 7),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 8),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 3),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 9),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 2),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 9),
                    },
                    new UserTask
                    {
                        User = _dataContext.User.FirstOrDefault(u => u.UserId == 6),
                        Task = _dataContext.Tasks.FirstOrDefault(pr => pr.TaskId == 9),
                    },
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

            if(!_dataContext.UsersActivity.Any())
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
