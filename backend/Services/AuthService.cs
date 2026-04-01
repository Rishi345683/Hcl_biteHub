using BiteHub.API.Data;
using BiteHub.API.Models;
using BiteHub.API.DTOs;
using System.Security.Cryptography;
using System.Text;

namespace BiteHub.API.Services
{
    public interface IAuthService
    {
        Task<AuthResponse> RegisterAsync(RegisterRequest request);
        Task<AuthResponse> LoginAsync(LoginRequest request);
    }

    public class AuthService : IAuthService
    {
        private readonly BiteHubDbContext _context;

        public AuthService(BiteHubDbContext context)
        {
            _context = context;
        }

        public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
        {
            // Validate input
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
            {
                return new AuthResponse
                {
                    Success = false,
                    Message = "Email and password are required"
                };
            }

            // Check if email already exists
            var existingUser = _context.Users.FirstOrDefault(u => u.Email == request.Email);
            if (existingUser != null)
            {
                return new AuthResponse
                {
                    Success = false,
                    Message = "Email already registered"
                };
            }

            // Create new user
            var user = new User
            {
                Name = request.Name,
                Email = request.Email,
                Password = HashPassword(request.Password)
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return new AuthResponse
            {
                Success = true,
                Message = "Registration successful",
                UserId = user.Id
            };
        }

        public Task<AuthResponse> LoginAsync(LoginRequest request)
        {
            // Find user by email
            var user = _context.Users.FirstOrDefault(u => u.Email == request.Email);
            if (user == null)
            {
                return Task.FromResult(new AuthResponse
                {
                    Success = false,
                    Message = "Invalid email or password"
                });
            }

            // Verify password
            if (!VerifyPassword(request.Password, user.Password))
            {
                return Task.FromResult(new AuthResponse
                {
                    Success = false,
                    Message = "Invalid email or password"
                });
            }

            return Task.FromResult(new AuthResponse
            {
                Success = true,
                Message = "Login successful",
                UserId = user.Id,
                Token = GenerateToken(user.Id.ToString())
            });
        }

        private string HashPassword(string password)
        {
            using (var sha256 = SHA256.Create())
            {
                var hashedBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
                return Convert.ToBase64String(hashedBytes);
            }
        }

        private bool VerifyPassword(string password, string hash)
        {
            var hashOfInput = HashPassword(password);
            return hashOfInput == hash;
        }

        private string GenerateToken(string userId)
        {
            // Simple token generation (in production, use JWT)
            return Convert.ToBase64String(Encoding.UTF8.GetBytes($"{userId}:{DateTime.UtcNow.Ticks}"));
        }
    }
}
