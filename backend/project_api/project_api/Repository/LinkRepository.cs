using project_api.dto;
using project_api.Interfaces.RepositoryInterface;

namespace project_api.Repository
{
    public class LinkRepository : ILinkRepository
    {
        public void createLink(CreateLinkDto link)
        {
            throw new NotImplementedException();
        }

        public void deleteLink(DeleteLinkDto link)
        {
            throw new NotImplementedException();
        }

        public List<LinkDto> getLinksForTasks(long taskId)
        {
            throw new NotImplementedException();
        }
    }
}
