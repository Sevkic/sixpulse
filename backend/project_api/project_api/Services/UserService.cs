using AutoMapper;
using project_api.dto;
using project_api.Interfaces.RepositoryInterface;
using project_api.Interfaces.ServiceInterface;
using project_api.Models;
using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using project_api.dto.User;

namespace project_api.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IGlobalRoleRepository _globalRoleRepository;
        private readonly IMapper mapper;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly ILogger<UserService> _logger;
        private readonly IAttachmentService _attachmentService;

        public UserService(
            IUserRepository userRepository,
            IGlobalRoleRepository globalRoleRepository,
            IMapper mapper,
            IHttpContextAccessor httpContextAccessor,
            ILogger<UserService> logger,
            IAttachmentService attachmentService
            )
        {
            _userRepository = userRepository;
            _globalRoleRepository = globalRoleRepository;
            this.mapper = mapper;
            _httpContextAccessor = httpContextAccessor;
            _logger = logger;
            _attachmentService = attachmentService;
        }
        
        
        public IActionResult getImage(string url)
        {
            var bytes = System.IO.File.ReadAllBytes(url);
            var filename = Path.GetFileName(url);
            switch (Path.GetExtension(filename))
            {
                case ".png":
                    return new FileStreamResult(new MemoryStream(bytes), "image/png");
                case ".pdf":
                    return new FileStreamResult(new MemoryStream(bytes), "application/pdf");
                case ".jpg":
                case ".jpeg":
                    return new FileStreamResult(new MemoryStream(bytes), "image/jpeg");
                case ".doc":
                    return new FileStreamResult(new MemoryStream(bytes), "application/msword");
                case ".docx":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
                case ".xls":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.ms-excel");
                case ".xlsx":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                case ".ppt":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.ms-powerpoint");
                case ".pptx":
                    return new FileStreamResult(new MemoryStream(bytes), "application/vnd.openxmlformats-officedocument.presentationml.presentation");
                case ".xml":
                    return new FileStreamResult(new MemoryStream(bytes), "application/xml");
                case ".txt":
                    return new FileStreamResult(new MemoryStream(bytes), "text/plain");
                default:
                    return new FileStreamResult(new MemoryStream(bytes), "application/octet-stream") { FileDownloadName = filename };
            }

        }


        public void setUserProfilePicture(string url)
        {
            string username = _httpContextAccessor.HttpContext.User.FindFirstValue(ClaimTypes.Name);

            User? user = _userRepository.GetByUsername(username).Result;

            if (user != null)
            {
                this._userRepository.setUserProfilePicture(user, url);
            }
        }


        public async Task<User> Authenticate(string username, string password)
        {
            _logger.LogInformation($"Authenticating User: {username}");

            var user = await _userRepository.GetByUsername(username, password);


            if (user != null && BCrypt.Net.BCrypt.Verify(password, user.Password))
            {
                _logger.LogInformation($"User authenticated successfully: {username}");
                return user; 
            }

            _logger.LogWarning($"Authentication failed for User: {username}");
            return null;
        }

        public async Task<User> RegisterUserAsync(User user)
        {
            _logger.LogInformation($"Registering User: {user.Username}");

            try
            {
                var registeredUser = await _userRepository.Add(user);
                _logger.LogInformation($"User registered successfully: {user.Username}");
                return registeredUser;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error registering User: {user.Username}");
                throw;
            }

        }

        public async Task<GlobalRole> GetGlobal(long roleId)
        {
            _logger.LogInformation($"Retrieving global role: {roleId}");

            try
            {
                var role = await _globalRoleRepository.GetById(roleId);
                _logger.LogInformation($"Global role retrieved: {roleId}");
                return role;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error retrieving global role: {roleId}");
                throw;
            }
        }

        public UserDetailsDTO GetUserDetails()
        {
            string username = _httpContextAccessor.HttpContext.User.FindFirstValue(ClaimTypes.Name);

            User? user = _userRepository.GetByUsername(username).Result;
            if (user != null)
            {
                UserDetailsDTO userDTO = mapper.Map<UserDetailsDTO>(user);
                string globalRole = _globalRoleRepository.GetById(user.GlobalRoleId).Result.Name;
                userDTO.GlobalRole = globalRole;
                Attachment userAttachment = _attachmentService.GetAttachmentsForEntity(user.UserId, EntityAttachmentType.User).FirstOrDefault();
                if (userAttachment != null)
                {
                    userDTO.attachment = userAttachment;
                }
                return userDTO;
            }
            else
            {
                return null;
            }
        }

        public void UpdateUserInfo(UserDetailsDTO userDetailsDTO)
        {
            User? user = _userRepository.GetByUsername(userDetailsDTO.Username).Result;
            user = mapper.Map<UserDetailsDTO, User>(userDetailsDTO, user);
            _userRepository.UpdateUser(user);
        }
        public async Task<bool> ChangeUserPassword(string username, string newPassword)
        {
            _logger.LogInformation($"Changing password for User: {username}");

            var user = await _userRepository.GetByUsername(username);

            if (user == null)
            {
                _logger.LogWarning($"Password change failed. User {username} not found.");
                return false;
            }

            user.Password = newPassword;
            _userRepository.UpdateUser(user);

            _logger.LogInformation($"Password changed successfully for User: {username}");
            return true;
        }

        public User getUserByUsername(string username)
        {
            User user = _userRepository.GetByUsername(username).Result;
            return user;
        }

        public List<User> GetAllUsers(string? filterQuery = null, int pageNumber = 1, int pageSize = 1000)
        {
            return _userRepository.GetAllUsers(filterQuery,pageNumber,pageSize);
        }

        public List<User> GetUsersNotOnProject(long projectId)
        {
            return _userRepository.GetUsersNotOnProject(projectId);
        }

        public List<User> GetUsersNotOnTask(long projectId, long taskId)
        {
            return _userRepository.GetUsersNotOnTask(projectId,taskId);
        }

        public List<User> getAllProjectManagers()
        {
            return _userRepository.getAllProjectManagers();
        }

        public bool deleteUser(long userId)
        {
            return _userRepository.deleteUser(userId);
        }

        public Task<int> numberOfUsers()
        {
            return _userRepository.numberOfUsers();
        }

        public User getById(long id)
        {
            return _userRepository.getById(id);
        }

        public long GetUserGlobalRole()
        {
            string username = _httpContextAccessor.HttpContext.User.FindFirstValue(ClaimTypes.Name);

            User? user = _userRepository.GetByUsername(username).Result;
            if (user != null)
            {
                return user.GlobalRoleId;
            }
            else
            {
                return 0;
            }
        }

        public long GetUserId()
        {
            string username = _httpContextAccessor.HttpContext.User.FindFirstValue(ClaimTypes.Name);

            User? user = _userRepository.GetByUsername(username).Result;
            if (user != null)
            {
                return user.UserId;
            }
            else
            {
                return 0;
            }
        }

        public Task<UserInfoDto> getUserById(long userId)
        {
            return _userRepository.getUserById(userId);
        }
    }
}
