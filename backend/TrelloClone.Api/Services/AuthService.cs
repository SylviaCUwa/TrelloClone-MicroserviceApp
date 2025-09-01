using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using TrelloClone.Api.DTOs;
using TrelloClone.Api.Models;

namespace TrelloClone.Api.Services
{
    public interface IAuthService
    {
        Task<ApiResponseDto<AuthResponseDto?>> RegisterAsync(RegisterDto registerDto);
        Task<ApiResponseDto<AuthResponseDto?>> LoginAsync(LoginDto loginDto);
        Task<ApiResponseDto<string?>> ForgotPasswordAsync(ForgotPasswordDto forgotPasswordDto);
        Task<ApiResponseDto<bool>> ResetPasswordAsync(ResetPasswordDto resetPasswordDto);
    }

    public class AuthService : IAuthService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _configuration;
        private readonly ILogger<AuthService> _logger;

        public AuthService(
            UserManager<ApplicationUser> userManager,
            IConfiguration configuration,
            ILogger<AuthService> logger)
        {
            _userManager = userManager;
            _configuration = configuration;
            _logger = logger;
        }

        public async Task<ApiResponseDto<AuthResponseDto?>> RegisterAsync(RegisterDto registerDto)
        {
            var existingUser = await _userManager.FindByEmailAsync(registerDto.Email);
            if (existingUser != null)
            {
                return new ApiResponseDto<AuthResponseDto?>(false, "User already exists", null);
            }

            var user = new ApplicationUser
            {
                UserName = registerDto.Email,
                Email = registerDto.Email,
                FirstName = registerDto.FirstName,
                LastName = registerDto.LastName,
                EmailConfirmed = true // no email verification, mark confirmed
            };

            var result = await _userManager.CreateAsync(user, registerDto.Password);

            if (!result.Succeeded)
            {
                var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                return new ApiResponseDto<AuthResponseDto?>(false, errors, null);
            }

            await _userManager.AddToRoleAsync(user, "User");

            var token = GenerateJwtToken(user);
            var authResponse = new AuthResponseDto(token, user.Email!, user.FirstName!, user.LastName!);

            return new ApiResponseDto<AuthResponseDto?>(true, "Registration successful", authResponse);
        }

        public async Task<ApiResponseDto<AuthResponseDto?>> LoginAsync(LoginDto loginDto)
        {
            var user = await _userManager.FindByEmailAsync(loginDto.Email);
            if (user == null)
            {
                return new ApiResponseDto<AuthResponseDto?>(false, "Invalid email or password", null);
            }

            if (await _userManager.CheckPasswordAsync(user, loginDto.Password))
            {
                var token = GenerateJwtToken(user);
                var authResponse = new AuthResponseDto(token, user.Email!, user.FirstName!, user.LastName!);
                return new ApiResponseDto<AuthResponseDto?>(true, "Login successful", authResponse);
            }

            return new ApiResponseDto<AuthResponseDto?>(false, "Invalid email or password", null);
        }

        private string GenerateJwtToken(ApplicationUser user)
        {
            var jwtSettings = _configuration.GetSection("JwtSettings");
            var key = Encoding.ASCII.GetBytes(jwtSettings["Secret"]!);

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim(ClaimTypes.Email, user.Email!),
                new Claim(ClaimTypes.Name, $"{user.FirstName} {user.LastName}")
            };

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddDays(7),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key),
                    SecurityAlgorithms.HmacSha256Signature)
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        public async Task<ApiResponseDto<string?>> ForgotPasswordAsync(ForgotPasswordDto forgotPasswordDto)
        {
            var user = await _userManager.FindByEmailAsync(forgotPasswordDto.Email);

            if (user == null)
            {
                return new ApiResponseDto<string?>(false, "User not found", null);
            }

            // Generate password reset token (return it instead of emailing)
            var resetToken = await _userManager.GeneratePasswordResetTokenAsync(user);
            var encodedToken = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(resetToken));

            return new ApiResponseDto<string?>(true, "Password reset token generated", encodedToken);
        }

        public async Task<ApiResponseDto<bool>> ResetPasswordAsync(ResetPasswordDto resetPasswordDto)
        {
            var user = await _userManager.FindByEmailAsync(resetPasswordDto.Email);
            if (user == null)
            {
                return new ApiResponseDto<bool>(false, "User not found", false);
            }

            var decodedToken = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(resetPasswordDto.Token));

            var result = await _userManager.ResetPasswordAsync(user, decodedToken, resetPasswordDto.NewPassword);

            if (result.Succeeded)
            {
                return new ApiResponseDto<bool>(true, "Password has been reset successfully", true);
            }

            var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            return new ApiResponseDto<bool>(false, errors, false);
        }
    }
}
