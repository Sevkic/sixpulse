using MiniProject.Data;
using MiniProject.Interfaces;
using MiniProject.Models;

namespace MiniProject.Repository
{
    public class MyTaskRepository : IMyTaskRepository
    {
        private readonly DataContext _dataContext;

        public MyTaskRepository(DataContext dataContext)
        {
            this._dataContext = dataContext;
        }

        public bool createTask(MyTasks task)
        {
            _dataContext.Add(task);
            return Save();
        }

        public bool Save()
        {
            var saved = _dataContext.SaveChanges();
            return saved > 0 ? true : false;
        }

        public ICollection<MyTasks> GetAllTasks()
        {
            return _dataContext.Tasks.ToList();
        }

        public MyTasks GetTaskById(int id)
        {
            return _dataContext.Tasks.Where(t => t.TaskId == id).FirstOrDefault();
        }

        public bool DeleteTask(MyTasks task)
        {
            _dataContext.Remove(task);
            return Save();
        }

        public bool TaskExists(int TaskId)
        {
            return _dataContext.Tasks.Any(t => t.TaskId == TaskId);
        }

        public bool updateTask(MyTasks task)
        {
            _dataContext.Update(task);
            return Save();
        }
    }
}
