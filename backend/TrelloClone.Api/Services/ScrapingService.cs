using TrelloClone.Api.Models;
using System.Text.Json;

namespace TrelloClone.Api.Services
{
    public interface IScrapingService
    {
        Task<ScrapingResult> GetTrelloImagesAsync();
        Task<bool> IsScrapingServiceHealthyAsync();
    }

    public class ScrapingService : IScrapingService
    {
        private readonly HttpClient _httpClient;
        private readonly ILogger<ScrapingService> _logger;
        private readonly string _scrapingServiceUrl;

        public ScrapingService(
            HttpClient httpClient,
            ILogger<ScrapingService> logger,
            IConfiguration configuration)
        {
            _httpClient = httpClient;
            _logger = logger;
            _scrapingServiceUrl = configuration["ScrapingService:BaseUrl"]
                ?? "http://localhost:5001";
        }

        public async Task<ScrapingResult> GetTrelloImagesAsync()
        {
            try
            {
                _logger.LogInformation("Calling scraping service at {Url}", _scrapingServiceUrl);

                var response = await _httpClient.GetAsync($"{_scrapingServiceUrl}/scrape");

                if (!response.IsSuccessStatusCode)
                {
                    _logger.LogError("Scraping service returned {StatusCode}", response.StatusCode);
                    return new ScrapingResult { Error = "Scraping service unavailable" };
                }

                var content = await response.Content.ReadAsStringAsync();
                var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
                var result = JsonSerializer.Deserialize<ScrapingResult>(content, options);

                return result ?? new ScrapingResult { Error = "Invalid response format" };
            }
            catch (HttpRequestException ex)
            {
                _logger.LogError(ex, "Network error calling scraping service");
                return new ScrapingResult { Error = "Network error" };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error in scraping service");
                return new ScrapingResult { Error = "Unexpected error" };
            }
        }

        public async Task<bool> IsScrapingServiceHealthyAsync()
        {
            try
            {
                var response = await _httpClient.GetAsync($"{_scrapingServiceUrl}/health");
                return response.IsSuccessStatusCode;
            }
            catch
            {
                return false;
            }
        }
    }
}
