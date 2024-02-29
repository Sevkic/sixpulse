using MiniProject.Models;

namespace MiniProject.Interfaces
{
    public interface IMyTaskRepository
    {
        ICollection<MyTasks> GetAllTasks();
        MyTasks GetTaskById(int id);

        bool TaskExists(int TaskId);

        bool createTask(MyTasks task);
        bool DeleteTask(MyTasks task);
        bool updateTask(MyTasks task);
        bool Save();
    }
}
