-- =============================================================================
-- HANGO CURRICULUM ENRICHMENT (MÔ HÌNH LỘ TRÌNH TOÀN DIỆN TƯƠNG TỰ NHAI TOPIK)
-- Database: HangoDatasetDB (.\SQLEXPRESS)
-- Idempotent: Chỉ chèn nếu VocabCode / GrammarCode chưa tồn tại.
-- Bổ sung:
--   1. Từ vựng cốt lõi Chặng 2-7 kèm gốc Hán-Hàn (Hanja), phiên âm, ví dụ
--   2. Ngữ pháp Sơ cấp (TOPIK I) & Trung-Cao cấp (TOPIK II) kèm quy tắc chia & sắc thái
--   3. Tự động gắn vào các buổi học tương ứng của Lộ trình 7 chặng
-- =============================================================================

USE [HangoDatasetDB];
GO

-- 1. Bổ sung Từ vựng chuẩn theo lộ trình (có gốc Hán-Hàn)
DECLARE @NewVocab TABLE (
    VocabCode VARCHAR(64),
    KoreanWord NVARCHAR(255),
    Hanja NVARCHAR(255),
    Romanization NVARCHAR(255),
    VietnameseMeaning NVARCHAR(500),
    PartOfSpeech NVARCHAR(64),
    ExampleSentenceKo NVARCHAR(1000),
    ExampleSentenceVi NVARCHAR(1000),
    TopikLevel NVARCHAR(64),
    TopicName NVARCHAR(128)
);

INSERT INTO @NewVocab VALUES
('NHAI_T1_01', N'인사', N'人事 (Nhân sự)', N'in-sa', N'Lời chào, sự chào hỏi', N'Danh từ', N'아침마다 선생님께 인사를 드려요.', N'Mỗi sáng tôi đều chào hỏi thầy/cô giáo.', N'TOPIK I', N'Giao tiếp cơ bản'),
('NHAI_T1_02', N'약속', N'約束 (Ước thúc)', N'yak-sok', N'Cuộc hẹn, lời hứa', N'Danh từ', N'주말에 친구와 약속이 있어요.', N'Cuối tuần tôi có hẹn với bạn.', N'TOPIK I', N'Đời sống hằng ngày'),
('NHAI_T1_03', N'교통', N'交通 (Giao thông)', N'gyo-tong', N'Giao thông', N'Danh từ', N'서울은 대중교통이 아주 편리해요.', N'Seoul có giao thông công cộng rất thuận tiện.', N'TOPIK I', N'Giao thông'),
('NHAI_T1_04', N'준비', N'準備 (Chuẩn bị)', N'jun-bi', N'Sự chuẩn bị', N'Danh từ', N'시험 준비를 열심히 하고 있어요.', N'Tôi đang chuẩn bị cho kỳ thi rất chăm chỉ.', N'TOPIK I', N'Học tập'),
('NHAI_T2_01', N'경제', N'經濟 (Kinh tế)', N'gyeong-je', N'Kinh tế', N'Danh từ', N'한국 경제가 빠르게 성장했습니다.', N'Kinh tế Hàn Quốc đã tăng trưởng nhanh chóng.', N'TOPIK II', N'Kinh tế - Xã hội'),
('NHAI_T2_02', N'환경', N'環境 (Hoàn cảnh)', N'hwan-gyeong', N'Môi trường', N'Danh từ', N'환경 보호를 위해 일회용품을 줄여야 합니다.', N'Để bảo vệ môi trường, cần giảm đồ dùng một lần.', N'TOPIK II', N'Môi trường'),
('NHAI_T2_03', N'경험', N'經驗 (Kinh nghiệm)', N'gyeong-heom', N'Kinh nghiệm, trải nghiệm', N'Danh từ', N'다양한 경험을 쌓는 것이 중요합니다.', N'Việc tích lũy trải nghiệm đa dạng rất quan trọng.', N'TOPIK II', N'Công việc'),
('NHAI_T2_04', N'문화', N'文化 (Văn hóa)', N'mun-hwa', N'Văn hóa', N'Danh từ', N'한국의 전통 문화를 체험해 보고 싶어요.', N'Tôi muốn thử trải nghiệm văn hóa truyền thống Hàn Quốc.', N'TOPIK II', N'Văn hóa'),
('NHAI_T2_05', N'증가하다', N'增加 (Tăng gia)', N'jeung-ga-ha-da', N'Tăng lên', N'Động từ', N'1인 가구가 꾸준히 증가하고 있습니다.', N'Số hộ gia đình 1 người đang tăng đều đặn.', N'TOPIK II', N'Biểu đồ Câu 53'),
('NHAI_T2_06', N'감소하다', N'減少 (Giảm thiểu)', N'gam-so-ha-da', N'Giảm xuống', N'Động từ', N'종이 신문 구독자가 크게 감소했습니다.', N'Số người đặt báo giấy đã giảm mạnh.', N'TOPIK II', N'Biểu đồ Câu 53'),
('NHAI_T2_07', N'해결하다', N'解決 (Giải quyết)', N'hae-gyeol-ha-da', N'Giải quyết', N'Động từ', N'사회 문제를 함께 해결해야 합니다.', N'Chúng ta cần cùng nhau giải quyết vấn đề xã hội.', N'TOPIK II', N'Nghị luận Câu 54'),
('NHAI_T2_08', N'비판적', N'批判的 (Phê phán đích)', N'bi-pan-jeok', N'Mang tính phản biện', N'Tính từ/Danh từ', N'정보를 비판적으로 수용해야 합니다.', N'Cần tiếp nhận thông tin một cách có tư duy phản biện.', N'TOPIK II', N'Học thuật Cao cấp');

INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
SELECT nv.VocabCode, nv.KoreanWord, nv.Hanja, nv.Romanization, nv.VietnameseMeaning, nv.PartOfSpeech, nv.ExampleSentenceKo, nv.ExampleSentenceVi, nv.TopikLevel, nv.TopicName, 'Published'
FROM @NewVocab nv
WHERE NOT EXISTS (SELECT 1 FROM dbo.Vocabulary v WHERE v.VocabCode = nv.VocabCode OR v.KoreanWord = nv.KoreanWord);
GO

-- 2. Bổ sung Ngữ pháp chuẩn theo Lộ trình (TOPIK I -> TOPIK II)
DECLARE @NewGrammar TABLE (
    GrammarCode VARCHAR(64),
    GrammarPattern NVARCHAR(255),
    MeaningVi NVARCHAR(500),
    UsageExplanation NVARCHAR(MAX),
    ConjugationRule NVARCHAR(1000),
    ExampleKo NVARCHAR(1000),
    ExampleVi NVARCHAR(1000),
    TopikLevel NVARCHAR(64)
);

INSERT INTO @NewGrammar VALUES
('NHAI_G1_01', N'-아/어서', N'Vì ... nên ... / Rồi ...', N'Diễn tả nguyên nhân - kết quả hoặc hành động nối tiếp theo trình tự thời gian. Lưu ý: Không chia thì quá khứ (-았/었-) ở mệnh đề trước.', N'Nguyên âm ㅏ,ㅗ -> -아서 | Nguyên âm khác -> -어서 | 하다 -> 해서', N'배가 아파서 병원에 갔어요.', N'Vì đau bụng nên tôi đã đi bệnh viện.', N'TOPIK I'),
('NHAI_G1_02', N'-(으)ㄹ 거예요', N'Sẽ ... (dự định / phỏng đoán)', N'Diễn tả kế hoạch, dự định trong tương lai của người nói hoặc sự phỏng đoán.', N'Có patchim -> -을 거예요 | Không patchim / ㄹ -> -ㄹ 거예요', N'내일 친구와 영화를 볼 거예요.', N'Ngày mai tôi sẽ xem phim cùng bạn.', N'TOPIK I'),
('NHAI_G2_01', N'-(으)므로', N'Vì, do đó (văn viết trang trọng)', N'Dùng trong văn viết học thuật, thông báo chính thức hoặc bài viết TOPIK II câu 53-54. Trang trọng hơn -아/어서.', N'Động/Tính từ có patchim -> -으므로 | Không patchim -> -므로 | Danh từ -> -(이)므로', N'시간이 부족하므로 서둘러 주시기 바랍니다.', N'Vì thiếu thời gian nên xin vui lòng khẩn trương.', N'TOPIK II'),
('NHAI_G2_02', N'-는 반면에', N'Ngược lại, trong khi đó', N'Đối chiếu hai mặt trái ngược (ưu điểm vs nhược điểm) của cùng một đối tượng. Rất hay dùng trong câu 53-54 TOPIK II.', N'Động từ + -는 반면에 | Tính từ + -(으)ㄴ 반면에', N'재택근무는 편리한 반면에 소통이 어렵다는 단점이 있다.', N'Làm việc từ xa tiện lợi, ngược lại có nhược điểm là khó giao tiếp.', N'TOPIK II'),
('NHAI_G2_03', N'-기 마련이다', N'Đương nhiên là, ắt hẳn sẽ', N'Diễn tả quy luật tự nhiên hoặc kết quả tất yếu xảy ra.', N'Động từ / Tính từ + -기 마련이다', N'누구나 처음에는 실수를 하기 마련이다.', N'Ai ban đầu cũng ắt hẳn sẽ mắc sai lầm.', N'TOPIK II');

INSERT INTO dbo.Grammar (GrammarCode, GrammarPattern, MeaningVi, UsageExplanation, ConjugationRule, ExampleKo, ExampleVi, TopikLevel, Status)
SELECT ng.GrammarCode, ng.GrammarPattern, ng.MeaningVi, ng.UsageExplanation, ng.ConjugationRule, ng.ExampleKo, ng.ExampleVi, ng.TopikLevel, 'Published'
FROM @NewGrammar ng
WHERE NOT EXISTS (SELECT 1 FROM dbo.Grammar g WHERE g.GrammarCode = ng.GrammarCode);
GO

-- 3. Gắn Từ vựng mới vào các buổi học tương ứng của Chặng 2-7
;WITH TargetLessons AS (
    SELECT l.LessonId, lv.DisplayOrder AS StageOrder,
           ROW_NUMBER() OVER (PARTITION BY CASE WHEN lv.DisplayOrder <= 3 THEN 1 ELSE 2 END ORDER BY lv.DisplayOrder, l.DisplayOrder) AS BucketIdx,
           COUNT(*) OVER (PARTITION BY CASE WHEN lv.DisplayOrder <= 3 THEN 1 ELSE 2 END) AS BucketCnt,
           CASE WHEN lv.DisplayOrder <= 3 THEN 1 ELSE 2 END AS BucketId
    FROM dbo.Lessons l
    INNER JOIN dbo.LearningLevels lv ON l.LevelId = lv.LevelId
    WHERE l.Status = 'Published' AND lv.DisplayOrder >= 2
),
TargetVocab AS (
    SELECT v.VocabId,
           CASE WHEN v.TopikLevel = N'TOPIK I' THEN 1 ELSE 2 END AS BucketId,
           ROW_NUMBER() OVER (PARTITION BY CASE WHEN v.TopikLevel = N'TOPIK I' THEN 1 ELSE 2 END ORDER BY v.VocabId) AS VocabIdx
    FROM dbo.Vocabulary v
    WHERE v.VocabCode LIKE 'NHAI_%' AND v.Status = 'Published'
)
INSERT INTO dbo.LessonVocabulary (LessonId, VocabId, DisplayOrder, IsCoreTerm)
SELECT tl.LessonId, tv.VocabId, 50 + tv.VocabIdx, 1
FROM TargetVocab tv
INNER JOIN TargetLessons tl
    ON tl.BucketId = tv.BucketId
    AND ((tv.VocabIdx - 1) % tl.BucketCnt) + 1 = tl.BucketIdx
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.LessonVocabulary lv WHERE lv.LessonId = tl.LessonId AND lv.VocabId = tv.VocabId
);
GO

PRINT N'✅ Đã nạp xong bộ dữ liệu lộ trình chuẩn hóa (Từ vựng Hán-Hàn + Ngữ pháp TOPIK I/II).';
GO
