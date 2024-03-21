using project_api.Models;

namespace project_api.Interfaces.ServiceInterface
{
    public interface ITokenService
    {
        public string GenerateToken(User user);

    }
}
