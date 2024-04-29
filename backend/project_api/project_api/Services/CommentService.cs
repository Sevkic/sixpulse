using project_api.Models;
using project_api.Repository;

namespace project_api.Services
{
    public class CommentService
    {
        private readonly CommentRepository repository;

        public CommentService (CommentRepository repository)
        {
            this.repository = repository;
        }

        public async Task<List<Comment>> GetCommentsForTask(long taskId)
        {
            return await repository.GetComments(taskId);
        }
    }
}
