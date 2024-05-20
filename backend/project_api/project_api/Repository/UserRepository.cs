using Microsoft.EntityFrameworkCore;
using project_api.Data;
using project_api.dto;
using project_api.dto.User;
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
        
        public async void setUserProfilePicture(User user,string url)
        {
            _context.User.FirstOrDefault(u => u.UserId == user.UserId && u.deleted == false).ProfilePhotoPath = url;
            await _context.SaveChangesAsync();
        }

        public async Task<User> Get(string username, string password)
        {
            return await _context.User
                 .FirstOrDefaultAsync(u => u.Username == username && u.Password == password && u.deleted == false);
        }

        public async Task<User> Add(User user)
        {
            _context.User.Add(user);
            await _context.SaveChangesAsync();
            return user; 
        }

        public async Task<User> GetByUsername(string username, string password)
        {
            return await _context.User.FirstOrDefaultAsync(u => u.Username == username && u.deleted == false);
        }

        public async Task<User> GetByUsername(string username)
        {
            return await _context.User.FirstOrDefaultAsync(u => u.Username == username && u.deleted == false);
        }

        public async Task<IEnumerable<User>> GetAllUsersAsync()
        {
            return await _context.User.Where(u => u.deleted == false).ToListAsync();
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

        public List<User> GetAllUsers(string? filterQuery = null, int pageNumber = 1, int pageSize = 1000)
        {
            IQueryable<User> query = _context.User;
            //var users = _context.User.Where(u => u.deleted == false).ToList();

            if (!string.IsNullOrWhiteSpace(filterQuery))
            {
                query = query.Where(x => (x.FirstName + " " + x.LastName).Contains(filterQuery));
            }

            var users = query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToList();

            return users;
        }


        public List<User> GetUsersNotOnProject(long projectId)
        {
            List<User> users = _context.User.Where(u => u.deleted == false).ToList();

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
            List<User> usersOnProject = _context.ProjectRole.Where(p => p.project.Id == projectId).Include(p => p.user).Select(p => p.user).Where(p => p.deleted == false).ToList();
            List<User> usersOnTask = _context.UserTasks.Where(t => t.TaskId == taskId).Include(t => t.User).Select(t => t.User).Where(t => t.deleted == false).ToList();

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
            var users = _context.User.Where(u => u.GlobalRoleId == 2 && u.deleted == false).ToList();

            if (users == null)
            {
                return null;
            }

            return users;
        }

        public Task<int> numberOfUsers()
        {
            return _context.User.CountAsync();
        }

        public bool deleteUser(long userId)
        {
            var user = _context.User.FirstOrDefault(u => u.UserId == userId);

            if(user == null)
            {
                return false;
            }

            user.deleted = true;
            _context.SaveChanges();
            return true;
        }

        public User getById(long id)
        {
            return _context.User.Where(u => u.UserId == id).First();
        }

        public async Task<UserInfoDto> getUserById(long userId)
        {
            var user = await _context.User
            .Include(u => u.GlobalRole)
            .FirstOrDefaultAsync(u => u.UserId == userId && u.deleted == false);

            if (user == null)
            {
                return null;
            }

            var userInfo = new UserInfoDto
            {
                FirstName = user.FirstName,
                LastName = user.LastName,
                Username = user.Username,
                Email = user.Email,
                GlobalRole = user.GlobalRole?.Name,
                picture = user.ProfilePhotoPath,
                numberOfActiveProject = await _context.ProjectRole.CountAsync(p => p.user.UserId == userId),
                currentTaskAssigned = await _context.UserTasks.CountAsync(p => p.UserId == userId),
                currentWorkload = await _context.UsersActivity.CountAsync(p => p.User.UserId == userId),
            };

            return userInfo;

        }
    }
}
