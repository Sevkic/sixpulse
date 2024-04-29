using project_api.dto;
using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface ILinkRepository
    {
        public List<LinkDto> getFirstLinksForTask(long taskId);
        public List<LinkDto> getSecondLinksForTask(long taskId);
        public LinkType GetLinkType(long FirstTaskId,long SecondTaskid);
        public bool CreateLink(CreateLinkDto link);
        public bool DeleteLink(DeleteLinkDto link);
    }
}
