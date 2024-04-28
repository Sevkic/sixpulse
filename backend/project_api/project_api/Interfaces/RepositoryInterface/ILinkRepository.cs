using project_api.dto;
using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface ILinkRepository
    {
        public List<LinkDto> getFirstLinksForTask(long taskId);
        public List<LinkDto> getSecondLinksForTask(long taskId);
        public void CreateLink(CreateLinkDto link);
        public void DeleteLink(DeleteLinkDto link);
    }
}
