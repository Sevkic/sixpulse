using project_api.Models;
using project_api.Repository;
using project_api.dto;
using project_api.Interfaces.ServiceInterface;

namespace project_api.Services
{
    public class CommentService
    {
        private readonly CommentRepository repository;
        private readonly IUserService userService;

        public CommentService(CommentRepository repository, IUserService userService)
        {
            this.repository = repository;
            this.userService = userService;
        }

        public List<Comment> GetCommentsForTask(long taskId)
        {
            return repository.GetComments(taskId);
        }

        public void deleteComment(long commentId)
        {
            repository.deleteComment(commentId);
        }

        public async System.Threading.Tasks.Task<Comment> Save(CommentDto comment)
        {
            UserDetailsDTO userDetails = userService.GetUserDetails();
            User user = userService.getUserByUsername(userDetails.Username);
            return await repository.save(comment, user.UserId);
        }

        public async System.Threading.Tasks.Task update(CommentDto comment)
        {
            UserDetailsDTO userDetails = userService.GetUserDetails();
            User user = userService.getUserByUsername(userDetails.Username);
            await repository.update(comment, user.UserId);
        }
    }
}
