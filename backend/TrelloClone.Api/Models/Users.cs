using Microsoft.AspNetCore.Identity;

namespace TrelloClone.Api.Models
{
    public class ApplicationUser : IdentityUser
    {
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public ICollection<Board> Boards { get; set; } = new List<Board>();
        //one to many an application user can have many boards
    }
}