-- =============================================================================
-- GẮN TỪ VỰNG KRDICT VÀO TỪNG BUỔI HỌC CỦA LỘ TRÌNH 7 CHẶNG (dbo.LessonVocabulary)
-- Database: HangoDatasetDB (.\SQLEXPRESS)
-- Idempotent: Chỉ gắn những cặp (LessonId, VocabId) chưa tồn tại.
-- =============================================================================

USE [HangoDatasetDB];
GO

;WITH LessonsOrdered AS (
    SELECT
        l.LessonId,
        lv.DisplayOrder AS StageOrder,
        ROW_NUMBER() OVER (
            PARTITION BY CASE
                WHEN lv.DisplayOrder <= 3 THEN 1
                WHEN lv.DisplayOrder IN (4, 5) THEN 2
                ELSE 3
            END
            ORDER BY lv.DisplayOrder, l.DisplayOrder, l.LessonId
        ) AS BucketLessonIdx,
        COUNT(*) OVER (
            PARTITION BY CASE
                WHEN lv.DisplayOrder <= 3 THEN 1
                WHEN lv.DisplayOrder IN (4, 5) THEN 2
                ELSE 3
            END
        ) AS BucketLessonCount,
        CASE
            WHEN lv.DisplayOrder <= 3 THEN 1
            WHEN lv.DisplayOrder IN (4, 5) THEN 2
            ELSE 3
        END AS BucketId
    FROM dbo.Lessons l
    INNER JOIN dbo.LearningLevels lv ON l.LevelId = lv.LevelId
    WHERE l.Status = 'Published'
),
VocabBucketed AS (
    SELECT
        v.VocabId,
        CASE
            WHEN v.TopicName LIKE N'%Sơ cấp%' THEN 1
            WHEN v.TopicName LIKE N'%Trung cấp%' THEN 2
            ELSE 3
        END AS BucketId,
        ROW_NUMBER() OVER (
            PARTITION BY CASE
                WHEN v.TopicName LIKE N'%Sơ cấp%' THEN 1
                WHEN v.TopicName LIKE N'%Trung cấp%' THEN 2
                ELSE 3
            END
            ORDER BY v.VocabId
        ) AS VocabIdx
    FROM dbo.Vocabulary v
    WHERE v.VocabCode LIKE 'KRDICT_%'
      AND v.Status = 'Published'
),
Mapped AS (
    SELECT
        lo.LessonId,
        vb.VocabId,
        100 + ROW_NUMBER() OVER (PARTITION BY lo.LessonId ORDER BY vb.VocabId) AS DisplayOrder
    FROM VocabBucketed vb
    INNER JOIN LessonsOrdered lo
        ON lo.BucketId = vb.BucketId
        AND ((vb.VocabIdx - 1) % lo.BucketLessonCount) + 1 = lo.BucketLessonIdx
)
INSERT INTO dbo.LessonVocabulary (LessonId, VocabId, DisplayOrder, IsCoreTerm)
SELECT m.LessonId, m.VocabId, m.DisplayOrder, 1
FROM Mapped m
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.LessonVocabulary lv
    WHERE lv.LessonId = m.LessonId AND lv.VocabId = m.VocabId
);
GO

PRINT N'✅ Đã gắn toàn bộ từ vựng KRDICT vào các buổi học tương ứng của Lộ trình 7 chặng.';
GO
