namespace TrelloClone.Api.Models
{
    public class Board
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        //UserId and User work together
        //userid is a foreign key (string) that stores the ID of the user who owns the board.ApplicationUser User is a navigation property that references the actual user object.
        //UserId holds the key,
        //User gives you the full user details.
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser User { get; set; } = null!;
        public ICollection<BoardList> Lists { get; set; } = new List<BoardList>();
        //one to many a board can have many lists
    }
}