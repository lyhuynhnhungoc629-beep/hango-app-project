namespace Hango.Api.Services;

public record SrsCalculateRequest(
    string VocabId,
    string Rating, // "forgot" | "hard" | "remember"
    int? SoLanLap,
    double? HeSoGhiNho,
    int? KhoangCachNgay
);

public record SrsCalculateResponse(
    string VocabId,
    int KhoangCachNgay,
    string NgayOnTiepTheo,
    string NgayOnTiepTheoHienThi,
    int SoLanLap,
    double HeSoGhiNho,
    string MucDoNho,
    string NgayOnGanNhat,
    string Engine
);

/// <summary>
/// Thuật toán lặp lại ngắt quãng SM-2 (Spaced Repetition System) triển khai trên C# ASP.NET Core.
/// </summary>
public class SrsAlgorithmService
{
    public SrsCalculateResponse Calculate(SrsCalculateRequest req)
    {
        var rating = (req.Rating ?? "remember").Trim().ToLowerInvariant();
        var prevReps = req.SoLanLap ?? 0;
        var prevEf = req.HeSoGhiNho ?? 2.5;
        var prevInterval = req.KhoangCachNgay ?? 0;

        int nextReps;
        int nextInterval;
        double nextEf;

        if (rating == "forgot")
        {
            nextReps = 0;
            nextInterval = 1;
            nextEf = Math.Max(1.3, Math.Round(prevEf - 0.2, 2));
        }
        else if (rating == "hard")
        {
            nextReps = prevReps + 1;
            nextInterval = prevInterval <= 1 ? 2 : Math.Max(2, (int)Math.Round(prevInterval * 1.2));
            nextEf = Math.Max(1.3, Math.Round(prevEf - 0.15, 2));
        }
        else
        {
            rating = "remember";
            nextReps = prevReps + 1;
            nextInterval = nextReps switch
            {
                1 => 1,
                2 => 6,
                _ => Math.Max(6, (int)Math.Round(Math.Max(1, prevInterval) * prevEf))
            };
            nextEf = Math.Round(prevEf + 0.1, 2);
        }

        var now = DateTime.UtcNow.AddHours(7); // UTC+7 (Việt Nam)
        var nextDate = now.AddDays(nextInterval);

        return new SrsCalculateResponse(
            VocabId: req.VocabId,
            KhoangCachNgay: nextInterval,
            NgayOnTiepTheo: nextDate.ToString("yyyy-MM-ddTHH:mm:ss.fffZ"),
            NgayOnTiepTheoHienThi: nextDate.ToString("dd/MM/yyyy"),
            SoLanLap: nextReps,
            HeSoGhiNho: nextEf,
            MucDoNho: rating,
            NgayOnGanNhat: now.ToString("yyyy-MM-ddTHH:mm:ss.fffZ"),
            Engine: "CSharp-ASPNET-Core-SM2"
        );
    }
}
