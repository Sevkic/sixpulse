using AutoMapper;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using project_api.Models.DTOs;
using System.Diagnostics;
using System.Text;
using System.Threading.Tasks;

namespace project_api.Repository
{
    public class TaskRepository : ITaskRepository
    {
        private readonly DataContext _dataContext;
        private readonly IMapper _mapper;
        private readonly IProjectRepository _projectRepository;

        public TaskRepository(DataContext dataContext, IMapper mapper, IProjectRepository projectRepository)
        {
            _dataContext = dataContext;
            _mapper = mapper;
            _projectRepository = projectRepository;
        }

        public Models.Task GetTaskById(long taskId)
        {
            return _dataContext.Tasks.Where(t => t.TaskId == taskId).First();
        }

        public ProjectTaskStatus GetTaskStatusById(long id)
        {
            return _dataContext.ProjectTaskStatus.Where(ts => ts.ProjectTaskStatusId == id).First();
        }

        // TASK FUNCTIONS

        public async Task<List<Models.Task>> GetAllTasksForUserAsync(long UserId, string? filterName, int pageNumber = 1, int pageSize = 1000)
        {
            var tasks = _dataContext.UserTasks
                .Where(x => x.UserId == UserId)
                .Include(ua => ua.Task)
                    .ThenInclude(a => a.Status)
                .Include(ua => ua.Task.Project)
                .Select(y => y.Task);

            if (!string.IsNullOrWhiteSpace(filterName))
            {
                tasks = tasks.Where(a => a.Name.Contains(filterName));
            }

            var skipResults = (pageNumber - 1) * pageSize;

            return await tasks.Skip(skipResults).Take(pageSize).ToListAsync();
        }

        public async Task<Models.Task?> GetByIdAsync(long Id)
        {
            return await _dataContext.Tasks
                .Where(a => a.deleted == false)
                .Include(a => a.Status)
                .Include(a => a.Project)
                .Include(a => a.Project.parent)
                .FirstOrDefaultAsync(a => a.TaskId == Id);
        }

        // TODOS FUNCTIONS

        public async Task<List<Todos>> GetTodosForTask(long taskId)
        {
            var task = await _dataContext.Tasks
                .Include(a => a.Todos)
                .FirstOrDefaultAsync(a => a.TaskId == taskId);

            if (task != null)
            {
                var todos = task.Todos.Where(t => t.deleted == false).ToList();
                return todos;
            }

            return new List<Todos>();
        }
        public async System.Threading.Tasks.Task SaveChangesAsync()
        {
            await _dataContext.SaveChangesAsync();
        }

        public async Task<bool> AddTodoToTask(long taskId, string todoDescription)
        {
            try
            {
                var task = await _dataContext.Tasks
                    .Include(a => a.Todos)
                    .FirstOrDefaultAsync(a => a.TaskId == taskId);

                if (task == null)
                {
                    throw new ArgumentException($"Task with ID {taskId} not found.");
                }


                var todo = new Todos { Description = todoDescription, Checked = false };
                task.Todos.Add(todo);

                await _dataContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error adding Todo item to task: {ex.Message}");
            }
        }

        public async Task<bool> RemoveTodoFromTask(long taskId, long todoId)
        {
            var task = await _dataContext.Tasks
                .Include(a => a.Todos)
                .FirstOrDefaultAsync(a => a.TaskId == taskId);

            if (task == null)
            {
                return false;
            }

            var todoToRemove = task.Todos.FirstOrDefault(t => t.Id == todoId);

            if (todoToRemove == null)
            {
                return false;
            }

            todoToRemove.deleted = true;
            await _dataContext.SaveChangesAsync();

            return true;
        }

        public async Task<bool> UpdateTodoStatus(long taskId, long todoId)
        {
            var task = await _dataContext.Tasks
                .Include(a => a.Todos)
                .FirstOrDefaultAsync(a => a.TaskId == taskId);

            if (task == null)
            {
                return false;
            }

            var todo = task.Todos.FirstOrDefault(t => t.Id == todoId);

            if (todo == null)
            {
                return false;
            }

            todo.Checked = !todo.Checked;

            await _dataContext.SaveChangesAsync();

            return true;
        }


        //TASK MEMBERS FUNCTIONS
        public async Task<List<User>> GiveAllMembersOfTask(long Id)
        {

            var Task = await _dataContext.Tasks.FirstOrDefaultAsync(t => t.TaskId == Id);

            if (Task == null)
            {
                return null;
            }

            var Users = await _dataContext.UserTasks
                              .Where(t => t.Task.TaskId == Id && t.deleted == false)
                              .Select(u => u.User)
                              .ToListAsync();
            return Users;
        }

        public async Task<User> AddMemberToTask(long UserId, long TaskId)
        {
            var User = await _dataContext.User.FirstOrDefaultAsync(u => u.UserId == UserId);
            var Task = await _dataContext.Tasks.FirstOrDefaultAsync(t => t.TaskId == TaskId);


            if (User == null || Task == null)
            {
                return null;
            }

            var alreadyExist = await _dataContext.UserTasks.FirstOrDefaultAsync(ut => ut.User.UserId == User.UserId && ut.Task.TaskId == Task.TaskId);

            // PRAVI GRESKU
            //var projectCheck = await _dataContext.ProjectRole
            //                        .AnyAsync(pr => pr.user.UserId == User.UserId && pr.project.Id == Task.Project.Id);

            //if (projectCheck == null)
            //{
            //    return null;
            //}

            if (alreadyExist != null && alreadyExist.deleted)
            {
                alreadyExist.deleted = false;
            }
            else
            {
                var UserTask = new UserTask { User = User, Task = Task };
                await _dataContext.UserTasks.AddAsync(UserTask);
            }
            
            await _dataContext.SaveChangesAsync();

            return User;
        }

        public async Task<User> DeleteMemberAsync(long UserId, long TaskId)
        {
            var existingUserTask = await _dataContext.UserTasks
                .FirstOrDefaultAsync(ut => ut.UserId == UserId && ut.TaskId == TaskId && ut.deleted == false);

            if (existingUserTask == null)
            {
                return null;
            }

            existingUserTask.deleted = true;
            await _dataContext.SaveChangesAsync();

            return await _dataContext.User.FirstOrDefaultAsync(u => u.UserId == UserId);
        }

        public async Task<List<TaskDto>> GetTasksForProject(long projectId, TaskFilterDto filter) //
        {
            var subProjects = await this._projectRepository.getSubprojectsForProject(projectId);

            List<long> subProjectIds = subProjects.Select(sp => sp.Id).ToList();
            subProjectIds.Add(projectId);

            var tasksQuery = _dataContext.Tasks
                                .Include(t => t.Project) 
                                .Include(t => t.Status) 
                                .Where(t => subProjectIds.Contains(t.Project.Id) && t.deleted == false);

            if (filter != null)
            {
                if (!string.IsNullOrEmpty(filter.Title))
                {
                    tasksQuery = tasksQuery.Where(t => t.Name.Contains(filter.Title));
                }

                if (filter.StartDate.HasValue)
                {
                    tasksQuery = tasksQuery.Where(t => t.StartTime >= filter.StartDate);
                }

                if (filter.projectId.HasValue)
                {
                    tasksQuery = tasksQuery.Where(t => t.Project.Id >= filter.projectId);
                }

                if (filter.EndDate.HasValue)
                {
                    tasksQuery = tasksQuery.Where(t => t.EndTime <= filter.EndDate);
                }

                if (filter.TaskStatusId.HasValue)
                {
                    tasksQuery = tasksQuery.Where(t => t.Status.ProjectTaskStatusId == filter.TaskStatusId);
                }


                if (filter.TaskPriority.HasValue)
                {
                    tasksQuery = tasksQuery.Where(t => t.Priority == filter.TaskPriority);
                }

                if (filter.Assignee != null && filter.Assignee.Any())
                {
                    tasksQuery = tasksQuery.Where(t => t.UserTasks.Any(ut => filter.Assignee.Contains(ut.UserId)));
                }
            }

            var tasks = await tasksQuery
                .Include(t => t.Todos)
                .ToListAsync();

            //

            var taskDtos = new List<TaskDto>();
            foreach (var task in tasks)
            {
                taskDtos.Add(new TaskDto()
                {
                    TaskId = task.TaskId,
                    StartTime = task.StartTime,
                    EndTime = task.EndTime,
                    Priority = (PriorityEnum)task.Priority,
                    Points = task.Points,
                    Name = task.Name,
                    ProjectId = task.Project != null ? task.Project.Id : 0,
                    StatusId = task.Status != null ? task.Status.ProjectTaskStatusId : 0,
                    Description = task.Description,
                    ResponsibleId = task.ResponsibleUserId ?? 0,
                    ProjectTitle = task.Project.name,
                    process = task.Todos.Count(todo => todo.deleted == false) > 0 ? (float)(task.Todos.Count(todo => todo.Checked && todo.deleted == false) / (float)task.Todos.Count(todo => todo.deleted == false)) : 0,
                    Assignees = await GiveAllMembersOfTask(task.TaskId)
                }) ;
            }

            //

            return taskDtos;
        }


        public async Task<List<ProjectTaskStatus>> GetAllTaskStatuses()
        {
            return await _dataContext.ProjectTaskStatus.Where(t => t.deleted == false).ToListAsync();
        }

        public async Task<bool> AddTaskStatus(string status)
        {
            try
            {
                var newStatus = new Models.TaskStatus { Name = status };
                _dataContext.TaskStatus.Add(newStatus);
                await _dataContext.SaveChangesAsync();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public async Task<bool> SetTaskStatus(long activityId, long statusId)
        {
            var activity = await _dataContext.Tasks.FindAsync(activityId);
            if (activity == null)
                return false;

            var status = await _dataContext.ProjectTaskStatus.FindAsync(statusId);
            if (status == null)
                return false;

            activity.Status = status;
            await _dataContext.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteTaskStatus(long statusId)
        {
            var status = await _dataContext.TaskStatus.FindAsync(statusId);
            if (status == null)
                return false;

            status.deleted = true;
            await _dataContext.SaveChangesAsync();
            return true;
        }
        public async Task<bool> SetTaskPriority(long taskId, int priority)
        {
            var task = await _dataContext.Tasks.FirstOrDefaultAsync(t => t.TaskId == taskId);
            if (task == null)
                return false;

            task.Priority = (PriorityEnum)priority;

            await _dataContext.SaveChangesAsync();
            return true;
        }


        public async Task<List<int>> GetAllPriorities()
        {
            var priorities = Enum.GetValues(typeof(PriorityEnum)).Cast<PriorityEnum>().Select(e => (int)e).ToList();
            return await System.Threading.Tasks.Task.FromResult(priorities);
        }

        public List<Models.Task> getLinkedTasks(long taskId)
        {
            var tasks = _dataContext.LinkedTasks.Where(x => x.FirstTaskId == taskId && x.deleted == false)
                                                .Include(lt => lt.FirstTask)
                                                .Include(lt => lt.SecondTask)
                                                .Select(y => y.SecondTask);

            if (tasks == null)
            {
                return null;
            }

            return tasks.ToList();
        }

        public void linkTasks(LinkedTaskDto linkedTask)
        {
            var t1 = _dataContext.Tasks.FirstOrDefault(t => t.TaskId == linkedTask.firstTaskId);
            var t2 = _dataContext.Tasks.FirstOrDefault(t => t.TaskId == linkedTask.secondTaskId);

            var Linked1 = new LinkedTasks
            {
                FirstTask = t1,
                SecondTask = t2
            };

            var Linked2 = new LinkedTasks
            {
                FirstTask = t2,
                SecondTask = t1
            };

            var check = _dataContext.LinkedTasks.FirstOrDefault(l => l.FirstTaskId == linkedTask.firstTaskId && l.SecondTaskId == linkedTask.secondTaskId);

            if(check is not null && check.deleted)
            {
                check.deleted = false;
                check = _dataContext.LinkedTasks.FirstOrDefault(l => l.FirstTaskId == linkedTask.secondTaskId && l.SecondTaskId == linkedTask.firstTaskId);
                check.deleted = false;
            }
            else
            {
                _dataContext.LinkedTasks.Add(Linked1);
                _dataContext.LinkedTasks.Add(Linked2);
            }

            _dataContext.SaveChanges();
        }
        public async Task<AddTaskToProjectDto> AddTaskToProjectAsync(AddTaskToProjectDto taskDto)
        {
            try
            {
                var project = await _dataContext.Project.FirstOrDefaultAsync(p => p.Id == taskDto.ProjectId);
                if (project == null)
                {
                    throw new ArgumentException($"Project with '{taskDto.ProjectId}' project id not found.");
                }

                var status = await _dataContext.ProjectTaskStatus.FirstOrDefaultAsync(t => t.ProjectTaskStatusId == taskDto.StatusId);
                if (status == null)
                {
                    throw new ArgumentException($"Task status with '{taskDto.StatusId}' status id not found.");
                }

                var task = _mapper.Map<Models.Task>(taskDto);

                if (taskDto.StartTime == null)
                {
                    task.StartTime = DateTime.UtcNow;
                }
                else
                {
                    task.StartTime = taskDto.StartTime.Value;
                }

                task.EndTime = taskDto.EndTime ?? DateTime.MinValue;

                task.Project = project;
                task.Status = status;

                if (taskDto.Urls != null && taskDto.Urls.Any())
                {
                    var attachments = taskDto.Urls.Select(url => new Attachment { Url = url });
                    _dataContext.Attachments.AddRange(attachments);
                }

                if (taskDto.BlockedBy != null && taskDto.BlockedBy.Any())
                {
                    var blockedTasks = await _dataContext.Tasks
                        .Where(t => taskDto.BlockedBy.Contains(t.TaskId))
                        .ToListAsync();

                    foreach (var blockedTask in blockedTasks)
                    {
                        _dataContext.BlockedTasks.Add(new BlockedTasks { FromTask = blockedTask, ToTask = task });
                    }
                }

                if (taskDto.Linked != null && taskDto.Linked.Any())
                {
                    var linkedTasks = await _dataContext.Tasks
                        .Where(t => taskDto.Linked.Contains(t.TaskId) && t.deleted == false)
                        .ToListAsync();

                    foreach (var linkedTask in linkedTasks)
                    {
                        _dataContext.LinkedTasks.Add(new LinkedTasks { FirstTask = task, SecondTask = linkedTask });
                    }
                }

                if (taskDto.Blocking != null && taskDto.Blocking.Any())
                {
                    var blocking = await _dataContext.Tasks
                        .Where(t => taskDto.Blocking.Contains(t.TaskId) && t.deleted == false)
                        .ToListAsync();
                    foreach (var blockingTask in blocking)
                    {
                        _dataContext.BlockedTasks.Add(new BlockedTasks { FromTask = task, ToTask = blockingTask });
                    }
                }

                if (taskDto.Assignees != null && taskDto.Assignees.Any())
                {
                    foreach (var userId in taskDto.Assignees)
                    {
                        _dataContext.UserTasks.Add(new UserTask { UserId = userId, Task = task });
                    }
                }


                _dataContext.Tasks.Add(task);

                await _dataContext.SaveChangesAsync();

                if (taskDto.ToDos != null && taskDto.ToDos.Any())
                {
                    foreach (var todoDescription in taskDto.ToDos)
                    {
                        await AddTodoToTask(task.TaskId, todoDescription);
                    }
                }



                var addedTaskDto = _mapper.Map<AddTaskToProjectDto>(task);
                return addedTaskDto;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error adding task to project: {ex.Message}");
            }
        }

        public void deleteTaskLink(LinkedTaskDto linkedTask)
        {
            var linked = _dataContext.LinkedTasks.FirstOrDefault(t => t.FirstTaskId == linkedTask.firstTaskId && t.SecondTaskId == linkedTask.secondTaskId);
            var linked2 = _dataContext.LinkedTasks.FirstOrDefault(t => t.FirstTaskId == linkedTask.secondTaskId && t.SecondTaskId == linkedTask.firstTaskId);

            if (linked != null && linked2 != null)
            {
                linked.deleted = true;
                linked2.deleted = true;
                _dataContext.SaveChanges();
            }
        }

        public async Task<PriorityEnum> getTaskPriority(long taskId)
        {
            var task = await _dataContext.Tasks.FindAsync(taskId);
            if (task != null)
            {
                return task.Priority;
            }
            throw new ArgumentException($"Task with ID {taskId} not found.");
        }

        public List<Models.Task> getBlockedTasks(long taskId)
        {
            var tasks = _dataContext.BlockedTasks.Where(x => x.FromTaskId == taskId && x.deleted == false)
                                                .Include(lt => lt.FromTask)
                                                .Include(lt => lt.ToTask)
                                                .Select(y => y.ToTask);

            if (tasks == null)
            {
                return null;
            }

            return tasks.ToList();
        }

        public List<Models.Task> getBlockedTasksBy(long taskId)
        {
            var tasks = _dataContext.BlockedTasks.Where(x => x.ToTaskId == taskId && x.deleted == false)
                                                .Include(lt => lt.FromTask)
                                                .Include(lt => lt.ToTask)
                                                .Select(y => y.FromTask);

            if (tasks == null)
            {
                return null;
            }

            return tasks.ToList();
        }

        public void blockTask(BlockedTaskDto blockedTask)
        {
            var FromTask = _dataContext.Tasks.FirstOrDefault(t => t.TaskId == blockedTask.FromTaskId);
            var ToTask = _dataContext.Tasks.FirstOrDefault(t => t.TaskId == blockedTask.ToTaskId);

            var blocked = new BlockedTasks
            {
                FromTask = FromTask,
                ToTask = ToTask
            };

            var check = _dataContext.BlockedTasks.FirstOrDefault(t => t.FromTaskId == blockedTask.FromTaskId && t.ToTaskId == blockedTask.ToTaskId);

            if (check is not null && check.deleted)
            {
                check.deleted = false;
            }
            else
            {
                _dataContext.BlockedTasks.Add(blocked);
            }    
            
            _dataContext.SaveChanges();
        }

        public void unblockTask(BlockedTaskDto blockedTask)
        {
            var blocked = _dataContext.BlockedTasks.FirstOrDefault(t => t.FromTaskId == blockedTask.FromTaskId && t.ToTaskId == blockedTask.ToTaskId);

            if (blocked != null)
            {
                blocked.deleted = true;
                _dataContext.SaveChanges();
            }
        }

        public async Task<List<GanntTaskDto>> getAllTasksForProjects(long id,GanttTaskFilterDto taskFilters)
        {

            var existingProject = await _dataContext.Project.FirstOrDefaultAsync(t => t.Id == id);

            if (existingProject == null)
            {
                return null;
            }

            var tasksQuery = _dataContext.Tasks
            .Include(t => t.Project)
            .Include(t => t.UserTasks)
            .Where(t => t.Project.Id == id || t.Project.parent.Id == id);

            if (!string.IsNullOrWhiteSpace(taskFilters.title))
            {
                tasksQuery = tasksQuery.Where(t => t.Name.Contains(taskFilters.title));
            }

            if (taskFilters.priority.HasValue && taskFilters.priority != 0)
            {
                tasksQuery = tasksQuery.Where(p => (int)p.Priority == taskFilters.priority);
            }

            if (taskFilters.subprojectId.HasValue && taskFilters.subprojectId != 0)
            {
                tasksQuery = tasksQuery.Where(t => t.Project.Id == taskFilters.subprojectId || t.Project.parent.Id == taskFilters.subprojectId);
            }

            if (taskFilters.assigneeId != null && taskFilters.assigneeId != 0)
            {
                tasksQuery = tasksQuery.Where(t => t.UserTasks.Any(u => u.UserId == taskFilters.assigneeId));
            }

            if (taskFilters.statusId.HasValue && taskFilters.statusId != 0)
            {
                tasksQuery = tasksQuery.Where(p => p.Status.ProjectTaskStatusId >= taskFilters.statusId);
            }

            if (taskFilters.startTime.HasValue)
            {
                tasksQuery = tasksQuery.Where(p => p.StartTime >= taskFilters.startTime);
            }

            if (taskFilters.endTime.HasValue)
            {
                tasksQuery = tasksQuery.Where(p => p.EndTime <= taskFilters.endTime);
            }

            var tasks = await tasksQuery
            .Include(t => t.Project)
            .Where(t => t.Project.Id == id || t.Project.parent.Id == id)
            .Select(t => new GanntTaskDto
            {
                id = t.TaskId.ToString(),
                title = t.Name,
                start = new DateTimeOffset(t.StartTime).ToUnixTimeSeconds(),
                end = new DateTimeOffset(t.EndTime).ToUnixTimeSeconds(),
                group_id = t.Project.Id.ToString(),
                color = t.Status.Color,
                priority = t.Priority,
                statusName = t.Status.Name,
                statusColor = t.Status.Color,
                links = t.Links
                    .Where(link => link.FirstTaskId == t.TaskId)
                    .Select(link => new GanttLink
                    {
                        Type = link.Type,
                        Link = link.SecondTaskId.ToString(),
                        Color = GetGanttLinkColor(link.Type)
                    })
                    .ToArray(),
                progress = (float?)(t.Todos.Count(todo => todo.Checked) / (float)t.Todos.Count())
            })
            .ToListAsync();

            return tasks;
        }

        public async Task<bool> updateDateOfTask(long taskId, long start, long end)
        {
            var task = _dataContext.Tasks.FirstOrDefault(t => t.TaskId == taskId);

            if (task == null)
            {
                return false;
            }

            task.StartTime = DateTimeOffset.FromUnixTimeSeconds(start).DateTime;
            task.EndTime = DateTimeOffset.FromUnixTimeSeconds(end).DateTime;

            await _dataContext.SaveChangesAsync();
            return true;
        }

        private float CalculateProgress(ICollection<Todos> todos)
        {
            if (todos == null || todos.Count == 0)
            {
                return 0;
            }

            // Broj odrađenih to-do stavki
            int completedTodos = todos.Count(t => t.Checked);

            // Ukupan broj to-do stavki
            int totalTodos = todos.Count;

            // Izračunajte procenat završenosti
            float progress = (float)completedTodos / totalTodos;

            return progress;
        }

        public async Task<Models.Task>? UpdateAsync(long Id, Models.Task task)
        {
            var existingTask = await _dataContext.Tasks
                .Include(t => t.Status)
                .FirstOrDefaultAsync(t => t.TaskId == Id);

            if (existingTask == null)
            {
                return null;
            }

            existingTask.Name = task.Name;
            existingTask.StartTime = task.StartTime;
            existingTask.EndTime = task.EndTime;
            existingTask.Description = task.Description;
            await _dataContext.SaveChangesAsync();

            return existingTask;
        }

        public async Task<bool> UpdateResponsible(long taskId, long userId)
        {
            var task = _dataContext.Tasks.FirstOrDefault(t => t.TaskId == taskId);
            var user = _dataContext.User.FirstOrDefault(u => u.UserId == userId);

            if (task == null || user == null)
            {
                return false;
            }

            task.ResponsibleUserId = user.UserId;

            await _dataContext.SaveChangesAsync();
            return true;
        }
        public async Task<List<TaskDto>> GetTasksByTaskStatusId(long taskStatusId, long projectId, TaskFilterDto filter)
        {

            var tasks = await _dataContext.Tasks
                .Include(t => t.Status)
                .Include(t => t.Project)
                .Where(t => t.Status.ProjectTaskStatusId == taskStatusId && t.Project.Id == projectId && t.deleted == false)
                .ToListAsync();


            if (!string.IsNullOrWhiteSpace(filter.Title))
            {
                tasks = tasks.Where(t => t.Name.Contains(filter.Title)).ToList();
            }

            if (filter.TaskPriority.HasValue && filter.TaskPriority != 0)
            {
                tasks = tasks.Where(p => (int)p.Priority == (int)filter.TaskPriority).ToList();
            }

            if (filter.projectId.HasValue && filter.projectId != 0)
            {
                tasks = tasks.Where(t => t.Project.Id == filter.projectId || t.Project.parent.Id == filter.projectId).ToList();
            }

            //if (taskFilters.assigneeId.HasValue && taskFilters.assigneeId != 0)
            //{
            //    tasksQuery = tasksQuery.Where(t => t.UserTasks.Any(ut => ut.UserId == taskFilters.assigneeId));
            //}

            if (filter.TaskStatusId.HasValue && filter.TaskStatusId != 0)
            {
                tasks = tasks.Where(p => p.Status.ProjectTaskStatusId >= filter.TaskStatusId).ToList();
            }

            if (filter.StartDate.HasValue)
            {
                tasks = tasks.Where(p => p.StartTime >= filter.StartDate).ToList();
            }

            if (filter.EndDate.HasValue)
            {
                tasks = tasks.Where(p => p.EndTime <= filter.EndDate).ToList();
            }


            var taskDtos = _mapper.Map<List<TaskDto>>(tasks);

            return taskDtos;
        }


        public static GanttLinkColor GetGanttLinkColor(LinkType type)
        {
            return type switch
            {
                LinkType.FINISH_TO_START => new GanttLinkColor
                {
                    Default = "red",
                    Active = "salmon"
                },
                LinkType.FINISH_TO_FINISH => new GanttLinkColor
                {
                    Default = "darkgray",
                    Active = "lightgrey"
                },
                LinkType.START_TO_START => new GanttLinkColor
                {
                    Default = "blue",
                    Active = "lightblue"
                },
                LinkType.START_TO_FINISH => new GanttLinkColor
                {
                    Default = "green",
                    Active = "lightgreen"
                },
                _ => new GanttLinkColor
                {
                    Default = "black",
                    Active = "black"
                },
            };
        }


        // TASK PROJECT

        public async Task<string> getProjectName(long id)
        {
            var project = await _dataContext.Project.FirstOrDefaultAsync(p => p.Id == id);

            if (project == null)
            {
                return null;
            }

            return project.name;
        }

        public async Task<Project> GetMainProject(long id)
        {
            //var project = await _dataContext.Project.FirstOrDefaultAsync(p => p.Id == id);
            var projects = await _dataContext.Project.Where(p => p.Id == id).Include(p => p.parent).ToListAsync();

            if (projects == null || projects.Count == 0)
                return null;

            if (projects[0].parent == null)
                return projects[0];

            return projects[0].parent;
        }
    }
}
