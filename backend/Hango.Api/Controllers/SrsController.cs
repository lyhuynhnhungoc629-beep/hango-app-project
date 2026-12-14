using Hango.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Hango.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SrsController : ControllerBase
{
    private readonly SrsAlgorithmService _srs;

    public SrsController(SrsAlgorithmService srs)
    {
        _srs = srs;
    }

    /// <summary>
    /// Tính lịch ôn tập SRS (SM-2) trả về KhoangCachNgay và NgayOnTiepTheo.
    /// </summary>
    [HttpPost("calculate")]
    public IActionResult Calculate([FromBody] SrsCalculateRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.VocabId))
        {
            return BadRequest(new { success = false, error = "Thiếu vocabId." });
        }

        var result = _srs.Calculate(request);
        return Ok(new
        {
            success = true,
            data = result
        });
    }
}
