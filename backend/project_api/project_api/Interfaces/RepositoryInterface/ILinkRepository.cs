using project_api.dto;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface ILinkRepository
    {
        public List<LinkDto> getLinksForTasks(long taskId);
        public void createLink(CreateLinkDto link);
        public void deleteLink(DeleteLinkDto link);
    }
}
