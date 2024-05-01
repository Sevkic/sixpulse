using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Repository
{
    public class LinkRepository : ILinkRepository
    {
        private readonly DataContext dataContext;

        public LinkRepository(DataContext dataContext)
        {
            this.dataContext = dataContext;
        }

        public bool CreateLink(CreateLinkDto link)
        {
            var firstTask = dataContext.Tasks.FirstOrDefault(t => t.TaskId == link.FirstTaskId);
            var SecondTask = dataContext.Tasks.FirstOrDefault(t => t.TaskId == link.SecondTaskId);

            if(firstTask == null || SecondTask == null)
            {
                return false;
            }

            var existingLink = dataContext.Links.FirstOrDefault(t => t.FirstTaskId == link.FirstTaskId && t.SecondTaskId == link.SecondTaskId || t.FirstTaskId == link.SecondTaskId && t.SecondTaskId == link.FirstTaskId);

            if(existingLink != null)
            {
                return false;
            }

            var newLink = new Link
            {
                FirstTask = firstTask,
                SecondTask = SecondTask,
                Type = link.Type
            };

            dataContext.Links.Add(newLink);
            dataContext.SaveChanges();
            return true;
        }

        public bool DeleteLink(DeleteLinkDto link)
        {
            var LinkToDelete = dataContext.Links.FirstOrDefault(t => t.FirstTaskId == link.FirstTaskId && t.SecondTaskId == link.SecondTaskId);

            if(LinkToDelete != null)
            {
                dataContext.Links.Remove(LinkToDelete);
                dataContext.SaveChanges();
                return true;
            }
            return false;
        }

        public List<LinkDto> getFirstLinksForTask(long taskId)
        {
            var tasks = dataContext.Links
                        .Where(x => x.FirstTaskId == taskId)
                        .Include(lt => lt.SecondTask)
                        .Select(y => new LinkDto
                        {
                            TaskId = y.SecondTask.TaskId,
                            StartTime = y.SecondTask.StartTime,
                            EndTime = y.SecondTask.EndTime,
                            Description = y.SecondTask.Description,
                            Name = y.SecondTask.Name,
                            Type = y.Type,
                        })
                        .ToList();

            if(tasks == null)
            {
                return null;
            }

            return tasks;
        }

        public LinkType GetLinkType(long FirstTaskId, long SecondTaskid)
        {
            var type = dataContext.Links
             .Where(l => l.FirstTaskId == FirstTaskId && l.SecondTaskId == SecondTaskid)
             .Select(l => l.Type)
             .FirstOrDefault();

            return type;
        }

        public List<LinkDto> getSecondLinksForTask(long taskId)
        {
            var tasks = dataContext.Links
                        .Where(x => x.SecondTaskId == taskId)
                        .Include(lt => lt.FirstTask)
                        .Select(y => new LinkDto
                        {
                            TaskId = y.FirstTask.TaskId,
                            StartTime = y.FirstTask.StartTime,
                            EndTime = y.FirstTask.EndTime,
                            Description = y.FirstTask.Description,
                            Name = y.FirstTask.Name,
                            Type = y.Type,
                        })
                        .ToList();

            if (tasks == null)
            {
                return null;
            }
            return tasks;
        }
    }
}
