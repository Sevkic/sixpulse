using project_api.dto;

namespace project_api.Interfaces.ServiceInterface
{
    public interface ILinkService
    {
        public List<LinkDto> getFirstLinksForTask(long taskId);
        public List<LinkDto> getSecondLinksForTask(long taskId);
        public bool CreateLink(CreateLinkDto link);
        public bool DeleteLink(DeleteLinkDto link);
    }
}
