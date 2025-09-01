namespace TrelloClone.Api.DTOs
{
    // Data Transfer Objects (DTOs) for user authentication and registration
    // They help in transferring data between client and server without exposing the internal models
    public record RegisterDto(
        string Email,
        string Password,
        string FirstName,
        string LastName
    );

    public record LoginDto(
        string Email,
        string Password
    );

    public record AuthResponseDto(
        string Token,
        string Email,
        string FirstName,
        string LastName
    );

    public record ForgotPasswordDto(string Email);

    public record ResetPasswordDto(
        string Email,
        string Token,
        string NewPassword
    );

    
}



