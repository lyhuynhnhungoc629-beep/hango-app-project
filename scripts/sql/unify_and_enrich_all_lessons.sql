-- =============================================================================
-- ĐỒNG BỘ 6 BƯỚC HỌC CHO CÁC BUỔI ĐẦU CHẶNG 2-7 & LÀM GIÀU KIẾN THỨC MỖI BUỔI
-- Database: HangoDatasetDB (.\SQLEXPRESS)
-- =============================================================================

USE [HangoDatasetDB];
GO
SET NOCOUNT ON;

-- -----------------------------------------------------------------------------
-- PHẦN 1: Đồng bộ hoạt động (LessonActivities) của các buổi Chặng 2-7 về chuẩn 6 bước
-- -----------------------------------------------------------------------------
;WITH TargetLessons AS (
    SELECT l.LessonId, l.LessonCode, l.LessonNumber,
           (SELECT TOP 1 ex.ExerciseId FROM dbo.Exercises ex WHERE ex.LessonId = l.LessonId ORDER BY ex.DisplayOrder ASC) AS DefaultExId
    FROM dbo.Lessons l
    INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
    WHERE lv.DisplayOrder BETWEEN 2 AND 7
      AND l.Status = 'Published'
)
-- Chuẩn hóa tên & loại các bước cũ nếu đang dùng nhãn cũ ('Lý thuyết & Ngữ pháp trọng tâm', 'Phân tích cấu trúc & Câu mẫu', ...)
UPDATE act
SET
    act.ActivityType = CASE
        WHEN act.Title LIKE N'%Lý thuyết%' OR act.ActivityType = 'theory' THEN 'theory'
        WHEN act.Title LIKE N'%Phân tích%' OR act.ActivityType = 'grammar' THEN 'practice_quiz'
        WHEN act.Title LIKE N'%Bài kiểm tra%' OR act.ActivityType = 'final_test' THEN 'final_test'
        ELSE act.ActivityType
    END,
    act.Title = CASE
        WHEN act.ActivityType = 'warmup_quiz' THEN N'Kiểm tra đầu buổi'
        WHEN act.Title LIKE N'%Lý thuyết%' OR act.ActivityType = 'theory' THEN N'Học'
        WHEN act.ActivityType = 'flashcard' THEN N'Flashcard'
        WHEN act.Title LIKE N'%Phân tích%' OR act.ActivityType = 'practice_quiz' OR act.ActivityType = 'grammar' THEN N'Trắc nghiệm'
        WHEN act.ActivityType = 'writing_sheet' THEN N'File viết'
        WHEN act.Title LIKE N'%Bài kiểm tra%' OR act.ActivityType = 'final_test' THEN N'Bài kiểm tra'
        ELSE act.Title
    END
FROM dbo.LessonActivities act
INNER JOIN TargetLessons tl ON tl.LessonId = act.LessonId;
GO

-- Chèn bổ sung những bước còn thiếu trong bộ 6 bước chuẩn cho các buổi ở Chặng 2-7
DECLARE @LId INT, @LCode VARCHAR(64), @LNum INT, @ExId INT;

DECLARE cur CURSOR LOCAL FAST_FORWARD FOR
SELECT l.LessonId, l.LessonCode, l.LessonNumber,
       (SELECT TOP 1 ex.ExerciseId FROM dbo.Exercises ex WHERE ex.LessonId = l.LessonId ORDER BY ex.DisplayOrder ASC)
FROM dbo.Lessons l
INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
WHERE lv.DisplayOrder BETWEEN 2 AND 7 AND l.Status = 'Published';

OPEN cur;
FETCH NEXT FROM cur INTO @LId, @LCode, @LNum, @ExId;

WHILE @@FETCH_STATUS = 0
BEGIN
    IF @LNum >= 2 AND NOT EXISTS (SELECT 1 FROM dbo.LessonActivities WHERE LessonId = @LId AND ActivityType = 'warmup_quiz')
        INSERT INTO dbo.LessonActivities (LessonId, ActivityCode, ActivityType, Title, Description, IsRequired, ExerciseId, DisplayOrder, XpReward, Status)
        VALUES (@LId, 'ACT_' + @LCode + '_U1', 'warmup_quiz', N'Kiểm tra đầu buổi', N'Ôn tập nhanh kiến thức buổi trước', 1, NULL, 1, 10, 'Published');

    IF NOT EXISTS (SELECT 1 FROM dbo.LessonActivities WHERE LessonId = @LId AND ActivityType = 'theory')
        INSERT INTO dbo.LessonActivities (LessonId, ActivityCode, ActivityType, Title, Description, IsRequired, ExerciseId, DisplayOrder, XpReward, Status)
        VALUES (@LId, 'ACT_' + @LCode + '_U2', 'theory', N'Học', N'Học từ vựng & ngữ pháp trọng tâm', 1, NULL, 2, 15, 'Published');

    IF NOT EXISTS (SELECT 1 FROM dbo.LessonActivities WHERE LessonId = @LId AND ActivityType = 'flashcard')
        INSERT INTO dbo.LessonActivities (LessonId, ActivityCode, ActivityType, Title, Description, IsRequired, ExerciseId, DisplayOrder, XpReward, Status)
        VALUES (@LId, 'ACT_' + @LCode + '_U3', 'flashcard', N'Flashcard', N'Ghi nhớ qua thẻ lật 2 mặt', 1, NULL, 3, 15, 'Published');

    IF NOT EXISTS (SELECT 1 FROM dbo.LessonActivities WHERE LessonId = @LId AND ActivityType = 'practice_quiz')
        INSERT INTO dbo.LessonActivities (LessonId, ActivityCode, ActivityType, Title, Description, IsRequired, ExerciseId, DisplayOrder, XpReward, Status)
        VALUES (@LId, 'ACT_' + @LCode + '_U4', 'practice_quiz', N'Trắc nghiệm', N'Luyện Đọc - Nghe - Gõ tiếng Hàn', 1, NULL, 4, 20, 'Published');

    IF NOT EXISTS (SELECT 1 FROM dbo.LessonActivities WHERE LessonId = @LId AND ActivityType = 'writing_sheet')
        INSERT INTO dbo.LessonActivities (LessonId, ActivityCode, ActivityType, Title, Description, IsRequired, ExerciseId, DisplayOrder, XpReward, Status)
        VALUES (@LId, 'ACT_' + @LCode + '_U5', 'writing_sheet', N'File viết', N'Luyện viết trên giấy ô vuông 원고지', 0, NULL, 5, 15, 'Published');

    IF NOT EXISTS (SELECT 1 FROM dbo.LessonActivities WHERE LessonId = @LId AND ActivityType = 'final_test')
        INSERT INTO dbo.LessonActivities (LessonId, ActivityCode, ActivityType, Title, Description, IsRequired, ExerciseId, DisplayOrder, XpReward, Status)
        VALUES (@LId, 'ACT_' + @LCode + '_U6', 'final_test', N'Bài kiểm tra', N'Đạt >= 80% để mở khóa buổi tiếp theo', 1, @ExId, 6, 30, 'Published');

    -- Cập nhật lại thứ tự hiển thị chuẩn 1 -> 6
    UPDATE dbo.LessonActivities SET DisplayOrder = 1 WHERE LessonId = @LId AND ActivityType = 'warmup_quiz';
    UPDATE dbo.LessonActivities SET DisplayOrder = 2 WHERE LessonId = @LId AND ActivityType = 'theory';
    UPDATE dbo.LessonActivities SET DisplayOrder = 3 WHERE LessonId = @LId AND ActivityType = 'flashcard';
    UPDATE dbo.LessonActivities SET DisplayOrder = 4 WHERE LessonId = @LId AND ActivityType = 'practice_quiz';
    UPDATE dbo.LessonActivities SET DisplayOrder = 5 WHERE LessonId = @LId AND ActivityType = 'writing_sheet';
    UPDATE dbo.LessonActivities SET DisplayOrder = 6 WHERE LessonId = @LId AND ActivityType = 'final_test';

    FETCH NEXT FROM cur INTO @LId, @LCode, @LNum, @ExId;
END
CLOSE cur;
DEALLOCATE cur;
GO

-- -----------------------------------------------------------------------------
-- PHẦN 2: Làm giàu kiến thức cho MỖI BUỔI HỌC (Ngữ pháp + Hội thoại mẫu + Từ vựng)
-- -----------------------------------------------------------------------------

-- 2.1 Gắn thêm Ngữ pháp (dbo.LessonGrammar) cho tất cả buổi ở Chặng 2-7 (mỗi buổi 2-3 mẫu ngữ pháp)
;WITH LessonsTarget AS (
    SELECT l.LessonId, lv.DisplayOrder AS StageOrder, l.LessonNumber
    FROM dbo.Lessons l
    INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
    WHERE lv.DisplayOrder BETWEEN 2 AND 7 AND l.Status = 'Published'
),
GrammarPool AS (
    SELECT g.GrammarId,
           CASE WHEN g.TopikLevel LIKE N'%TOPIK I%' AND g.TopikLevel NOT LIKE N'%TOPIK II%' THEN 1 ELSE 2 END AS PoolBucket,
           ROW_NUMBER() OVER (
               PARTITION BY CASE WHEN g.TopikLevel LIKE N'%TOPIK I%' AND g.TopikLevel NOT LIKE N'%TOPIK II%' THEN 1 ELSE 2 END
               ORDER BY g.GrammarId
           ) AS GIdx,
           COUNT(*) OVER (
               PARTITION BY CASE WHEN g.TopikLevel LIKE N'%TOPIK I%' AND g.TopikLevel NOT LIKE N'%TOPIK II%' THEN 1 ELSE 2 END
           ) AS GCnt
    FROM dbo.Grammar g
    WHERE g.Status = 'Published'
)
INSERT INTO dbo.LessonGrammar (LessonId, GrammarId, DisplayOrder)
SELECT lt.LessonId, gp.GrammarId, gp.GIdx
FROM LessonsTarget lt
INNER JOIN GrammarPool gp
    ON gp.PoolBucket = CASE WHEN lt.StageOrder <= 3 THEN 1 ELSE 2 END
    AND (
        gp.GIdx = ((lt.LessonNumber - 1) % gp.GCnt) + 1
        OR gp.GIdx = (lt.LessonNumber % gp.GCnt) + 1
    )
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.LessonGrammar lg WHERE lg.LessonId = lt.LessonId AND lg.GrammarId = gp.GrammarId
);
GO

-- 2.2 Thêm section "Hội thoại & Mẫu câu thực hành" (kèm ExamplesJson) cho các buổi chưa có section thứ 2
INSERT INTO dbo.LessonSections (LessonId, SectionCode, SectionType, Title, ContentHtmlOrMd, ExamplesJson, DisplayOrder, Status)
SELECT
    l.LessonId,
    'SEC_' + l.LessonCode + '_CONV',
    'grammar',
    N'Hội thoại & Mẫu câu ứng dụng thực tế',
    CASE
        WHEN lv.DisplayOrder <= 3 THEN N'Đọc to đoạn hội thoại mẫu bên dưới để luyện ngữ điệu tự nhiên và cách nối âm khi giao tiếp hằng ngày.'
        ELSE N'Phân tích cấu trúc câu trung - cao cấp và cách vận dụng từ vựng Hán-Hàn trong văn nói lịch sự cũng như bài viết TOPIK II.'
    END,
    CASE
        WHEN lv.DisplayOrder <= 3 THEN N'[{"ko":"오늘 시간이 있으면 같이 커피 마실래요?","roman":"o-neul si-gan-i i-sseu-myeon ga-chi keo-pi ma-sil-lae-yo?","vi":"Hôm nay nếu có thời gian thì cùng đi uống cà phê nhé?"},{"ko":"네, 좋아요! 수업 끝나고 바로 만나요.","roman":"ne, jo-a-yo! su-eop kkeut-na-go ba-ro man-na-yo.","vi":"Vâng, được đấy! Tan học xong gặp nhau ngay nhé."}]'
        ELSE N'[{"ko":"꾸준히 노력한 덕분에 목표를 달성할 수 있었습니다.","roman":"kku-jun-hi no-ryeok-han deok-bun-e mok-pyo-reul dal-seong-hal su i-sseot-sseum-ni-da.","vi":"Nhờ nỗ lực đều đặn mà tôi đã có thể đạt được mục tiêu."},{"ko":"단순히 암기하기보다는 문맥 속에서 이해하는 것이 중요합니다.","roman":"dan-sun-hi am-gi-ha-gi-bo-da-neun mun-maek sog-e-seo i-hae-ha-neun geo-si jung-yo-ham-ni-da.","vi":"Thay vì học thuộc lòng đơn thuần, việc hiểu trong ngữ cảnh quan trọng hơn."}]'
    END,
    2,
    'Published'
FROM dbo.Lessons l
INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
WHERE lv.DisplayOrder BETWEEN 2 AND 7
  AND l.Status = 'Published'
  AND NOT EXISTS (
      SELECT 1 FROM dbo.LessonSections s WHERE s.LessonId = l.LessonId AND s.SectionCode = 'SEC_' + l.LessonCode + '_CONV'
  );
GO

-- 2.3 Bổ sung thêm Từ vựng để mỗi buổi ở Chặng 2-7 có tối thiểu 8 từ vựng
;WITH LessonNeedVocab AS (
    SELECT l.LessonId, lv.DisplayOrder AS StageOrder, l.LessonNumber,
           (SELECT COUNT(*) FROM dbo.LessonVocabulary lv2 WHERE lv2.LessonId = l.LessonId) AS CurrentCnt
    FROM dbo.Lessons l
    INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
    WHERE lv.DisplayOrder BETWEEN 2 AND 7 AND l.Status = 'Published'
),
VocabPool AS (
    SELECT v.VocabId,
           CASE WHEN v.TopikLevel LIKE N'%TOPIK I%' AND v.TopikLevel NOT LIKE N'%TOPIK II%' THEN 1 ELSE 2 END AS VBucket,
           ROW_NUMBER() OVER (
               PARTITION BY CASE WHEN v.TopikLevel LIKE N'%TOPIK I%' AND v.TopikLevel NOT LIKE N'%TOPIK II%' THEN 1 ELSE 2 END
               ORDER BY v.VocabId
           ) AS VIdx,
           COUNT(*) OVER (
               PARTITION BY CASE WHEN v.TopikLevel LIKE N'%TOPIK I%' AND v.TopikLevel NOT LIKE N'%TOPIK II%' THEN 1 ELSE 2 END
           ) AS VCnt
    FROM dbo.Vocabulary v
    WHERE v.Status = 'Published'
),
Offsets AS (
    SELECT 0 AS k UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3
    UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7
)
INSERT INTO dbo.LessonVocabulary (LessonId, VocabId, DisplayOrder, IsCoreTerm)
SELECT lnv.LessonId, vp.VocabId, 200 + o.k, 1
FROM LessonNeedVocab lnv
CROSS JOIN Offsets o
INNER JOIN VocabPool vp
    ON vp.VBucket = CASE WHEN lnv.StageOrder <= 3 THEN 1 ELSE 2 END
    AND vp.VIdx = (((lnv.LessonNumber * 5 + o.k * 7) % vp.VCnt) + 1)
WHERE lnv.CurrentCnt < 8
  AND NOT EXISTS (
      SELECT 1 FROM dbo.LessonVocabulary lv3 WHERE lv3.LessonId = lnv.LessonId AND lv3.VocabId = vp.VocabId
  );
GO

PRINT N'✅ Đã đồng bộ 6 bước chuẩn cho các buổi đầu & làm giàu Ngữ pháp + Hội thoại + Từ vựng (>=8 từ/buổi) cho toàn bộ Chặng 2-7!';
GO
