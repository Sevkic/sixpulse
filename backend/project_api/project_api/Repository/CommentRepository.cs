using project_api.Data;
using project_api.Models;

namespace project_api.Repository
{
    public class CommentRepository
    {

        private readonly DataContext _dataContext;

        public CommentRepository(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        public async Task<List<Comment>> GetComments(long taskId)
        {
            return _dataContext.Comment.Where(c => c.TaskId == taskId).ToList();
        }

    }
}
