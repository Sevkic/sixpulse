using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;
using System;
using System.Threading.Tasks;

namespace project_api.Repository
{
    public class TodoRepository : ITodoRepository
    {
        private readonly DataContext _dataContext;

        public TodoRepository(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        public async Task<bool> AddTodoAsync(Todos todo)
        {
            try
            {
                _dataContext.Todos.Add(todo);
                await _dataContext.SaveChangesAsync();
                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error adding Todo to database: {ex.Message}");
                return false;
            }
        }
    }
}
