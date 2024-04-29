using project_api.Data;
using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;

namespace project_api.Services
{
    public class LinkService : ILinkService
    {
        private readonly ILinkRepository linkRepository;

        public LinkService(ILinkRepository linkRepository)
        {
            this.linkRepository = linkRepository;
        }
        public bool CreateLink(CreateLinkDto link)
        {
            return linkRepository.CreateLink(link);
        }

        public bool DeleteLink(DeleteLinkDto link)
        {
            return linkRepository.DeleteLink(link);
        }

        public List<LinkDto> getFirstLinksForTask(long taskId)
        {
            return linkRepository.getFirstLinksForTask(taskId);
        }

        public LinkType GetLinkType(long FirstTaskId, long SecondTaskid)
        {
            return linkRepository.GetLinkType(FirstTaskId, SecondTaskid);
        }

        public List<LinkDto> getSecondLinksForTask(long taskId)
        {
            return linkRepository.getSecondLinksForTask(taskId);
        }
    }
}
