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
            return _dataContext.Comment.Where(c => c.TaskId == taskId && c.Deleted == false).ToList();
        }

        public void deleteComment(long id)
        {
            Comment comment = _dataContext.Comment.Where(c => c.CommentId == id).First();
            comment.Deleted = true;
            _dataContext.Update(comment);
            _dataContext.SaveChanges();
        }

        public async System.Threading.Tasks.Task save(Comment comment)
        {
            _dataContext.Comment.Add(comment);
            await _dataContext.SaveChangesAsync();
        }

        public async System.Threading.Tasks.Task update(Comment comment)
        {
            _dataContext.Update(comment);
            await _dataContext.SaveChangesAsync();
        }
    }
}
