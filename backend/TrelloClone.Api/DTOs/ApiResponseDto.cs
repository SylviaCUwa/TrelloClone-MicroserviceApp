namespace TrelloClone.Api.DTOs
{
    public record ApiResponseDto<T>(
        bool Success,
        string Message,
        T? Data
    );
}