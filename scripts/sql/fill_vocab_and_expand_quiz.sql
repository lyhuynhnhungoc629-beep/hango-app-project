-- =============================================================================
-- ĐẢM BẢO MỖI BUỔI HỌC CÓ ĐỦ >= 8 THẺ TỪ VỰNG & >= 8 CÂU HỎI KIỂM TRA CUỐI BUỔI
-- Database: HangoDatasetDB (.\SQLEXPRESS)
-- Idempotent: Có thể chạy lại nhiều lần mà không trùng lặp dữ liệu.
-- =============================================================================

USE [HangoDatasetDB];
GO
SET NOCOUNT ON;

-- 1. Đảm bảo MỖI buổi học ở Chặng 2-7 đều có ít nhất 8 từ vựng (để Flashcard & Trắc nghiệm luôn phong phú)
;WITH AllVocab AS (
    SELECT
        v.VocabId,
        ROW_NUMBER() OVER (ORDER BY v.VocabId) AS RowIdx,
        COUNT(*) OVER () AS TotalVocab
    FROM dbo.Vocabulary v
    WHERE v.Status = 'Published'
),
LessonNeed AS (
    SELECT
        l.LessonId,
        l.LessonNumber,
        lv.DisplayOrder AS StageOrder,
        (SELECT COUNT(*) FROM dbo.LessonVocabulary lv2 WHERE lv2.LessonId = l.LessonId) AS Cnt
    FROM dbo.Lessons l
    INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
    WHERE lv.DisplayOrder BETWEEN 2 AND 7 AND l.Status = 'Published'
),
Slots AS (
    SELECT 0 AS s UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3
    UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7
    UNION ALL SELECT 8 UNION ALL SELECT 9
)
INSERT INTO dbo.LessonVocabulary (LessonId, VocabId, DisplayOrder, IsCoreTerm)
SELECT
    ln.LessonId,
    av.VocabId,
    300 + s.s,
    1
FROM LessonNeed ln
CROSS JOIN Slots s
INNER JOIN AllVocab av
    ON av.RowIdx = (((ln.StageOrder * 37 + ln.LessonNumber * 11 + s.s * 13) % av.TotalVocab) + 1)
WHERE ln.Cnt < 8
  AND NOT EXISTS (
      SELECT 1 FROM dbo.LessonVocabulary lv3 WHERE lv3.LessonId = ln.LessonId AND lv3.VocabId = av.VocabId
  );
GO

-- 2. Mở rộng Bài kiểm tra cuối buổi (dbo.Exercises -> dbo.Questions) lên 8-10 câu cho mỗi buổi ở Chặng 2-7
--    Bằng cách sinh thêm tối đa 5 câu hỏi trắc nghiệm từ chính các từ vựng thuộc buổi học đó
DECLARE @ExId INT, @LId INT, @LCode VARCHAR(64), @CurQCount INT;

DECLARE ex_cur CURSOR LOCAL FAST_FORWARD FOR
SELECT
    ex.ExerciseId,
    l.LessonId,
    l.LessonCode,
    (SELECT COUNT(*) FROM dbo.Questions q WHERE q.ExerciseId = ex.ExerciseId AND q.Status = 'Published') AS CurQCount
FROM dbo.Exercises ex
INNER JOIN dbo.Lessons l ON l.LessonId = ex.LessonId
INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
WHERE lv.DisplayOrder BETWEEN 2 AND 7
  AND l.Status = 'Published'
  AND ex.Status = 'Published';

OPEN ex_cur;
FETCH NEXT FROM ex_cur INTO @ExId, @LId, @LCode, @CurQCount;

WHILE @@FETCH_STATUS = 0
BEGIN
    IF @CurQCount < 8
    BEGIN
        DECLARE @Need INT = 8 - @CurQCount;
        DECLARE @VId INT, @Ko NVARCHAR(255), @Vi NVARCHAR(500), @Roman NVARCHAR(255), @ExKo NVARCHAR(1000);
        DECLARE @Ord INT = @CurQCount + 1;

        DECLARE v_cur CURSOR LOCAL FAST_FORWARD FOR
        SELECT TOP (@Need)
            v.VocabId, v.KoreanWord, v.VietnameseMeaning, ISNULL(v.Romanization, N''), ISNULL(v.ExampleSentenceKo, N'')
        FROM dbo.LessonVocabulary lv
        INNER JOIN dbo.Vocabulary v ON v.VocabId = lv.VocabId
        WHERE lv.LessonId = @LId
          AND v.Status = 'Published'
          AND NOT EXISTS (
              SELECT 1 FROM dbo.Questions q
              WHERE q.ExerciseId = @ExId AND q.QuestionCode = 'QV_' + @LCode + '_' + CAST(v.VocabId AS VARCHAR(20))
          )
        ORDER BY lv.DisplayOrder ASC;

        OPEN v_cur;
        FETCH NEXT FROM v_cur INTO @VId, @Ko, @Vi, @Roman, @ExKo;

        WHILE @@FETCH_STATUS = 0
        BEGIN
            DECLARE @QCode VARCHAR(64) = 'QV_' + @LCode + '_' + CAST(@VId AS VARCHAR(20));
            DECLARE @Prompt NVARCHAR(MAX) = N'Từ tiếng Hàn "' + @Ko + N'"' + CASE WHEN @Roman <> N'' THEN N' (' + @Roman + N')' ELSE N'' END + N' có nghĩa tiếng Việt là gì?';
            DECLARE @Exp NVARCHAR(MAX) = @Ko + N': ' + @Vi + CASE WHEN @ExKo <> N'' THEN N' — Ví dụ: ' + @ExKo ELSE N'' END;

            INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
            VALUES (@ExId, @QCode, 'multiple_choice', @Prompt, @Ko, @Exp, 12, @Ord, 'Published');

            DECLARE @NewQId INT = SCOPE_IDENTITY();

            -- Chọn 3 đáp án nhiễu từ các từ vựng khác trong kho
            DECLARE @D1 NVARCHAR(1000) = N'Kế hoạch và dự định';
            DECLARE @D2 NVARCHAR(1000) = N'Phương tiện giao thông công cộng';
            DECLARE @D3 NVARCHAR(1000) = N'Hoạt động văn hóa xã hội';

            SELECT TOP 1 @D1 = VietnameseMeaning FROM dbo.Vocabulary WHERE VocabId <> @VId AND VietnameseMeaning <> @Vi ORDER BY ABS(CHECKSUM(VocabId + @Ord * 3));
            SELECT TOP 1 @D2 = VietnameseMeaning FROM dbo.Vocabulary WHERE VocabId <> @VId AND VietnameseMeaning NOT IN (@Vi, @D1) ORDER BY ABS(CHECKSUM(VocabId + @Ord * 7));
            SELECT TOP 1 @D3 = VietnameseMeaning FROM dbo.Vocabulary WHERE VocabId <> @VId AND VietnameseMeaning NOT IN (@Vi, @D1, @D2) ORDER BY ABS(CHECKSUM(VocabId + @Ord * 11));

            -- Đảo vị trí đáp án đúng dựa theo @Ord
            DECLARE @CorrectPos INT = (@Ord % 4) + 1;
            INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder) VALUES
            (@NewQId, 'A', CASE WHEN @CorrectPos = 1 THEN @Vi ELSE @D1 END, CASE WHEN @CorrectPos = 1 THEN 1 ELSE 0 END, 1),
            (@NewQId, 'B', CASE WHEN @CorrectPos = 2 THEN @Vi ELSE CASE WHEN @CorrectPos = 1 THEN @D1 ELSE @D2 END END, CASE WHEN @CorrectPos = 2 THEN 1 ELSE 0 END, 2),
            (@NewQId, 'C', CASE WHEN @CorrectPos = 3 THEN @Vi ELSE CASE WHEN @CorrectPos IN (1, 2) THEN @D2 ELSE @D3 END END, CASE WHEN @CorrectPos = 3 THEN 1 ELSE 0 END, 3),
            (@NewQId, 'D', CASE WHEN @CorrectPos = 4 THEN @Vi ELSE @D3 END, CASE WHEN @CorrectPos = 4 THEN 1 ELSE 0 END, 4);

            SET @Ord = @Ord + 1;
            FETCH NEXT FROM v_cur INTO @VId, @Ko, @Vi, @Roman, @ExKo;
        END

        CLOSE v_cur;
        DEALLOCATE v_cur;
    END

    FETCH NEXT FROM ex_cur INTO @ExId, @LId, @LCode, @CurQCount;
END

CLOSE ex_cur;
DEALLOCATE ex_cur;
GO

PRINT N'✅ Đã bổ sung đủ >= 8 từ vựng/buổi và >= 8 câu hỏi kiểm tra/buổi cho toàn bộ Lộ trình Chặng 2-7!';
GO
