using System.IdentityModel.Tokens.Jwt;
using Kanban.Api.Data;
using Kanban.Api.DTOs;
using Kanban.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Kanban.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly PasswordHasher _hasher;
    private readonly ITokenService _tokenService;

    public AuthController(AppDbContext db, PasswordHasher hasher, ITokenService tokenService)
    {
        _db = db;
        _hasher = hasher;
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public async Task<ActionResult<LoginResponseDto>> Login(LoginRequestDto dto)
    {
        var user = await _db.Users.SingleOrDefaultAsync(u => u.Email == dto.Email);
        if (user == null || !_hasher.VerifyPassword(dto.Password, user.PasswordHash))
        {
            return Unauthorized("Credenciales inválidas.");
        }

        var token = _tokenService.GenerateToken(user);
        var handler = new JwtSecurityTokenHandler();
        var jwt = handler.ReadJwtToken(token);

        var exp = jwt.ValidTo;

        return new LoginResponseDto
        {
            Token = token,
            Email = user.Email,
            Role = user.Role.ToString(),
            ExpiresAt = exp
        };
    }
}

