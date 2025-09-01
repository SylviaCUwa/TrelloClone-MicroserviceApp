using Microsoft.AspNetCore.Mvc;
using TrelloClone.Api.Services;
using TrelloClone.Api.Models;

namespace TrelloClone.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MaterialsController : ControllerBase
    {
        private readonly IScrapingService _scrapingService;
        private readonly ILogger<MaterialsController> _logger;

        public MaterialsController(
            IScrapingService scrapingService,
            ILogger<MaterialsController> logger)
        {
            _scrapingService = scrapingService;
            _logger = logger;
        }

        [HttpGet("images")]
        public async Task<ActionResult<ScrapingResult>> GetImages()
        {
            _logger.LogInformation("Getting scraped images");

            var result = await _scrapingService.GetTrelloImagesAsync();

            if (!string.IsNullOrEmpty(result.Error))
            {
                return StatusCode(500, result);
            }

            return Ok(result);
        }

        [HttpGet("health")]
        public async Task<ActionResult> CheckScrapingHealth()
        {
            var isHealthy = await _scrapingService.IsScrapingServiceHealthyAsync();

            if (isHealthy)
                return Ok(new { status = "healthy", service = "scraping" });
            else
                return StatusCode(503, new { status = "unhealthy", service = "scraping" });
        }
    }
}
