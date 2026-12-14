using Hango.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace Hango.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VocabulariesController : ControllerBase
{
    private readonly SqlServerService _sql;

    public VocabulariesController(SqlServerService sql)
    {
        _sql = sql;
    }

    /// <summary>
    /// Tra cứu danh sách từ vựng tiếng Hàn theo cấp độ TOPIK hoặc từ khóa tìm kiếm trực tiếp từ SQL Server.
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetVocabularies([FromQuery] string? topikLevel, [FromQuery] string? search, [FromQuery] int limit = 50)
    {
        var safeLimit = Math.Clamp(limit, 1, 200);
        var items = new List<object>();

        await using var conn = _sql.CreateConnection();
        await conn.OpenAsync();

        var query = $@"
            SELECT TOP ({safeLimit})
                VocabId, VocabCode, KoreanWord, Romanization, VietnameseMeaning,
                PartOfSpeech, TopikLevel, ExampleSentenceKo, ExampleSentenceVi
            FROM dbo.Vocabulary
            WHERE Status = 'Published'
              AND (@Topik IS NULL OR TopikLevel = @Topik)
              AND (@Search IS NULL OR KoreanWord LIKE @Search OR VietnameseMeaning LIKE @Search)
            ORDER BY VocabId ASC";

        await using var cmd = new SqlCommand(query, conn);
        cmd.Parameters.AddWithValue("@Topik", string.IsNullOrWhiteSpace(topikLevel) ? DBNull.Value : topikLevel.Trim());
        cmd.Parameters.AddWithValue("@Search", string.IsNullOrWhiteSpace(search) ? DBNull.Value : $"%{search.Trim()}%");

        await using var reader = await cmd.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            items.Add(new
            {
                vocabId = reader.GetInt32(0),
                vocabCode = reader.IsDBNull(1) ? "" : reader.GetString(1),
                ko = reader.GetString(2),
                roman = reader.IsDBNull(3) ? "" : reader.GetString(3),
                meaning = reader.IsDBNull(4) ? "" : reader.GetString(4),
                pos = reader.IsDBNull(5) ? "" : reader.GetString(5),
                topikLevel = reader.IsDBNull(6) ? "" : reader.GetString(6),
                exKo = reader.IsDBNull(7) ? "" : reader.GetString(7),
                exVi = reader.IsDBNull(8) ? "" : reader.GetString(8)
            });
        }

        return Ok(new
        {
            success = true,
            engine = "CSharp-ASPNET-Core-WebAPI",
            count = items.Count,
            data = items
        });
    }
}
