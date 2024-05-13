using project_api.Data;
using project_api.Models;
using project_api.dto;

namespace project_api.Repository
{
    public class CommentRepository
    {

        private readonly DataContext _dataContext;
        
        public CommentRepository(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        public List<Comment> GetComments(long taskId)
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

        public async System.Threading.Tasks.Task<Comment> save(CommentDto commentDto, long userId)
        {
            Comment comment = new Comment 
            {
                UserId = userId,
                Description = commentDto.Description,
                TaskId = commentDto.TaskId,
                StartTime = DateTime.Now
            };
            _dataContext.Comment.Add(comment);
            await _dataContext.SaveChangesAsync();
            return comment;
        }

        public async System.Threading.Tasks.Task update(CommentDto commentDto, long userId)
        {
            Comment comment = new Comment 
            {
                CommentId = commentDto.CommentId,
                UserId = userId,
                Description = commentDto.Description,
                TaskId = commentDto.TaskId,
                StartTime = DateTime.Now
            };
            _dataContext.Update(comment);
            await _dataContext.SaveChangesAsync();
        }
    }
}
