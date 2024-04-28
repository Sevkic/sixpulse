using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.Interfaces.RepositoryInterface;
using project_api.Models;

namespace project_api.Repository
{
    public class UserRepository : IUserRepository
    {
        private readonly DataContext _context;

        public UserRepository(DataContext context)
        {
            _context = context;
        }
        public async Task<User> Get(string username, string password)
        {
            return await _context.User
                 .FirstOrDefaultAsync(u => u.Username == username && u.Password == password);
        }

        public async Task<User> Add(User user)
        {
            _context.User.Add(user);
            await _context.SaveChangesAsync();
            return user; 
        }

        public async Task<User> GetByUsername(string username, string password)
        {
            return await _context.User.FirstOrDefaultAsync(u => u.Username == username);
        }

        public async Task<User> GetByUsername(string username)
        {
            return await _context.User.FirstOrDefaultAsync(u => u.Username == username);
        }

        public async Task<IEnumerable<User>> GetAllUsersAsync()
        {
            return await _context.User.ToListAsync();
        }

        public async Task<User> UpdatePassword(string username, string newPassword)
        {
            var user = await _context.User.FirstOrDefaultAsync(u => u.Username == username);

            if (user != null)
            {
                user.Password = newPassword; 
                await _context.SaveChangesAsync();
            }

            return user;
        }

        public void UpdateUser(User user)
        {
            _context.Update(user);
            _context.SaveChanges();
        }

        public List<User> GetAllUsers()
        {
            var users = _context.User.ToList();

            if(users == null)
            {
                return null;
            }

            return users;
        }

        public List<User> GetUsersNotOnProject(long projectId)
        {
            List<User> users = _context.User.ToList();

            List<User> usersOnProject = _context.ProjectRole.Where(p => p.project.Id == projectId).Include(p => p.user).Select(p => p.user).ToList();

            List<User> notOnProject = new List<User>();

            foreach (var user in users)
            {
                if(!usersOnProject.Contains(user))
                {
                    notOnProject.Add(user);
                }
            }

            if(notOnProject == null)
            {
                return null;
            }

            return notOnProject;
        }

        public List<User> GetUsersNotOnTask(long projectId, long taskId)
        {
            List<User> usersOnProject = _context.ProjectRole.Where(p => p.project.Id == projectId).Include(p => p.user).Select(p => p.user).ToList();
            List<User> usersOnTask = _context.UserTasks.Where(t => t.TaskId == taskId).Include(t => t.User).Select(t => t.User).ToList();

            List<User> users = new List<User>();

            foreach(var user in usersOnProject)
            {
                if(!usersOnTask.Contains(user)){
                    users.Add(user);
                }
            }

           if(users == null)
           {
                return null;
            }

           return users;
        }

        public List<User> getAllProjectManagers()
        {
            var users = _context.User.Where(u => u.GlobalRoleId == 2).ToList();

            if (users == null)
            {
                return null;
            }

            return users;
        }

        public User getById(long id)
        {
            return _context.User.Where(u => u.UserId == id).First();
        }
    }
}
