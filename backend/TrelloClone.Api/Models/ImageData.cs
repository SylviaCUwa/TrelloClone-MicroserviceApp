  namespace TrelloClone.Api.Models
  {
  public class ImageData
    {
        public string Url { get; set; } = string.Empty;
        public string Source { get; set; } = string.Empty;
        public DateTime ScrapedAt { get; set; } = DateTime.UtcNow;
    }
  }