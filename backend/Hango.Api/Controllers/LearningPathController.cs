using Hango.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace Hango.Api.Controllers;

[ApiController]
[Route("api/learning-path")]
public class LearningPathController : ControllerBase
{
    private readonly SqlServerService _sql;

    public LearningPathController(SqlServerService sql)
    {
        _sql = sql;
    }

    /// <summary>
    /// Lấy tổng quan 7 chặng lộ trình học tiếng Hàn từ SQL Server (HangoDatasetDB).
    /// </summary>
    [HttpGet("summary")]
    public async Task<IActionResult> GetSummary()
    {
        var stages = new List<object>();
        await using var conn = _sql.CreateConnection();
        await conn.OpenAsync();

        const string query = @"
            SELECT
                lv.LevelId,
                lv.DisplayOrder,
                lv.BadgeText,
                lv.Title,
                COUNT(DISTINCT ls.LessonId) AS LessonsCount,
                COUNT(DISTINCT lvac.VocabId) AS UniqueVocabCount
            FROM dbo.LearningLevels lv
            LEFT JOIN dbo.Lessons ls ON ls.LevelId = lv.LevelId AND ls.Status = 'Published'
            LEFT JOIN dbo.LessonVocabulary lvac ON lvac.LessonId = ls.LessonId
            GROUP BY lv.LevelId, lv.DisplayOrder, lv.BadgeText, lv.Title
            ORDER BY lv.DisplayOrder ASC";

        await using var cmd = new SqlCommand(query, conn);
        await using var reader = await cmd.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            stages.Add(new
            {
                levelId = reader.GetInt32(0),
                displayOrder = reader.GetInt32(1),
                badgeText = reader.GetString(2),
                title = reader.GetString(3),
                lessonsCount = reader.GetInt32(4),
                uniqueVocabCount = reader.GetInt32(5)
            });
        }

        return Ok(new
        {
            success = true,
            engine = "CSharp-ASPNET-Core-WebAPI",
            dataSource = "SQL-Server-HangoDatasetDB",
            totalStages = stages.Count,
            stages
        });
    }
}
