-- =============================================================================
-- ĐỒNG BỘ TỪ VỰNG KHỚP CHỦ ĐỀ CHO TỪNG BUỔI HỌC (SMART TOPIC MATCHING)
-- Database: HangoDatasetDB (.\SQLEXPRESS)
-- 1. Bổ sung bộ từ vựng chuyên đề chuẩn (Công nghệ/AI, Kinh tế, Môi trường, Gia đình, Du lịch, Y tế, Pháp luật, Giáo dục...)
-- 2. Xóa các liên kết tự động chia vòng bị lệch chủ đề (DisplayOrder >= 100)
-- 3. Gắn lại từ vựng ĐÚNG CHỦ ĐỀ & ĐÚNG CẤP ĐỘ cho từng buổi học
-- =============================================================================

USE [HangoDatasetDB];
GO
SET NOCOUNT ON;

-- 1. Bổ sung kho từ vựng chuyên đề chuẩn xác
DECLARE @TopicVocab TABLE (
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

INSERT INTO @TopicVocab VALUES
-- Chủ đề: Công nghệ & Trí tuệ nhân tạo (AI)
('TP_AI_01', N'인공지능', N'人工知能 (Nhân công tri năng)', N'in-gong-ji-neung', N'Trí tuệ nhân tạo (AI)', N'Danh từ', N'인공지능 기술이 빠르게 발전하고 있습니다.', N'Công nghệ trí tuệ nhân tạo đang phát triển nhanh chóng.', N'TOPIK II', N'TECH_AI'),
('TP_AI_02', N'윤리', N'倫理 (Luân lý)', N'yul-li', N'Đạo đức, luân lý', N'Danh từ', N'기술 발전에 따른 윤리 기준이 필요합니다.', N'Cần có tiêu chuẩn đạo đức đi kèm với phát triển công nghệ.', N'TOPIK II', N'TECH_AI'),
('TP_AI_03', N'개인정보', N'個人情報 (Cá nhân tình báo)', N'gae-in-jeong-bo', N'Thông tin cá nhân', N'Danh từ', N'개인정보 보호는 디지털 시대의 핵심 과제입니다.', N'Bảo vệ thông tin cá nhân là nhiệm vụ cốt lõi của kỷ nguyên số.', N'TOPIK II', N'TECH_AI'),
('TP_AI_04', N'알고리즘', N'Algorithm', N'al-go-ri-jeum', N'Thuật toán', N'Danh từ', N'알고리즘의 편향성을 점검해야 합니다.', N'Cần kiểm tra tính thiên vị của thuật toán.', N'TOPIK II', N'TECH_AI'),
('TP_AI_05', N'자동화', N'自動化 (Tự động hóa)', N'ja-dong-hwa', N'Sự tự động hóa', N'Danh từ', N'업무 자동화로 생산성이 크게 높아졌습니다.', N'Năng suất tăng cao nhờ tự động hóa công việc.', N'TOPIK II', N'TECH_AI'),
('TP_AI_06', N'빅데이터', N'Big Data', N'bik-de-i-teo', N'Dữ liệu lớn (Big Data)', N'Danh từ', N'빅데이터를 활용해 소비 패턴을 분석합니다.', N'Phân tích mô hình tiêu dùng bằng dữ liệu lớn.', N'TOPIK II', N'TECH_AI'),
('TP_AI_07', N'디지털', N'Digital', N'di-ji-teol', N'Kỹ thuật số', N'Danh từ', N'디지털 격차를 해소하기 위한 교육이 중요합니다.', N'Giáo dục để thu hẹp khoảng cách số rất quan trọng.', N'TOPIK II', N'TECH_AI'),
('TP_AI_08', N'책임', N'責任 (Trách nhiệm)', N'chae-gim', N'Trách nhiệm', N'Danh từ', N'AI 개발자는 사회적 책임을 져야 합니다.', N'Nhà phát triển AI phải chịu trách nhiệm xã hội.', N'TOPIK II', N'TECH_AI'),

-- Chủ đề: Môi trường & Phát triển bền vững
('TP_ENV_01', N'지속 가능성', N'持續可能性 (Trì tục khả năng tính)', N'ji-sok ga-neung-sseong', N'Tính bền vững', N'Danh từ', N'지속 가능성을 고려한 정책이 필요합니다.', N'Cần chính sách cân nhắc đến tính bền vững.', N'TOPIK II', N'ENVIRONMENT'),
('TP_ENV_02', N'기후 변화', N'氣候變化 (Khí hậu biến hóa)', N'gi-hu byeon-hwa', N'Biến đổi khí hậu', N'Danh từ', N'기후 변화로 인한 이상 기온이 늘고 있습니다.', N'Nhiệt độ bất thường do biến đổi khí hậu đang gia tăng.', N'TOPIK II', N'ENVIRONMENT'),
('TP_ENV_03', N'재활용', N'再活用 (Tái hoạt dụng)', N'jae-hwal-yong', N'Tái chế', N'Danh từ', N'플라스틱 재활용 비율을 높여야 합니다.', N'Cần nâng cao tỷ lệ tái chế nhựa.', N'TOPIK II', N'ENVIRONMENT'),
('TP_ENV_04', N'탄소 중립', N'炭素中立 (Thán tố trung lập)', N'tan-so jung-nip', N'Trung hòa carbon', N'Danh từ', N'2050 탄소 중립 목표를 달성하기 위해 노력합니다.', N'Nỗ lực đạt mục tiêu trung hòa carbon năm 2050.', N'TOPIK II', N'ENVIRONMENT'),
('TP_ENV_05', N'친환경', N'親環境 (Thân hoàn cảnh)', N'chin-hwan-gyeong', N'Thân thiện với môi trường', N'Danh từ', N'친환경 제품에 대한 관심이 커지고 있습니다.', N'Sự quan tâm đối với sản phẩm thân thiện môi trường đang tăng.', N'TOPIK II', N'ENVIRONMENT'),
('TP_ENV_06', N'생태계', N'生態系 (Sinh thái hệ)', N'saeng-tae-gye', N'Hệ sinh thái', N'Danh từ', N'해양 생태계를 보존해야 합니다.', N'Cần bảo tồn hệ sinh thái biển.', N'TOPIK II', N'ENVIRONMENT'),

-- Chủ đề: Kinh tế, Tiêu dùng & Biểu đồ
('TP_ECO_01', N'소비자', N'消費者 (Tiêu phí giả)', N'so-bi-ja', N'Người tiêu dùng', N'Danh từ', N'소비자의 합리적인 선택이 중요합니다.', N'Sự lựa chọn hợp lý của người tiêu dùng rất quan trọng.', N'TOPIK II', N'ECONOMY'),
('TP_ECO_02', N'물가', N'物價 (Vật giá)', N'mul-kka', N'Giá cả, vật giá', N'Danh từ', N'최근 생활 물가가 크게 올랐습니다.', N'Gần đây vật giá sinh hoạt đã tăng mạnh.', N'TOPIK II', N'ECONOMY'),
('TP_ECO_03', N'통계', N'統計 (Thống kê)', N'tong-gye', N'Thống kê, số liệu', N'Danh từ', N'통계 자료에 따르면 온라인 구매가 늘었습니다.', N'Theo số liệu thống kê, mua sắm trực tuyến đã tăng.', N'TOPIK II', N'ECONOMY'),
('TP_ECO_04', N'추세', N'趨勢 (Xu thế)', N'chu-se', N'Xu hướng, xu thế', N'Danh từ', N'고령화가 빠르게 진행되는 추세입니다.', N'Đang có xu hướng già hóa dân số nhanh chóng.', N'TOPIK II', N'ECONOMY'),
('TP_ECO_05', N'비율', N'比率 (Tỷ suất)', N'bi-yul', N'Tỷ lệ', N'Danh từ', N'청년층의 참여 비율이 가장 높았습니다.', N'Tỷ lệ tham gia của giới trẻ cao nhất.', N'TOPIK II', N'ECONOMY'),
('TP_ECO_06', N'소득', N'所得 (Sở đắc)', N'so-deuk', N'Thu nhập', N'Danh từ', N'가구 평균 소득이 전년 대비 증가했습니다.', N'Thu nhập bình quân hộ gia đình tăng so với năm trước.', N'TOPIK II', N'ECONOMY'),

-- Chủ đề: Gia đình & Đời sống (TOPIK I)
('TP_FAM_01', N'부모님', N'父母님', N'bu-mo-nim', N'Bố mẹ', N'Danh từ', N'주말마다 부모님 댁에 인사드리러 가요.', N'Cuối tuần nào tôi cũng về thăm bố mẹ.', N'TOPIK I', N'FAMILY'),
('TP_FAM_02', N'할아버지', N'', N'ha-ra-beo-ji', N'Ông (nội/ngoại)', N'Danh từ', N'할아버지께서 산책을 좋아하세요.', N'Ông tôi rất thích đi dạo.', N'TOPIK I', N'FAMILY'),
('TP_FAM_03', N'할머니', N'', N'hal-meo-ni', N'Bà (nội/ngoại)', N'Danh từ', N'할머니께서 맛있는 음식을 만들어 주셨어요.', N'Bà đã nấu món ăn ngon cho tôi.', N'TOPIK I', N'FAMILY'),
('TP_FAM_04', N'동생', N'同生 (Đồng sinh)', N'dong-saeng', N'Em (trai/gái)', N'Danh từ', N'제 동생은 고등학생이에요.', N'Em tôi là học sinh cấp 3.', N'TOPIK I', N'FAMILY'),
('TP_FAM_05', N'가족', N'家族 (Gia tộc)', N'ga-jok', N'Gia đình', N'Danh từ', N'우리 가족은 모두 다섯 명이에요.', N'Gia đình tôi có tất cả 5 người.', N'TOPIK I', N'FAMILY'),
('TP_FAM_06', N'형제', N'兄弟 (Huynh đệ)', N'hyeong-je', N'Anh em', N'Danh từ', N'형제끼리 사이가 아주 좋아요.', N'Anh em với nhau rất hòa thuận.', N'TOPIK I', N'FAMILY'),

-- Chủ đề: Mua sắm, Nhà hàng & Đời sống (TOPIK I)
('TP_LIFE_01', N'가격', N'價格 (Giá cách)', N'ga-gyeok', N'Giá cả', N'Danh từ', N'이 가방은 가격이 아주 저렴해요.', N'Chiếc túi này giá cả rất phải chăng.', N'TOPIK I', N'SHOPPING_FOOD'),
('TP_LIFE_02', N'할인', N'割引 (Cát dẫn)', N'ha-rin', N'Giảm giá', N'Danh từ', N'지금 겨울 옷을 30% 할인하고 있어요.', N'Hiện đang giảm giá 30% quần áo mùa đông.', N'TOPIK I', N'SHOPPING_FOOD'),
('TP_LIFE_03', N'계산하다', N'計算하다', N'gye-san-ha-da', N'Tính tiền, thanh toán', N'Động từ', N'카드로 계산할 수 있어요?', N'Có thể thanh toán bằng thẻ không?', N'TOPIK I', N'SHOPPING_FOOD'),
('TP_LIFE_04', N'주문하다', N'注文하다', N'ju-mun-ha-da', N'Gọi món, đặt hàng', N'Động từ', N'비빔밥 두 그릇 주문할게요.', N'Cho tôi gọi 2 tô cơm trộn.', N'TOPIK I', N'SHOPPING_FOOD'),
('TP_LIFE_05', N'영수증', N'領收證 (Lĩnh thu chứng)', N'yeong-su-jeung', N'Hóa đơn', N'Danh từ', N'영수증 좀 주시겠어요?', N'Cho tôi xin hóa đơn được không?', N'TOPIK I', N'SHOPPING_FOOD'),

-- Chủ đề: Thời tiết, Du lịch & Giao thông (TOPIK I)
('TP_TRV_01', N'날씨', N'', N'nal-ssi', N'Thời tiết', N'Danh từ', N'오늘 날씨가 맑고 따뜻해요.', N'Thời tiết hôm nay trong xanh và ấm áp.', N'TOPIK I', N'TRAVEL_WEATHER'),
('TP_TRV_02', N'계절', N'季節 (Quý tiết)', N'gye-jeol', N'Mùa', N'Danh từ', N'한국에는 사계절이 뚜렷해요.', N'Hàn Quốc có 4 mùa rõ rệt.', N'TOPIK I', N'TRAVEL_WEATHER'),
('TP_TRV_03', N'지하철', N'地下水 + 鐵', N'ji-ha-cheol', N'Tàu điện ngầm', N'Danh từ', N'지하철을 타면 시간이 절약돼요.', N'Đi tàu điện ngầm sẽ tiết kiệm được thời gian.', N'TOPIK I', N'TRAVEL_WEATHER'),
('TP_TRV_04', N'공항', N'空港 (Không cảng)', N'gong-hang', N'Sân bay', N'Danh từ', N'비행기를 타러 공항에 갔어요.', N'Tôi đã đến sân bay để đi máy bay.', N'TOPIK I', N'TRAVEL_WEATHER'),
('TP_TRV_05', N'예매하다', N'豫賣하다', N'ye-mae-ha-da', N'Đặt vé trước', N'Động từ', N'인터넷으로 기차표를 예매했어요.', N'Tôi đã đặt trước vé tàu hỏa qua mạng.', N'TOPIK I', N'TRAVEL_WEATHER'),

-- Chủ đề: Pháp luật, Chính sách, Giáo dục & Học thuật (TOPIK II)
('TP_LAW_01', N'법률', N'法律 (Pháp luật)', N'beom-nyul', N'Pháp luật', N'Danh từ', N'관련 법률을 엄격하게 적용해야 합니다.', N'Cần áp dụng nghiêm ngặt pháp luật liên quan.', N'TOPIK II', N'LAW_SOCIETY'),
('TP_LAW_02', N'정책', N'政策 (Chính sách)', N'jeong-chaek', N'Chính sách', N'Danh từ', N'정부가 새로운 지원 정책을 발표했습니다.', N'Chính phủ đã công bố chính sách hỗ trợ mới.', N'TOPIK II', N'LAW_SOCIETY'),
('TP_LAW_03', N'복지', N'福祉 (Phúc chỉ)', N'bok-jji', N'Phúc lợi', N'Danh từ', N'사회 복지 제도를 확대할 필요가 있습니다.', N'Cần mở rộng chế độ phúc lợi xã hội.', N'TOPIK II', N'LAW_SOCIETY'),
('TP_LAW_04', N'제도', N'制度 (Chế độ)', N'je-do', N'Chế độ, hệ thống quy định', N'Danh từ', N'새로운 제도가 내년부터 시행됩니다.', N'Chế độ mới sẽ được thực thi từ năm sau.', N'TOPIK II', N'LAW_SOCIETY'),
('TP_LAW_05', N'권리', N'權利 (Quyền lợi)', N'gwol-li', N'Quyền lợi, quyền hạn', N'Danh từ', N'모든 시민은 평등한 권리를 가집니다.', N'Mọi công dân đều có quyền bình đẳng.', N'TOPIK II', N'LAW_SOCIETY'),
('TP_LAW_06', N'논문', N'論文 (Luận văn)', N'non-mun', N'Luận văn, bài báo khoa học', N'Danh từ', N'학술지에 논문을 발표했습니다.', N'Đã công bố luận văn trên tạp chí học thuật.', N'TOPIK II', N'LAW_SOCIETY');

INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
SELECT tv.VocabCode, tv.KoreanWord, tv.Hanja, tv.Romanization, tv.VietnameseMeaning, tv.PartOfSpeech, tv.ExampleSentenceKo, tv.ExampleSentenceVi, tv.TopikLevel, tv.TopicName, 'Published'
FROM @TopicVocab tv
WHERE NOT EXISTS (SELECT 1 FROM dbo.Vocabulary v WHERE v.VocabCode = tv.VocabCode OR v.KoreanWord = tv.KoreanWord);

-- Cập nhật TopicName cho các từ KRDICT đã nhập trước đó nếu chưa gắn tag chuẩn
UPDATE dbo.Vocabulary
SET TopicName = CASE
    WHEN KoreanWord LIKE N'%가족%' OR KoreanWord LIKE N'%부모%' OR KoreanWord LIKE N'%어머니%' OR KoreanWord LIKE N'%아버지%' OR VietnameseMeaning LIKE N'%gia đình%' OR VietnameseMeaning LIKE N'%mẹ%' OR VietnameseMeaning LIKE N'%bố%' THEN N'FAMILY'
    WHEN KoreanWord LIKE N'%음식%' OR KoreanWord LIKE N'%식당%' OR KoreanWord LIKE N'%쇼핑%' OR VietnameseMeaning LIKE N'%mua sắm%' OR VietnameseMeaning LIKE N'%món ăn%' OR VietnameseMeaning LIKE N'%giá%' THEN N'SHOPPING_FOOD'
    WHEN KoreanWord LIKE N'%여행%' OR KoreanWord LIKE N'%교통%' OR KoreanWord LIKE N'%날씨%' OR VietnameseMeaning LIKE N'%du lịch%' OR VietnameseMeaning LIKE N'%giao thông%' OR VietnameseMeaning LIKE N'%thời tiết%' THEN N'TRAVEL_WEATHER'
    WHEN KoreanWord LIKE N'%기술%' OR KoreanWord LIKE N'%인공지능%' OR KoreanWord LIKE N'%과학%' OR VietnameseMeaning LIKE N'%công nghệ%' OR VietnameseMeaning LIKE N'%kỹ thuật%' OR VietnameseMeaning LIKE N'%khoa học%' THEN N'TECH_AI'
    WHEN KoreanWord LIKE N'%환경%' OR VietnameseMeaning LIKE N'%môi trường%' OR VietnameseMeaning LIKE N'%khí hậu%' THEN N'ENVIRONMENT'
    WHEN KoreanWord LIKE N'%경제%' OR VietnameseMeaning LIKE N'%kinh tế%' OR VietnameseMeaning LIKE N'%tiêu dùng%' THEN N'ECONOMY'
    WHEN KoreanWord LIKE N'%법%' OR KoreanWord LIKE N'%정책%' OR KoreanWord LIKE N'%사회%' OR VietnameseMeaning LIKE N'%pháp luật%' OR VietnameseMeaning LIKE N'%chính sách%' OR VietnameseMeaning LIKE N'%xã hội%' THEN N'LAW_SOCIETY'
    ELSE TopicName
END
WHERE VocabCode LIKE 'KRDICT_%' OR VocabCode LIKE 'NHAI_%';
GO

-- 2. Xóa các liên kết từ vựng tự động chia vòng trước đây (DisplayOrder >= 100) để gắn lại khớp chủ đề
DELETE lv
FROM dbo.LessonVocabulary lv
INNER JOIN dbo.Lessons l ON l.LessonId = lv.LessonId
INNER JOIN dbo.LearningLevels lvl ON lvl.LevelId = l.LevelId
WHERE lvl.DisplayOrder BETWEEN 2 AND 7
  AND lv.DisplayOrder >= 100;
GO

-- 3. Gắn từ vựng ĐÚNG CHỦ ĐỀ & ĐÚNG CẤP ĐỘ cho từng buổi học
;WITH LessonTopicMap AS (
    SELECT
        l.LessonId,
        l.LessonNumber,
        lv.DisplayOrder AS StageOrder,
        CASE
            WHEN l.Title LIKE N'%trí tuệ nhân tạo%' OR l.Title LIKE N'%công nghệ%' OR l.Title LIKE N'%mạng xã hội%' OR l.Title LIKE N'%AI%' THEN N'TECH_AI'
            WHEN l.Title LIKE N'%môi trường%' OR l.Title LIKE N'%bền vững%' OR l.Title LIKE N'%tái chế%' THEN N'ENVIRONMENT'
            WHEN l.Title LIKE N'%kinh tế%' OR l.Title LIKE N'%tiêu dùng%' OR l.Title LIKE N'%biểu đồ%' OR l.Title LIKE N'%thương mại%' THEN N'ECONOMY'
            WHEN l.Title LIKE N'%gia đình%' OR l.Title LIKE N'%người thân%' THEN N'FAMILY'
            WHEN l.Title LIKE N'%mua sắm%' OR l.Title LIKE N'%nhà hàng%' OR l.Title LIKE N'%đặt món%' OR l.Title LIKE N'%giá cả%' THEN N'SHOPPING_FOOD'
            WHEN l.Title LIKE N'%du lịch%' OR l.Title LIKE N'%giao thông%' OR l.Title LIKE N'%thời tiết%' THEN N'TRAVEL_WEATHER'
            WHEN l.Title LIKE N'%pháp luật%' OR l.Title LIKE N'%chính sách%' OR l.Title LIKE N'%xã hội%' OR l.Title LIKE N'%nghị luận%' OR l.Title LIKE N'%học thuật%' THEN N'LAW_SOCIETY'
            ELSE CASE WHEN lv.DisplayOrder <= 3 THEN N'FAMILY' ELSE N'LAW_SOCIETY' END
        END AS MatchedTopic
    FROM dbo.Lessons l
    INNER JOIN dbo.LearningLevels lv ON lv.LevelId = l.LevelId
    WHERE lv.DisplayOrder BETWEEN 2 AND 7 AND l.Status = 'Published'
),
RankedMatch AS (
    SELECT
        ltm.LessonId,
        v.VocabId,
        ROW_NUMBER() OVER (
            PARTITION BY ltm.LessonId
            ORDER BY
                CASE WHEN v.TopicName = ltm.MatchedTopic THEN 0 ELSE 1 END,
                CASE WHEN (ltm.StageOrder <= 3 AND v.TopikLevel = N'TOPIK I') OR (ltm.StageOrder >= 4 AND v.TopikLevel = N'TOPIK II') THEN 0 ELSE 1 END,
                ABS(CHECKSUM(v.VocabId + ltm.LessonNumber * 17))
        ) AS MatchRank
    FROM LessonTopicMap ltm
    CROSS JOIN dbo.Vocabulary v
    WHERE v.Status = 'Published'
      AND (
          v.TopicName = ltm.MatchedTopic
          OR (ltm.StageOrder <= 3 AND v.TopikLevel = N'TOPIK I')
          OR (ltm.StageOrder >= 4 AND v.TopikLevel = N'TOPIK II')
      )
)
INSERT INTO dbo.LessonVocabulary (LessonId, VocabId, DisplayOrder, IsCoreTerm)
SELECT rm.LessonId, rm.VocabId, 100 + rm.MatchRank, 1
FROM RankedMatch rm
WHERE rm.MatchRank <= 8
  AND NOT EXISTS (
      SELECT 1 FROM dbo.LessonVocabulary lv WHERE lv.LessonId = rm.LessonId AND lv.VocabId = rm.VocabId
  );
GO

PRINT N'✅ Đã đồng bộ lại toàn bộ từ vựng KHỚP ĐÚNG CHỦ ĐỀ & CẤP ĐỘ cho từng buổi học!';
GO
