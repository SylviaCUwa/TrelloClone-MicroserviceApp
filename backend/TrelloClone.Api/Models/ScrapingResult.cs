namespace TrelloClone.Api.Models
{
 public class ScrapingResult
    {
        public List<string> Images { get; set; } = new();
        public int Count { get; set; }
        public string? Error { get; set; }

        }   
        
}