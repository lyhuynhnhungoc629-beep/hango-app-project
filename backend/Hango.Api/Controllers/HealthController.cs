using Hango.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace Hango.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    private readonly SqlServerService _sql;

    public HealthController(SqlServerService sql)
    {
        _sql = sql;
    }

    [HttpGet]
    public async Task<IActionResult> GetHealth()
    {
        try
        {
            await using var conn = _sql.CreateConnection();
            await conn.OpenAsync();
            await using var cmd = new SqlCommand(
                "SELECT (SELECT COUNT(*) FROM dbo.LearningLevels) AS Levels, (SELECT COUNT(*) FROM dbo.Lessons WHERE Status='Published') AS Lessons, (SELECT COUNT(*) FROM dbo.Vocabulary WHERE Status='Published') AS Vocabularies",
                conn);
            await using var reader = await cmd.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return Ok(new
                {
                    status = "healthy",
                    service = "HANGO Core API (C# ASP.NET Core 10)",
                    database = "SQL Server (HangoDatasetDB)",
                    counts = new
                    {
                        levels = reader.GetInt32(0),
                        lessons = reader.GetInt32(1),
                        vocabularies = reader.GetInt32(2)
                    }
                });
            }
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { status = "degraded", error = ex.Message });
        }

        return Ok(new { status = "healthy", service = "HANGO Core API (C# ASP.NET Core)" });
    }
}
