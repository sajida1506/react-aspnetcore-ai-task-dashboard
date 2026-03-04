using Microsoft.AspNetCore.Mvc;
using FocusFlowMVC.Models;
using FocusFlowMVC.Services;

namespace FocusFlowMVC.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BrainDumpController : ControllerBase
    {
        private readonly IBrainDumpService _brainDumpService;

        public BrainDumpController(IBrainDumpService brainDumpService)
        {
            _brainDumpService = brainDumpService;
        }

        [HttpPost("generate")]
        public async Task<IActionResult> Generate([FromBody] BrainDumpRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Content))
                return BadRequest("Content cannot be empty.");

            // Call the new async method
            var tasks = await _brainDumpService.GenerateTasksAsync(request.Content);

            return Ok(tasks);
        }
    }
}