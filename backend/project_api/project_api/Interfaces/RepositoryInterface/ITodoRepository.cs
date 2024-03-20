using project_api.Models;

namespace project_api.Interfaces.RepositoryInterface
{
    public interface ITodoRepository
    {
        public Task<bool> AddTodoAsync(Todos todo);
    }
}
