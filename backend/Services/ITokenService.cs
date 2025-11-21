using Kanban.Api.Models;

namespace Kanban.Api.Services;

public interface ITokenService
{
    string GenerateToken(User user);
}

