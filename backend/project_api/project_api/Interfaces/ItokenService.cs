using project_api.Models;

namespace project_api.Interfaces
{
    public interface ITokenService
    {
        public string GenerateToken(User user);

    }
}
