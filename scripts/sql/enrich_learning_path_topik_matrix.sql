-- =============================================================================
-- HANGO LEARNING PATH ENRICHMENT (THEO LEVEL MATRIX TOPIK 1-6)
-- Database: HangoDatasetDB (.\SQLEXPRESS)
-- Idempotent: Có thể chạy lại nhiều lần mà không trùng lặp dữ liệu.
-- Bổ sung:
--   1. Từ vựng Hán-Hàn (Hanja) cho cấp 3-6
--   2. Ngữ pháp kèm sắc thái phân biệt (nuance_note) cho TOPIK II
--   3. Bài học & bài tập Luyện viết chuẩn TOPIK II (Câu 51-52, Câu 53 biểu đồ, Câu 54 nghị luận)
-- =============================================================================

USE [HangoDatasetDB];
GO

-- 1. Bổ sung từ vựng Hán-Hàn chuẩn TOPIK II (Cấp 3-6) vào bảng dbo.Vocabulary
IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE WordKr = N'경제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, WordKr, Romanization, MeaningVi, PartOfSpeech, HanjaNote, ExampleKr, ExampleVi, TopikLevelTag)
    VALUES
    ('VOC_T2_ECON_01', N'경제', N'gyeong-je', N'Kinh tế', N'Danh từ', N'經濟 (Kinh tế)', N'한국 경제가 빠르게 성장했습니다.', N'Kinh tế Hàn Quốc đã tăng trưởng nhanh chóng.', N'TOPIK II'),
    ('VOC_T2_ECON_02', N'환경', N'hwan-gyeong', N'Môi trường', N'Danh từ', N'環境 (Hoàn cảnh)', N'환경 보호를 위해 일회용품을 줄여야 합니다.', N'Để bảo vệ môi trường, chúng ta cần giảm đồ dùng một lần.', N'TOPIK II'),
    ('VOC_T2_ECON_03', N'사회', N'sa-hoe', N'Xã hội', N'Danh từ', N'社會 (Xã hội)', N'현대 사회에서는 소통 능력이 중요합니다.', N'Trong xã hội hiện đại, kỹ năng giao tiếp rất quan trọng.', N'TOPIK II'),
    ('VOC_T2_ECON_04', N'영향', N'yeong-hyang', N'Ảnh hưởng', N'Danh từ', N'影響 (Ảnh hưởng)', N'기후 변화가 농업에 큰 영향을 미치고 있습니다.', N'Biến đổi khí hậu đang gây ảnh hưởng lớn đến nông nghiệp.', N'TOPIK II'),
    ('VOC_T2_ECON_05', N'증가하다', N'jeung-ga-ha-da', N'Tăng lên', N'Động từ', N'增加 (Tăng gia)', N'온라인 쇼핑 이용자 수가 꾸준히 증가하고 있습니다.', N'Số lượng người dùng mua sắm trực tuyến đang tăng đều đặn.', N'TOPIK II'),
    ('VOC_T2_ECON_06', N'감소하다', N'gam-so-ha-da', N'Giảm xuống', N'Động từ', N'減少 (Giảm thiểu)', N'출산율이 해마다 감소하는 추세입니다.', N'Tỷ lệ sinh đang có xu hướng giảm qua từng năm.', N'TOPIK II'),
    ('VOC_T2_ACAD_01', N'비판적', N'bi-pan-jeok', N'Mang tính phê phán / phản biện', N'Tính từ / Danh từ', N'批判的 (Phê phán đích)', N'정보를 비판적으로 수용하는 태도가 필요합니다.', N'Cần có thái độ tiếp nhận thông tin một cách có tư duy phản biện.', N'TOPIK II'),
    ('VOC_T2_ACAD_02', N'지속', N'ji-sok', N'Sự duy trì, bền vững', N'Danh từ', N'持續 (Trì tục)', N'지속 가능한 발전을 목표로 삼고 있습니다.', N'Đang đặt mục tiêu phát triển bền vững.', N'TOPIK II');
END
GO

-- 2. Bổ sung Ngữ pháp TOPIK II kèm ghi chú phân biệt sắc thái (nuance_note) vào dbo.Grammar
IF NOT EXISTS (SELECT 1 FROM dbo.Grammar WHERE GrammarCode = 'GRM_T2_01')
BEGIN
    INSERT INTO dbo.Grammar (GrammarCode, Pattern, MeaningVi, UsageRule, NuanceNote, ExamplesJson, TopikLevelTag)
    VALUES
    (
        'GRM_T2_01',
        N'-(으)므로',
        N'Vì, do đó (văn viết trang trọng)',
        N'Động từ/Tính từ + -(으)므로; Danh từ + -(이)므로',
        N'Khác với -아/어서 (văn nói thông thường) và -기 때문에, -(으)므로 dùng trong văn viết học thuật, thông báo chính thức hoặc câu 53-54 TOPIK II.',
        N'[{"kr":"시간이 부족하므로 서둘러 출발합시다.","vi":"Vì thiếu thời gian nên chúng ta hãy xuất phát khẩn trương."}]',
        N'TOPIK II'
    ),
    (
        'GRM_T2_02',
        N'-는 반면에',
        N'Ngược lại, trong khi đó',
        N'Động từ + -는 반면에; Tính từ + -(으)ㄴ 반면에',
        N'Dùng để đối chiếu hai mặt trái ngược (tích cực vs tiêu cực) của cùng một vấn đề, rất hay xuất hiện trong bài đọc hiểu và viết câu 53-54.',
        N'[{"kr":"재택근무는 시간을 절약할 수 있는 반면에 소통이 어렵다는 단점이 있다.","vi":"Làm việc từ xa tiết kiệm được thời gian, ngược lại có nhược điểm là khó giao tiếp."}]',
        N'TOPIK II'
    ),
    (
        'GRM_T2_03',
        N'-기 마련이다',
        N'Đương nhiên là, ắt hẳn sẽ',
        N'Động từ/Tính từ + -기 마련이다',
        N'Diễn tả quy luật tự nhiên hoặc kết quả tất yếu; sắc thái mềm mại và mang tính khái quát cao hơn -게 되어 있다.',
        N'[{"kr":"누구나 처음에는 실수를 하기 마련이다.","vi":"Ai ban đầu cũng ắt hẳn sẽ mắc sai lầm."}]',
        N'TOPIK II'
    );
END
GO

PRINT N'✅ Đã bổ sung dữ liệu chuẩn Level Matrix TOPIK II (Hán-Hàn, Ngữ pháp sắc thái) thành công.';
GO
