namespace TrelloClone.Api.Models
{
    public class Card
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }

        public int Position { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public int ListId { get; set; }
        public BoardList List { get; set; } = null!;
        //                "cards": [
        // //         { "id": 100, "title": "Design Logo", "description": "Create a logo", "boardListId": 10 },
        // //         { "id": 101, "title": "Write Docs", "description": "Draft documentation", "boardListId": 10 }
    }
}

//   "title": "Project Launch",
//   "description": "Tasks for launching the new project",
//   "createdAt": "2025-08-25T12:00:00Z",
//   "userId": "user123",
//   "lists": [
//     {
//       "id": 10,
//       "title": "To Do",
//       "boardId": 1,
//       "cards": [
//         { "id": 100, "title": "Design Logo", "description": "Create a logo", "boardListId": 10 },
//         { "id": 101, "title": "Write Docs", "description": "Draft documentation", "boardListId": 10 }
//       ]
//     },
//     {
//       "id": 11,
//       "title": "In Progress",
//       "boardId": 1,
//       "cards": [
//         { "id": 102, "title": "Develop API", "description": "Build backend API", "boardListId": 11 }
//       ]
//     },
//     {
//       "id": 12,
//       "title": "Done",
//       "boardId": 1,
//       "cards": [
//         { "id": 103, "title": "Setup Repo", "description": "Initialize GitHub repo", "boardListId": 12 }
//       ]
//     }
//   ]
// }