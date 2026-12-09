-- =============================================================================
-- AUTO-GENERATED FROM KRDICT OPEN DATA (krdict.korean.go.kr)
-- Database: HangoDatasetDB (.\SQLEXPRESS)
-- Idempotent: Chỉ chèn từ chưa tồn tại trong dbo.Vocabulary
-- =============================================================================
USE [HangoDatasetDB];
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_44487' OR KoreanWord = N'가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_44487', N'가족', N'家族', N'가족', N'gia đình', N'명사', NULL, N'Tập thể những người chủ yếu tập hợp lại sống trong một nhà, được hình thành bởi quan hệ hôn nhân hay cha mẹ, con cái, anh em... Hoặc thành viên đó.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_601296' OR KoreanWord = N'가족사진')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_601296', N'가족사진', N'家族寫眞', N'가족싸진', N'hình ảnh gia đình', N'명사', NULL, N'Bức ảnh chụp cùng gia đình.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_26167' OR KoreanWord = N'가족적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_26167', N'가족적', N'家族的', N'가족쩍', N'mang tính gia đình', N'관형사', NULL, N'Sự thân cận như gia đình.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_26159' OR KoreanWord = N'가족계획')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_26159', N'가족계획', N'家族計劃', N'가족꼐획/가족께훽', N'kế hoạch gia đình', N'명사', NULL, N'Kế hoạch mà vợ chồng xây dựng để điều chỉnh giãn cách sinh sản hay số con.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_26170' OR KoreanWord = N'가족회의')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_26170', N'가족회의', N'家族會議', N'가조쾨의/가조쾨이/가족퀘의/가족퀘이', N'cuộc họp gia đình, họp mặt gia đình', N'명사', NULL, N'Việc gia đình tập hợp và bàn luận về vấn đề trong nhà. Hoặc buổi họp mặt như thế.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_26166' OR KoreanWord = N'가족원')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_26166', N'가족원', N'家族員', N'가조권', N'thành viên gia đình', N'명사', NULL, N'Người tạo thành gia đình.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_26169' OR KoreanWord = N'가족 제도')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_26169', N'가족 제도', N'家族制度', NULL, N'chế độ gia đình', N'Từ vựng', NULL, N'Chế độ mà xã hội quy định liên quan đến cấu trúc hay chức năng của gia đình.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_26162' OR KoreanWord = N'가족력')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_26162', N'가족력', N'家族歷', N'가종녁', N'bệnh sử gia đình', N'명사', NULL, N'Đặc tính mang tính y học của một gia đình về bệnh tật như loại bệnh mắc phải, bệnh di truyền, nguyên nhân tử vong...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_42107' OR KoreanWord = N'대가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_42107', N'대가족', N'大家族', N'대ː가족', N'gia đình lớn', N'명사', NULL, N'Gia đình có nhiều thành viên.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_84936' OR KoreanWord = N'핵가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_84936', N'핵가족', N'核家族', N'핵까족', N'gia đình hạt nhân', N'명사', NULL, N'Gia đình được tạo nên bởi bố mẹ và con cái chưa kết hôn.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_64292' OR KoreanWord = N'소가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_64292', N'소가족', N'小家族', N'소ː가족', N'gia đình nhỏ', N'명사', NULL, N'Gia đình có số thành viên ít.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_71993' OR KoreanWord = N'이산가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_71993', N'이산가족', N'離散家族', N'이ː산가족', N'gia đình ly tán', N'명사', NULL, N'Gia đình sống riêng rẽ không biết tin tức về nhau vì hoàn cảnh nào đó, ví dụ như chiến tranh hoặc chia cắt lãnh thổ.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_69690' OR KoreanWord = N'유가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_69690', N'유가족', N'遺家族', N'유가족', N'thân nhân, gia quyến', N'명사', NULL, N'Gia đình còn lại của người đã chết.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_83527' OR KoreanWord = N'직계 가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_83527', N'직계 가족', N'直系家族', NULL, N'gia đình trực hệ', N'Từ vựng', NULL, N'Gia đình thuộc trực hệ như ông bà và cha mẹ, cha mẹ và con cái...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_72298' OR KoreanWord = N'일가족')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_72298', N'일가족', N'一家族', N'일가족', N'một gia đình', N'명사', NULL, N'Một nhà gồm các thành viên ruột thịt. Hoặc tất cả các thành viên trong một nhà.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_93421' OR KoreanWord = N'핵가족화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_93421', N'핵가족화', N'核家族化', N'핵까조콰', N'gia đình hạt nhân hóa', N'명사', NULL, N'Hiện tượng quy mô gia đình được chuyển thành quy mô hạt nhân, bao gồm một cặp vợ chồng và con cái chưa kết hôn.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_73276' OR KoreanWord = N'학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_73276', N'학교', N'學校', N'학꾜', N'trường học', N'명사', NULL, N'Cơ quan mà dạy học sinh theo chế độ, chương trình giảng dạy, mục đích nhất định, v.v.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_84032' OR KoreanWord = N'학교생활')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_84032', N'학교생활', N'學校生活', N'학꾜생활', N'sinh hoạt học đường', N'명사', NULL, N'Sinh hoạt mà học sinh hoạt động với tư cách học sinh ở trường học.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_84153' OR KoreanWord = N'학교장')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_84153', N'학교장', N'學校長', N'학꾜장', N'hiệu trưởng', N'명사', NULL, N'Chức vụ chịu trách nhiệm về giáo dục và hành chính ở các trường học như tiểu học, trung học cơ sở và phổ thông trung học và đại diện cho trường học. Hoặc người ở chức vụ đó.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_84031' OR KoreanWord = N'학교 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_84031', N'학교 교육', N'學校敎育', NULL, N'giáo dục học đường', N'Từ vựng', NULL, N'Sự giáo dục nhận được từ trường học.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_23380' OR KoreanWord = N'고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_23380', N'고등학교', N'高等學校', N'고등학꾜', N'trường trung học phổ thông', N'명사', NULL, N'Trường học có thể học nếu tốt nghiệp trung học cơ sở hoặc có học lực ở mức đã tốt nghiệp trung học cơ sở.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_66319' OR KoreanWord = N'대학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_66319', N'대학교', N'大學校', N'대ː학꾜', N'trường đại học', N'명사', NULL, N'Cơ sở giáo dục đến sau khi tốt nghiệp trung học. Hoặc các tòa nhà và cơ sở có chứa các tổ chức đó.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_84105' OR KoreanWord = N'한글 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_84105', N'한글 학교', N'한글學校', NULL, N'trường Hangeul', N'Từ vựng', NULL, N'Cơ quan giáo dục đã từng dạy Hangeul cho những người không biết chữ sau giải phóng.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_30212' OR KoreanWord = N'중학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_30212', N'중학교', N'中學校', N'중학꾜', N'trường trung học cơ sở', N'명사', NULL, N'Trường mà có thể đến nếu tốt nghiệp tiểu học hoặc có trình độ học vấn tương đương với học sinh tốt nghiệp tiểu học.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_32791' OR KoreanWord = N'초등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_32791', N'초등학교', N'初等學校', N'초등학꾜', N'trường tiểu học, trường cấp một', N'명사', NULL, N'Trường học cung cấp giáo dục cơ bản cho trẻ em. Trẻ em vào học lúc sáu tuổi và được giáo dục cơ bản trong sáu năm.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_90646' OR KoreanWord = N'여자 고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_90646', N'여자 고등학교', N'女子高等學校', NULL, N'trường cấp ba nữ sinh', N'Từ vựng', NULL, N'Trường cấp 3 chỉ có nữ sinh đi học.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_90648' OR KoreanWord = N'여자 중학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_90648', N'여자 중학교', N'女子中學校', NULL, N'trường cấp hai nữ  sinh', N'Từ vựng', NULL, N'Trường cấp 2 chỉ có nữ sinh đi học.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_19462' OR KoreanWord = N'공업 고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_19462', N'공업 고등학교', N'工業高等學校', NULL, N'trường trung học phổ thông công nghiệp, trường trung học phổ thông dạy nghề', N'Từ vựng', NULL, N'Trường trung học phổ thông dạy kiến thức chuyên môn liên quan đến ngành công nghiệp.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_25570' OR KoreanWord = N'남학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_25570', N'남학교', N'男學校', N'남학꾜', N'trường nam sinh', N'명사', NULL, N'Trường chỉ dạy cho học sinh nam.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70712' OR KoreanWord = N'여학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70712', N'여학교', N'女學校', N'여학꾜', N'trường nữ', N'명사', NULL, N'Trường học chỉ có nữ sinh học.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_601000' OR KoreanWord = N'중고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_601000', N'중고등학교', N'中高等學校', N'중고등학꾜', N'trung học cơ sở và trung học phổ thông', N'명사', NULL, N'Từ chỉ cả trường trung học cơ sở và trường trung học phổ thông.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_36738' OR KoreanWord = N'국민학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_36738', N'국민학교', N'國民學校', N'궁민학꾜', N'trường tiểu học, trường cấp 1', N'명사', NULL, N'Từ trước đây được dùng để chỉ ''trường tiểu học''.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_22875' OR KoreanWord = N'공립 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_22875', N'공립 학교', N'公立學校', NULL, N'trường công lập', N'Từ vựng', NULL, N'Trường học do cơ quan chính quyền địa phương lập ra và điều hành bằng chi phí của địa phương.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_61926' OR KoreanWord = N'사립 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_61926', N'사립 학교', N'私立學校', NULL, N'trường dân lập', N'Từ vựng', NULL, N'Trường học do cá nhân hay tổ chức dân sự thành lập và vận hành.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_90852' OR KoreanWord = N'주일 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_90852', N'주일 학교', N'主日學校', NULL, N'lớp học ngày Chúa nhật', N'Từ vựng', NULL, N'Lớp dạy về Kinh Thánh cho mọi người vào mỗi chủ nhật ở nhà thờ.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_62028' OR KoreanWord = N'사관 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_62028', N'사관 학교', N'士官學校', NULL, N'trường sĩ quan', N'Từ vựng', NULL, N'Trường quân sự hệ bốn năm nhằm đào tạo sĩ quan của lục quân, hải quân và không quân.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_45238' OR KoreanWord = N'농업 고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_45238', N'농업 고등학교', N'農業高等學校', NULL, N'trường trung học nông nghiệp', N'Từ vựng', NULL, N'Trường trung học cơ sở thực hiện việc giảng dạy nghiệp vụ thực tế về nông nghiệp như trồng trọt và chế biến nông sản, chăn nuôi gia súc v.v...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_64075' OR KoreanWord = N'소학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_64075', N'소학교', N'小學校', N'소ː학꾜', N'trường tiểu học', N'명사', NULL, N'Từ trước đây được dùng để chỉ ''trường tiểu học''.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_22606' OR KoreanWord = N'공군 사관 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_22606', N'공군 사관 학교', N'空軍士官學校', NULL, N'trường sĩ quan không quân', N'Từ vựng', NULL, N'Trường học quân sự hệ 4 năm thành lập để đào tạo ra sĩ quan trong không quân.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_90539' OR KoreanWord = N'야간 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_90539', N'야간 학교', N'夜間學校', NULL, N'trường dạy ban đêm, trung tâm dạy ban đêm', N'Từ vựng', NULL, N'Cơ quan giáo dục sử dụng thời gian buổi tối hay ban đêm, có cơ sở vật chất và chương trình đào tạo để học tập.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_90508' OR KoreanWord = N'부속 중학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_90508', N'부속 중학교', N'附屬中學校', NULL, N'trường trung học cơ sở trực thuộc', N'Từ vựng', NULL, N'Trường trung học cơ sở được thành lập gắn với  Đại học Sư phạm.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_92079' OR KoreanWord = N'상업 고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_92079', N'상업 고등학교', N'商業高等學校', NULL, N'Trường trung học thương mại', N'Từ vựng', NULL, N'Trường trung học phổ thông chuyên dạy kiến thức và kĩ thuật về thương mại.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_66596' OR KoreanWord = N'시범 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_66596', N'시범 학교', N'示範學校', NULL, N'trường thí điểm', N'Từ vựng', NULL, N'Trường học thực hiện thí điểm chính sách hay giảng dạy đặc biệt và trở thành hình mẫu hay đối tượng nghiên cứu của trường khác.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_91179' OR KoreanWord = N'부속 고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_91179', N'부속 고등학교', N'附屬高等學校', NULL, N'trường trung học phổ thông trực thuộc', N'Từ vựng', NULL, N'Trường trung học phổ thông được thành lập gắn với Đại học Sư phạm.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_91367' OR KoreanWord = N'실업 학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_91367', N'실업 학교', N'實業學校', NULL, N'trường nghề, trường dạy nghề', N'Từ vựng', NULL, N'Trường phổ thông trung học thực thi việc giáo dục nghề nghiệp thực tế liên quan tới nông nghiệp, thương nghiệp, công nghiệp...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_601990' OR KoreanWord = N'자립형 사립 고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_601990', N'자립형 사립 고등학교', N'自立型私立高等學校', NULL, N'trường trung học tư thục tự lập', N'Từ vựng', NULL, N'Trường trung học tư thục lựa chọn giáo viên và học sinh theo tiêu chí riêng, tổ chức chương trình giảng dạy và ấn định học phí mà không nhận trợ cấp hoặc quy định của chính phủ.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_602018' OR KoreanWord = N'외국어 고등학교')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_602018', N'외국어 고등학교', N'外國語高等學校', NULL, N'trường trung học ngoại ngữ', N'Từ vựng', NULL, N'Một trong những trường trung học có mục đích đặc biệt. Đây là cơ quan giáo dục trung cấp nhằm đào tạo nhân tài có năng lực vượt trội trong lĩnh vực ngoại ngữ.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_46978' OR KoreanWord = N'대학교수')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_46978', N'대학교수', N'大學敎授', N'대ː학꾜수', N'giáo sư đại học', N'명사', NULL, N'Người dạy sinh viên ở đại học và nghiên cứu khoa học.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_71114' OR KoreanWord = N'음식')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_71114', N'음식', N'飮食', N'음ː식', N'thức ăn, đồ ăn', N'명사', NULL, N'Cái mà con người ăn trong bữa ăn như cơm hay canh...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_24055' OR KoreanWord = N'음식점')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_24055', N'음식점', N'飮食店', N'음ː식쩜', N'quán ăn, tiệm ăn', N'명사', NULL, N'Nơi làm ra và bán thức ăn.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_24052' OR KoreanWord = N'음식물')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_24052', N'음식물', N'飮食物', N'음ː싱물', N'đồ ăn thức uống', N'명사', NULL, N'Cái mà con người ăn hay uống.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_71757' OR KoreanWord = N'음식량')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_71757', N'음식량', N'飮食量', N'음ː싱냥', N'lượng thức ăn', N'명사', NULL, N'Lượng của thức ăn.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_71758' OR KoreanWord = N'음식상')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_71758', N'음식상', N'飮食床', N'음ː식쌍', N'bàn ăn, mâm cơm', N'명사', NULL, N'Bàn bày ra đồ ăn.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_600288' OR KoreanWord = N'제철 음식')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_600288', N'제철 음식', N'제철飮食', NULL, N'món ăn theo mùa', N'Từ vựng', NULL, N'Thực phẩm được làm từ nguyên liệu vào thời điểm thích hợp hoặc vào mùa đó.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_600325' OR KoreanWord = N'길거리 음식')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_600325', N'길거리 음식', N'길거리飮食', NULL, N'thức ăn đường phố', N'Từ vựng', NULL, N'Món ăn bán trên đường phố để ăn một cách đơn giản.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_60630' OR KoreanWord = N'날씨')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_60630', N'날씨', NULL, N'날씨', N'thời tiết', N'명사', NULL, N'Trạng thái mà mưa, mây, gió, sương mù xuất hiện trong không khí hay nhiệt độ của ngày hôm đó.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_62841' OR KoreanWord = N'시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_62841', N'시간', N'時間', N'시간', N'thời gian', N'명사', NULL, N'Suốt từ lúc nào đó đến lúc khác.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_65811' OR KoreanWord = N'시간표')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_65811', N'시간표', N'時間表', N'시간표', N'thời gian biểu, thời khóa biểu', N'명사', NULL, N'Bảng ghi việc... sẽ làm theo từng thời gian.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_65810' OR KoreanWord = N'시간제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_65810', N'시간제', N'時間制', N'시간제', N'chế độ tính theo thời gian', N'명사', NULL, N'Chế độ lấy thời gian làm đơn vị để làm việc hoặc định giá.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_65805' OR KoreanWord = N'시간대')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_65805', N'시간대', N'時間帶', N'시간대', N'khoảng thời gian', N'명사', NULL, N'Trong thời gian nhất định từ thời khắc nào đó đến thời khắc nào đó trong ngày.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_65808' OR KoreanWord = N'시간적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_65808', N'시간적', N'時間的', N'시간적', N'tính thời gian', N'명사', NULL, N'Cái liên quan tới thời gian.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_65804' OR KoreanWord = N'시간 강사')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_65804', N'시간 강사', N'時間講師', NULL, N'giảng viên hợp đồng theo giờ', N'Từ vựng', NULL, N'Người giảng dạy vào thời gian được định sẵn ở đại học và nhận tiền theo giờ dạy.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_65806' OR KoreanWord = N'시간문제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_65806', N'시간문제', N'時間問題', N'시간문제', N'vấn đề thời gian', N'명사', NULL, N'Vấn đề sẽ tự được giải quyết tương lai gần mặc dù không cần cố gắng.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_600178' OR KoreanWord = N'시간당')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_600178', N'시간당', N'時間當', N'시간당', N'mỗi giờ', N'명사', NULL, N'Từng giờ.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_26896' OR KoreanWord = N'점심시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_26896', N'점심시간', N'點心時間', N'점ː심씨간', N'giờ ăn trưa, thời gian ăn trưa', N'명사', NULL, N'Thời gian được định ra để ăn trưa.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_75713' OR KoreanWord = N'제시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_75713', N'제시간', N'제時間', N'제시간', N'đúng thời gian', N'명사', NULL, N'Thời gian đã định.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_21937' OR KoreanWord = N'영업시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_21937', N'영업시간', N'營業時間', N'영업씨간', N'giờ bán hàng, thời gian mở cửa hàng', N'명사', NULL, N'Thời gian để cửa hàng kinh doanh, từ khi mở cửa đến khi đóng cửa.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35639' OR KoreanWord = N'근무 시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35639', N'근무 시간', N'勤務時間', NULL, N'thời gian làm việc', N'Từ vựng', NULL, N'Thời gian quy định làm việc ở nơi làm việc.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_55610' OR KoreanWord = N'매시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_55610', N'매시간', N'每時間', N'매ː시간', N'mỗi giờ, từng giờ', N'명사', NULL, N'Mỗi giờ mỗi giờ.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_73361' OR KoreanWord = N'장시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_73361', N'장시간', N'長時間', N'장시간', N'thời gian dài', N'명사', NULL, N'Thời gian dài', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_61352' OR KoreanWord = N'삽시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_61352', N'삽시간', N'霎時間', N'삽씨간', N'trong nháy mắt, trong phút chốc', N'명사', NULL, N'Thời gian rất ngắn.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_91354' OR KoreanWord = N'실시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_91354', N'실시간', N'實時間', N'실씨간', N'Thời gian thực tế', N'명사', NULL, N'Thời gian giống như thời gian thực tế.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_42342' OR KoreanWord = N'단시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_42342', N'단시간', N'短時間', N'단ː시간', N'ngắn hạn, thời gian ngắn', N'명사', NULL, N'Khoảng thời gian ngắn ngủi.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_62744' OR KoreanWord = N'생활시간')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_62744', N'생활시간', N'生活時間', N'생활시간', N'thời gian sinh hoạt', N'명사', NULL, N'Thời gian chia một ngày ra theo nội dung sử dụng.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_28026' OR KoreanWord = N'여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_28026', N'여행', N'旅行', N'여행', N'(sự) du lịch', N'명사', NULL, N'Việc rời khỏi nhà đi tham quan ở một vùng khác hay nước khác.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_30209' OR KoreanWord = N'여행하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_30209', N'여행하다', N'旅行하다', N'여행하다', N'đi du lịch, đi tham quan', N'동사', NULL, N'Rời khỏi nhà và đi tham quan đây đó ở vùng khác hay nước khác.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70716' OR KoreanWord = N'여행사')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70716', N'여행사', N'旅行社', N'여행사', N'công ty du lịch, công ty lữ hành', N'명사', NULL, N'Công ty làm những việc cần thiết cho du lịch như giao thông, chỗ ở, hướng dẫn tham quan.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70722' OR KoreanWord = N'여행지')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70722', N'여행지', N'旅行地', N'여행지', N'điểm du lịch, địa điểm du lịch', N'명사', NULL, N'Nơi du lịch.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70713' OR KoreanWord = N'여행가')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70713', N'여행가', N'旅行家', N'여행가', N'nhà du lịch,  nhà lữ hành', N'명사', NULL, N'Người đi du lịch không phải như sở thích mà như một nghề hay chuyên môn.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70714' OR KoreanWord = N'여행객')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70714', N'여행객', N'旅行客', N'여행객', N'du khách, khách du lịch', N'명사', NULL, N'Khách đến để đi du lịch.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70720' OR KoreanWord = N'여행자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70720', N'여행자', N'旅行者', N'여행자', N'người du lịch, du khách', N'명사', NULL, N'Người du lịch.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70719' OR KoreanWord = N'여행용')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70719', N'여행용', N'旅行用', N'여행뇽', N'(sự) dùng cho du lịch, đồ du lịch', N'명사', NULL, N'Việc được dùng cho du lịch. Hoặc đồ vật như vậy.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70715' OR KoreanWord = N'여행담')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70715', N'여행담', N'旅行談', N'여행담', N'chuyện đi du lịch', N'명사', NULL, N'Câu chuyện nói về những việc thấy, nghe và cảm nhận trong khi đi du lịch.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_70721' OR KoreanWord = N'여행자 수표')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_70721', N'여행자 수표', N'旅行者手票', NULL, N'ngân phiếu du lịch', N'Từ vựng', NULL, N'Ngân phiếu mà người đi du lịch nước ngoài có thể sử dụng thay cho tiền mặt ở nước ngoài.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_66281' OR KoreanWord = N'신혼여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_66281', N'신혼여행', N'新婚旅行', N'신혼녀행', N'du lịch tuần trăng mật, đi nghỉ tuần trăng mật', N'명사', NULL, N'Chuyến du lịch sau khi kết thúc hôn lễ, trở thành vợ chồng và cùng đi.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_72474' OR KoreanWord = N'해외여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_72474', N'해외여행', N'海外旅行', N'해ː외여행/해ː웨여행', N'du lịch nước ngoài; chuyến du lịch ngoại quốc', N'명사', NULL, N'Việc đi du lịch ra nước ngoài. Hoặc chuyến du lịch như vậy.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_37687' OR KoreanWord = N'국내 여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_37687', N'국내 여행', N'國內旅行', NULL, N'du lịch nội địa, du lịch trong nước', N'Từ vựng', NULL, N'Du lịch đến các địa phương trong nước của mình.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_75150' OR KoreanWord = N'주말여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_75150', N'주말여행', N'週末旅行', N'주말려행', N'du lịch cuối tuần', N'명사', NULL, N'Du lịch vào cuối tuần.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_58768' OR KoreanWord = N'배낭여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_58768', N'배낭여행', N'背囊旅行', N'배ː낭녀행', N'du lịch ba lô', N'명사', NULL, N'Du lịch tự do chỉ mang ba lô đi rong ruổi với số tiền ít ỏi.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_69385' OR KoreanWord = N'우주여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_69385', N'우주여행', N'宇宙旅行', N'우ː주여행', N'sự du hành vũ trụ', N'명사', NULL, N'Sự vượt ra khỏi trái đất và đi vào không gian vũ trụ hoặc hành tinh khác.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_601796' OR KoreanWord = N'패키지여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_601796', N'패키지여행', N'package旅行', NULL, N'du lịch trọn gói', N'명사', NULL, N'Chuyến du lịch nhóm là đi theo lịch trình do công ty du lịch đã xác định trước.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_64721' OR KoreanWord = N'수학여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_64721', N'수학여행', N'修學旅行', N'수항녀행', N'sự đi tham quan, sự đi thực tế', N'명사', NULL, N'Một trong những hoạt động giáo dục, trong đó học sinh đi du lịch dưới sự hướng dẫn của giáo viên để nghe và nhìn một cách thực tế từ đó mở mang kiến thức.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_56502' OR KoreanWord = N'밀월여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_56502', N'밀월여행', N'蜜月旅行', N'미뤌려행', N'du lịch tuần trăng mật', N'명사', NULL, N'Chuyến du lịch mà vợ chồng mới cưới cùng đi ngay sau khi hôn lễ kết thúc.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_55065' OR KoreanWord = N'무전여행')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_55065', N'무전여행', N'無錢旅行', N'무전녀행', N'chuyến du lịch không tốn tiền', N'명사', NULL, N'Chuyến du lịch không tốn các khoản tiền cần thiết như tiền ăn hay tiền ở.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_64469' OR KoreanWord = N'교통')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_64469', N'교통', N'交通', N'교통', N'giao thông', N'명사', NULL, N'Việc con người hay hành lý di chuyển bằng cách sử dụng những phương tiện đi lại như ô tô, tàu hỏa, tàu thuyền, máy bay.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_36003' OR KoreanWord = N'교통 카드')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_36003', N'교통 카드', N'交通card', NULL, N'thẻ giao thông', N'Từ vựng', NULL, N'Thẻ dùng vào việc chi trả cước phi khi sử dụng các phương tiện giao thông công cộng như xe buýt hay tàu điện ngầm v.v...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35968' OR KoreanWord = N'교통사고')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35968', N'교통사고', N'交通事故', N'교통사고', N'tai nạn giao thông', N'명사', NULL, N'Tai nạn xảy ra do tàu hoặc xe va chạm vào phương tiện giao thông khác hoặc đâm vào người khác.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35967' OR KoreanWord = N'교통비')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35967', N'교통비', N'交通費', N'교통비', N'phí giao thông', N'명사', NULL, N'Chi phí dùng vào việc sử dụng phương tiện và công trình giao thông.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35982' OR KoreanWord = N'교통지옥')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35982', N'교통지옥', N'交通地獄', N'교통지옥', N'địa ngục giao thông', N'명사', NULL, N'(cách nói ẩn dụ) Trạng thái trong đó người và xe cộ quá đông đúc dẫn đến đường bộ tắc nghẽn và rất khó khăn để điều khiển các phương tiện giao thông.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35970' OR KoreanWord = N'교통수단')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35970', N'교통수단', N'交通手段', N'교통수단', N'phương tiện giao thông', N'명사', NULL, N'Phương tiện sử dụng trong việc chở người hoặc hàng hóa như xe hơi hoặc tàu điện ngầm v.v...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_36005' OR KoreanWord = N'교통편')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_36005', N'교통편', N'交通便', N'교통편', N'phương tiện giao thông', N'명사', NULL, N'Phương tiện đi lại dùng khi di chuyển từ nơi này đến nơi khác như xe hơi, tàu, thuyền, máy bay v.v...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35977' OR KoreanWord = N'교통정리')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35977', N'교통정리', N'交通整理', N'교통정니', N'sự điều khiển giao thông', N'명사', NULL, N'Việc chỉ dẫn sự thông hành nhằm làm cho người hay xe cộ đi lại một cách an toàn và có trật tự.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35973' OR KoreanWord = N'교통 신호')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35973', N'교통 신호', N'交通信號', NULL, N'tín hiệu giao thông', N'Từ vựng', NULL, N'Tín hiệu thể hiện sự dừng lại, chú ý, phương hướng trên các tuyến đường giao nhau hoặc đường dành cho người đi bộ nhằm giúp cho người và xe cộ đi lại một cách có trật tự.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35961' OR KoreanWord = N'교통난')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35961', N'교통난', N'交通難', N'교통난', N'tình trạng tắc đường, tình trạng tắc nghẽn giao thông, sự tắc đường, sự tắc nghẽn giao thông', N'명사', NULL, N'Tình trạng phương tiện giao thông không đáp ứng đủ nhu cầu đi lại hoặc quá đông đúc dẫn đến sự ùn tắc. Hoặc sự khó khăn như vậy.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35960' OR KoreanWord = N'교통 기관')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35960', N'교통 기관', N'交通機關', NULL, N'phương tiện và công trình giao thông', N'Từ vựng', NULL, N'Các phương tiện giao thông như xe hơi, tàu hỏa, tàu thuyền, máy bay và các công trình như đường bộ, đường sắt, cầu v.v...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35957' OR KoreanWord = N'교통경찰')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35957', N'교통경찰', N'交通警察', N'교통경찰', N'cảnh sát giao thông', N'명사', NULL, N'Cảnh sát làm nhiệm vụ giữ gìn luật giao thông để cho người và xe có thể lưu thông an toàn trên đường.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35999' OR KoreanWord = N'교통질서')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35999', N'교통질서', N'交通秩序', N'교통질써', N'trật tự giao thông', N'명사', NULL, N'Trật tự mà người và xe cộ đi lại trên đường phải tuân thủ.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35971' OR KoreanWord = N'교통순경')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35971', N'교통순경', N'交通巡警', N'교통순경', N'cảnh sát giao thông', N'명사', NULL, N'Cảnh sát làm nhiệm vụ buộc người tham gia giao thông phải giữ gìn trật tự giao thông vì mục đích an toàn giao thông.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_36006' OR KoreanWord = N'교통 표지판')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_36006', N'교통 표지판', N'交通標識板', NULL, N'biển hiệu giao thông', N'Từ vựng', NULL, N'Bảng biểu thị những điều hướng dẫn, chú ý hoặc nghiêm cấm liên quan đến việc sử dụng đường sá dành cho xe cộ và con người.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35962' OR KoreanWord = N'교통량')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35962', N'교통량', N'交通量', N'교통냥', N'lượng tham gia giao thông', N'명사', NULL, N'Số lượng người hay xe cộ đi lại trên con đường nhất định vào khoảng thời gian nhất định.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35979' OR KoreanWord = N'교통 정보')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35979', N'교통 정보', N'交通情報', NULL, N'thông tin giao thông', N'Từ vựng', NULL, N'Thông tin về các nguyên nhân gây ảnh hưởng đến giao thông như tình trạng giao thông, tai nạn, công trường ở các con đường v.v...', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_36000' OR KoreanWord = N'교통 체증')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_36000', N'교통 체증', N'交通滯症', NULL, N'tình trạng tắc nghẽn giao thông', N'Từ vựng', NULL, N'Trạng thái hỗn tạp và đường bị tắc vì xe cộ tập trung lại quá nhiều trên đường.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_36009' OR KoreanWord = N'교통하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_36009', N'교통하다', N'交通하다', N'교통하다', N'qua lại, trao đổi', N'동사', NULL, N'Sự qua lại lẫn nhau. Hoặc sự trao đổi thông tin hay tin tức.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35966' OR KoreanWord = N'교통 법규')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35966', N'교통 법규', N'交通法規', NULL, N'luật giao thông', N'Từ vựng', NULL, N'Luật lệ và quy tắc mà người và xe cộ phải chấp hành khi đi lại trên đường.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_35981' OR KoreanWord = N'교통 지도')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_35981', N'교통 지도', N'交通地圖', NULL, N'bản đồ giao thông', N'Từ vựng', NULL, N'Bản đồ thể hiện một cách chi tiết đường bộ, đường sắt, đường thủy, đường hàng không v.v.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_600821' OR KoreanWord = N'교통망')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_600821', N'교통망', N'交通網', N'교통망', N'mạng giao thông', N'명사', NULL, N'(cách nói ẩn dụ) Trạng thái đường di chuyển được phân bổ chỗ này chỗ kia.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_600680' OR KoreanWord = N'교통안전')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_600680', N'교통안전', N'交通安全', N'교통안전', N'an toàn giao thông', N'명사', NULL, N'Ngăn ngừa tai nạn bằng cách tuân thủ trật tự giao thông và luật giao thông.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_47546' OR KoreanWord = N'대중교통')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_47546', N'대중교통', N'大衆交通', N'대ː중교통', N'giao thông công cộng', N'명사', NULL, N'Giao thông mà nhiều người sử dụng như xe buýt hay xe điện ngầm. Hoặc phương tiện giao thông.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_58107' OR KoreanWord = N'쇼핑')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_58107', N'쇼핑', N'shopping', NULL, N'việc mua sắm', N'명사', NULL, N'Việc đi dạo cửa hàng hay siêu thị để ngắm và mua hàng hóa.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_64153' OR KoreanWord = N'쇼핑하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_64153', N'쇼핑하다', N'shopping하다', NULL, N'mua sắm', N'동사', NULL, N'Đi quanh siêu thị hay cửa hàng, vừa ngắm nghía vừa mua hàng hoá.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_64150' OR KoreanWord = N'쇼핑백')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_64150', N'쇼핑백', N'shopping bag', NULL, N'túi đựng hàng', N'명사', NULL, N'Túi giấy hoặc túi ni lông dùng để đựng hàng hóa mua ở cửa hàng.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_64152' OR KoreanWord = N'쇼핑센터')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_64152', N'쇼핑센터', N'shopping center', NULL, N'trung tâm mua sắm', N'명사', NULL, N'Nơi tập trung nhiều cửa hàng và bán nhiều mặt hàng.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_93445' OR KoreanWord = N'쇼핑몰')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_93445', N'쇼핑몰', N'shopping mall', NULL, N'trung tâm mua sắm, shopping mall', N'명사', NULL, N'Nơi tập hợp các cửa hàng bán nhiều loại hàng hóa.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_87583' OR KoreanWord = N'홈 쇼핑')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_87583', N'홈 쇼핑', N'home shopping', NULL, N'việc mua sắm qua mạng', N'Từ vựng', NULL, N'Việc mua sắm bằng cách ở nhà lựa chọn thông qua TV hay internet rồi mua qua điện thoại hay mua qua mạng.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_1_601104' OR KoreanWord = N'인터넷 쇼핑')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_1_601104', N'인터넷 쇼핑', N'Internet shopping', NULL, N'mua sắm trên mạng', N'품사 없음', NULL, N'Mua đồ qua Internet.', N'TOPIK I', N'Sơ cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_62384' OR KoreanWord = N'경제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_62384', N'경제', N'經濟', N'경제', N'kinh tế, nền kinh tế', N'명사', NULL, N'Hoạt động liên quan đến sản xuất, tiêu dùng của con người. Hoặc tất cả các hoạt động liên quan đến tiền bạc, tài nguyên, sản xuất, tiêu dùng, thương mại v.v... của một xã hội hoặc một đất nước.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30623' OR KoreanWord = N'경제적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30623', N'경제적', N'經濟的', N'경제적', N'tính kinh tế, mặt kinh tế', N'명사', NULL, N'Những gì liên quan đến hoạt động sản xuất, phân phối và tiêu dùng tiền, đồ vật hay lao động cần thiết đối với sinh hoạt của con người.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_25682' OR KoreanWord = N'경제력')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_25682', N'경제력', N'經濟力', N'경제력', N'năng lực kinh tế', N'명사', NULL, N'Năng lực về mặt kinh tế của một cá nhân hay quốc gia.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30604' OR KoreanWord = N'경제 성장')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30604', N'경제 성장', N'經濟成長', NULL, N'sự tăng trưởng kinh tế', N'Từ vựng', NULL, N'Việc qui mô và năng lực kinh tế của một quốc gia dần lớn mạnh.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30603' OR KoreanWord = N'경제 개발')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30603', N'경제 개발', N'經濟開發', NULL, N'sự phát triển kinh tế', N'Từ vựng', NULL, N'Việc làm phát triển kinh tế của quốc gia bằng cách phát triển ngành công nghiệp một cách có kế hoạch ở trong nước.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30621' OR KoreanWord = N'경제관')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30621', N'경제관', N'經濟觀', N'경제관', N'quan điểm kinh tế', N'명사', NULL, N'Kiến giải hay thái độ nhìn nhận về kinh tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30610' OR KoreanWord = N'경제 활동')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30610', N'경제 활동', N'經濟活動', NULL, N'hoạt động kinh tế', N'Từ vựng', NULL, N'Tất cả các hoạt động liên quan đến việc sản xuất và sử dụng những hàng hóa cần thiết trong sinh hoạt của con người.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30609' OR KoreanWord = N'경제 발전')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30609', N'경제 발전', N'經濟發展', NULL, N'sự phát triển kinh tế', N'Từ vựng', NULL, N'Hiện tượng phát triển toàn bộ các yếu tố xã hội như vốn, kỹ thuật, cơ cấu ngành nghề và gia tăng sức sản xuất.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30625' OR KoreanWord = N'경제 협력')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30625', N'경제 협력', N'經濟協力', NULL, N'sự hợp tác kinh tế', N'Từ vựng', NULL, N'Việc hỗ trợ những hoạt động kinh tế bằng cách cung cấp kỹ thuật hay vốn cho nhau giữa các nước.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_601847' OR KoreanWord = N'경제학과')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_601847', N'경제학과', N'經濟學科', N'경제학꽈', N'khoa kinh tế', N'명사', NULL, N'Khoa dạy học vấn phân tích và nghiên cứu hiện tượng kinh tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30614' OR KoreanWord = N'경제성')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30614', N'경제성', N'經濟性', N'경제썽', N'tính kinh tế', N'명사', NULL, N'Tính chất đạt lợi ích mà ít tốn kém chi phí, nỗ lực, thời gian v.v...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_25680' OR KoreanWord = N'경제학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_25680', N'경제학', N'經濟學', N'경제학', N'kinh tế học', N'명사', NULL, N'Môn học nghiên cứu và phân tích về kinh tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30618' OR KoreanWord = N'경제권')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30618', N'경제권', N'經濟圈', N'경제꿘', N'khu vực kinh tế', N'명사', NULL, N'Khu vực trong phạm vi nhất định mà ở đó có nhiều hoạt động kinh tế trong nước và quốc tế được liên kết mật thiết với nhau.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30615' OR KoreanWord = N'경제관념')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30615', N'경제관념', N'經濟觀念', N'경제관념', N'quan niệm thực tế, sự biết tính kinh tế', N'명사', NULL, N'Suy nghĩ muốn dùng những thứ như tiền, đồ vật, nỗ lực hay thời gian một cách hiệu quả.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30616' OR KoreanWord = N'경제학자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30616', N'경제학자', N'經濟學者', N'경제학짜', N'nhà kinh tế học', N'명사', NULL, N'Người chuyên nghiên cứu về kinh tế học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30611' OR KoreanWord = N'경제계')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30611', N'경제계', N'經濟界', N'경제계/경제게', N'giới kinh tế', N'명사', NULL, N'Lĩnh vực hoạt động của cá nhân hoặc tổ chức liên quan đến kinh tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30617' OR KoreanWord = N'경제난')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30617', N'경제난', N'經濟難', N'경제난', N'vấn nạn kinh tế', N'명사', NULL, N'Sự khó khăn mang tính kinh tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30600' OR KoreanWord = N'경제 지표')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30600', N'경제 지표', N'經濟指標', NULL, N'chỉ số kinh tế', N'Từ vựng', NULL, N'Chỉ số thể hiện bằng con số thống kê tình trạng hoạt động kinh tế của một lĩnh vực đặc thù.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_30626' OR KoreanWord = N'경제 성장률')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_30626', N'경제 성장률', N'經濟成長率', NULL, N'tỷ lệ tăng trưởng kinh tế', N'Từ vựng', NULL, N'Giá trị thể hiện bằng phần trăm tăng giảm thu nhập quốc dân đạt được trong thời gian nhất định ở một quốc gia.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_38613' OR KoreanWord = N'국제 경제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_38613', N'국제 경제', N'國際經濟', NULL, N'kinh tế quốc tế', N'Từ vựng', NULL, N'Sự giao lưu kinh tế được hình thành giữa các quốc gia hoặc hệ thống kinh tế được thành lập bởi sự giao lưu như vậy.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_23328' OR KoreanWord = N'계획 경제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_23328', N'계획 경제', N'計劃經濟', NULL, N'kinh tế kế hoạch', N'Từ vựng', NULL, N'Những hoạt động kinh tế đạt được dựa vào kế hoạch của nhà nước.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71460' OR KoreanWord = N'문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71460', N'문화', N'文化', N'문화', N'văn hóa', N'명사', NULL, N'Hoạt động mang tính vật chất và tinh thần do cộng đồng xã hội tạo ra, thích ứng, chia sẻ và truyền bá để thực hiện một mục đích nhất định hoặc lý tưởng của cuộc sống. Thuật ngữ bao gồm thực phẩm, quần áo, nơi ở, ngôn ngữ, phong tục, tôn giáo, học vấn, nghệ thuật, chế độ, v.v.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_15413' OR KoreanWord = N'문화재')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_15413', N'문화재', N'文化財', N'문화재', N'di sản văn hóa, tài sản văn hóa', N'명사', NULL, N'Di vật, di tích có giá trị văn hóa nổi bật nên được pháp luật bảo vệ.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_15720' OR KoreanWord = N'문화적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_15720', N'문화적', N'文化的', N'문화적', N'văn hóa', N'명사', NULL, N'Những thứ có liên quan đến văn hóa.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56979' OR KoreanWord = N'문화 시설')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56979', N'문화 시설', N'文化施設', NULL, N'cơ sở văn hóa', N'Từ vựng', NULL, N'Cơ sở cần thiết để hưởng thụ và phát triển văn hóa như nhà hát hay viện bảo tàng...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56980' OR KoreanWord = N'문화유산')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56980', N'문화유산', N'文化遺産', N'문화유산', N'di sản văn hóa', N'명사', NULL, N'Sản phẩm văn hóa có giá trị đáng truyền lại và thừa kế cho thế hệ sau.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56977' OR KoreanWord = N'문화생활')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56977', N'문화생활', N'文化生活', N'문화생활', N'đời sống văn hóa', N'명사', NULL, N'Sinh hoạt thưởng thức hay hoạt động có liên quan đến văn hóa.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56984' OR KoreanWord = N'문화권')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56984', N'문화권', N'文化圈', N'문화꿘', N'vùng văn hóa', N'명사', NULL, N'Khu vực có cùng một nền văn hóa chung.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56988' OR KoreanWord = N'문화비')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56988', N'문화비', N'文化費', N'문화비', N'ngân sách văn hóa', N'명사', NULL, N'Chi phí cần thiết để phát triển văn hóa hay nghệ thuật trong ngân sách quốc gia.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56993' OR KoreanWord = N'문화원')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56993', N'문화원', N'文化院', N'문화원', N'viện văn hóa', N'명사', NULL, N'Không gian được tạo nên để có thể tiếp xúc dễ dàng với văn hóa của chính mình trong một xã hội hay tổ chức hoặc được tạo nên để có thể thực hiện các loại hình văn hóa đời sống .', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56994' OR KoreanWord = N'문화인')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56994', N'문화인', N'文化人', N'문화인', N'người có văn hóa', N'명사', NULL, N'Người có trình độ tri thức cao hoặc có giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56991' OR KoreanWord = N'문화어')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56991', N'문화어', N'文化語', N'문화어', N'tiếng chuẩn của Bắc Hàn', N'명사', NULL, N'Tiếng chuẩn được lấy làm tiêu chuẩn của đời sống ngôn ngữ ở Bắc Hàn.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56981' OR KoreanWord = N'문화 인류학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56981', N'문화 인류학', N'文化人類學', NULL, N'văn hóa nhân loại học', N'Từ vựng', NULL, N'Chuyên ngành nghiên cứu phương thức sinh hoạt, tập quán của xã hội,  chế độ... của nhân loại trên khía cạnh văn hóa.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56985' OR KoreanWord = N'문화부')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56985', N'문화부', N'文化部', N'문화부', N'ban văn hóa', N'명사', NULL, N'Bộ phận đảm trách những bài viết liên quan đến văn hóa, nghệ thuật trong một tòa báo hay đài truyền hình.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56989' OR KoreanWord = N'문화사')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56989', N'문화사', N'文化史', N'문화사', N'văn hóa sử, ngành lịch sử văn hóa', N'명사', NULL, N'Quá trình phát triển và lịch sử của văn hóa. Hoặc chuyên ngành nghiên cứu về điều đó.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56983' OR KoreanWord = N'문화계')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56983', N'문화계', N'文化界', N'문화계/문화게', N'giới văn hóa', N'명사', NULL, N'Lĩnh vực hoạt động của những người làm việc liên quan về văn hóa.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56992' OR KoreanWord = N'문화용품')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56992', N'문화용품', N'文化用品', N'문화용품', N'vật phẩm văn hóa', N'명사', NULL, N'Những vật phẩm đa dạng để thỏa mãn nhu cầu văn hóa.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_601890' OR KoreanWord = N'문화 재단')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_601890', N'문화 재단', N'文化財團', NULL, N'quỹ văn hóa', N'Từ vựng', NULL, N'Quỹ thực hiện dự án như hỗ trợ tổ chức văn hóa, nghiên cứu liên quan đến văn hóa nghệ thuật, xuất bản, v.v.. để phát triển văn hóa nghệ thuật.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600373' OR KoreanWord = N'문화 상품권')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600373', N'문화 상품권', N'文化商品券', NULL, N'phiếu quà tặng văn hóa', N'Từ vựng', NULL, N'Vé có thể sử dụng thay thế tiền mặt khi đặt vé tham dự triển lãm, biểu diễn, v.v. hoặc mua sách, v.v. vì biểu thị số tiền đã định.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600374' OR KoreanWord = N'문화 센터')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600374', N'문화 센터', N'文化center', NULL, N'trung tâm văn hóa', N'Từ vựng', NULL, N'Cơ quan có cơ sở vật chất tổng hợp và mở các khóa học để người dân địa phương có thể tận hưởng cuộc sống văn hóa.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_47557' OR KoreanWord = N'대중문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_47557', N'대중문화', N'大衆文化', N'대ː중문화', N'văn hóa đại chúng', N'명사', NULL, N'Nền văn hóa do công chúng tạo ra và tận hưởng.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_40523' OR KoreanWord = N'다문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_40523', N'다문화', N'多文化', N'다문화', N'đa văn hoá', N'명사', NULL, N'Việc văn hóa của các dân tộc hoặc các nước hòa quyện trong một xã hội.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_31695' OR KoreanWord = N'전통문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_31695', N'전통문화', N'傳統文化', N'전통문화', N'văn hóa truyền thống', N'명사', NULL, N'Văn hóa đặc trưng xuất hiện ở một nước và được lưu truyền ở nước đó.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_88603' OR KoreanWord = N'사문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_88603', N'사문화', N'死文化', N'사ː문화', N'sự bị mất hiệu lực, sự bị mất tác dụng, sự biến thành văn bản chết', N'명사', NULL, N'Việc những cái như luật pháp hay qui định bị mất hiệu lực, trở thành cái vô ích. Hoặc việc làm cho như vậy.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_74499' OR KoreanWord = N'전문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_74499', N'전문화', N'專門化', N'전문화', N'sự chuyên môn hóa', N'명사', NULL, N'Việc chuyên về hoặc thuộc về lĩnh vực nào đó. Hoặc sự trở nên như vậy.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_65854' OR KoreanWord = N'신문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_65854', N'신문화', N'新文化', N'신문화', N'văn hóa mới', N'명사', NULL, N'Văn hóa mới.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_56137' OR KoreanWord = N'물질문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_56137', N'물질문화', N'物質文化', N'물찔문화', N'văn hóa vật chất', N'명사', NULL, N'Văn hóa được tạo nên từ vật chất nhằm giúp con người có thể thích ứng với tự nhiên và tồn tại.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_76593' OR KoreanWord = N'정신문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_76593', N'정신문화', N'精神文化', N'정신문화', N'văn hóa tinh thần', N'명사', NULL, N'Văn hoá tạo nên bởi hoạt động mang tính tinh thần của con người như học thuật, tôn giáo, đạo đức, tư tưởng...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_68146' OR KoreanWord = N'외래문화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_68146', N'외래문화', N'外來文化', N'외ː래문화/웨ː래문화', N'văn hóa ngoại lai', N'명사', NULL, N'Văn hóa được du nhập từ một quốc gia khác.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_63643' OR KoreanWord = N'성문화되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_63643', N'성문화되다', N'成文化되다', N'성문화되다/성문화뒈다', N'được văn bản hóa', N'동사', NULL, N'Được thể hiện bằng chữ viết hoặc văn tự.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_54405' OR KoreanWord = N'명문화하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_54405', N'명문화하다', N'明文化하다', N'명문화하다', N'văn bản hóa, quy định thành văn', N'동사', NULL, N'Làm thành văn bản chính thức hay chế định thành luật về nghĩa vụ hay quyền lợi, qui định.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_88604' OR KoreanWord = N'사문화하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_88604', N'사문화하다', N'死文化하다', N'사ː문화하다', N'vô hiệu hóa, làm mất hiệu lực', N'동사', NULL, N'Luật hay quy tắc... mất hiệu lực nên trở thành vô dụng. Hoặc làm cho như vậy.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_63644' OR KoreanWord = N'성문화하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_63644', N'성문화하다', N'成文化하다', N'성문화하다', N'văn bản hóa', N'동사', NULL, N'Thể hiện bằng chữ viết hoặc văn tự.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_61611' OR KoreanWord = N'사문화되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_61611', N'사문화되다', N'死文化되다', N'사ː문화되다/사ː문화뒈다', N'bị vô hiệu hóa, bị mất hiệu lực', N'동사', NULL, N'Luật hay quy tắc... mất hiệu lực nên trở thành vô dụng.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_55207' OR KoreanWord = N'무형 문화재')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_55207', N'무형 문화재', N'無形文化財', NULL, N'di sản văn hóa phi vật thể', N'Từ vựng', NULL, N'Từ trước của “di sản phi vật thể”.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_74838' OR KoreanWord = N'전문화하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_74838', N'전문화하다', N'專門化하다', N'전문화하다', N'chuyên môn hóa', N'동사', NULL, N'Chuyên về hoặc thuộc về lĩnh vực nào đó. Hoặc trở nên như vậy.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_70941' OR KoreanWord = N'유형 문화재')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_70941', N'유형 문화재', N'有形文化財', NULL, N'di sản văn hóa vật thể', N'Từ vựng', NULL, N'Thuật ngữ trước đây cho “di sản văn hóa vật thể”.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_54404' OR KoreanWord = N'명문화되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_54404', N'명문화되다', N'明文化되다', N'명문화되다/명문화뒈다', N'được văn bản hóa, được quy định thành văn', N'동사', NULL, N'Nghĩa vụ hay quyền lợi, quy định... được làm thành văn bản chính thức hoặc được chế định thành luật pháp.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_74837' OR KoreanWord = N'전문화되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_74837', N'전문화되다', N'專門化되다', N'전문화되다/전문화뒈다', N'được chuyên môn hóa', N'동사', NULL, N'Trở nên chuyên về hoặc thuộc về lĩnh vực nào đó.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_72950' OR KoreanWord = N'인간문화재')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_72950', N'인간문화재', N'人間文化財', N'인간문화재', N'người lưu giữ di sản văn hóa', N'명사', NULL, N'Câu nói thường ngày nói về ''người lưu giữ di sản phi vật thể quốc gia''.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_77433' OR KoreanWord = N'지방 문화재')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_77433', N'지방 문화재', N'地方文化財', NULL, N'di sản văn hoá địa phương', N'Từ vựng', NULL, N'Di sản văn hoá mà mỗi thành phố hay tỉnh định ra rồi quản lý và bảo hộ nhằm bảo tồn văn hóa quan trọng của địa phương.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_602027' OR KoreanWord = N'유형 문화유산')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_602027', N'유형 문화유산', N'有形文化遺産', NULL, N'di sản văn hóa vật thể', N'Từ vựng', NULL, N'Di sản văn hóa như các tòa nhà, sách, tài liệu cổ, tranh vẽ và tác phẩm điêu khắc đáng được bảo tồn và truyền lại.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_49093' OR KoreanWord = N'환경')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_49093', N'환경', N'環境', N'환경', N'môi trường', N'명사', NULL, N'Trạng thái của thiên nhiên có ảnh hưởng đến con người và mọi sinh vật gồm cả con người.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_87276' OR KoreanWord = N'환경 오염')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_87276', N'환경 오염', N'環境汚染', NULL, N'sự ô nhiễm môi trường', N'Từ vựng', NULL, N'Việc môi trường xung quanh con người hay động thực vật trở nên bị bẩn bởi sự tàn phá thiên nhiên vì mục đích khai phá tài nguyên, khí thải xe hơi, nước thải nhà máy v.v...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600775' OR KoreanWord = N'환경 보호')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600775', N'환경 보호', N'環境保護', NULL, N'bảo vệ môi trường', N'Từ vựng', NULL, N'Việc ngăn chặn bị phá hủy hoặc ô nhiễm môi trường tự nhiên và chăm sóc tốt và giữ sạch sẽ.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_87273' OR KoreanWord = N'환경미화원')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_87273', N'환경미화원', N'環境美化員', N'환경미화원', N'nhân viên vệ sinh công cộng', N'명사', NULL, N'Người quét dọn vệ sinh tại đường phố, đại lộ, các tòa nhà công cộng...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600776' OR KoreanWord = N'환경적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600776', N'환경적', N'環境的', N'환경적', N'môi trường', N'명사', NULL, N'Trạng thái tự nhiên hoặc điều kiện ảnh hưởng đến sống của sinh vật. Hoặc điều có liên quan đến những tình huống ảnh hưởng đến con người.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_24788' OR KoreanWord = N'자연환경')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_24788', N'자연환경', N'自然環境', N'자연환경', N'môi trường tự nhiên', N'명사', NULL, N'Trạng thái hay điều kiện tự nhiên bao quanh cuộc sống con người như núi, sông, biển, động vật, thực vật, mưa..', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_26155' OR KoreanWord = N'가정 환경')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_26155', N'가정 환경', N'家庭環境', NULL, N'môi trường gia đình, hoàn cảnh gia đình', N'Từ vựng', NULL, N'Bầu không khí hay điều kiện của gia đình.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_62845' OR KoreanWord = N'생활 환경')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_62845', N'생활 환경', N'生活環境', NULL, N'môi trường sống', N'Từ vựng', NULL, N'Điều kiện và tình trạng xung quanh ảnh hưởng tới cuộc sống.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_80642' OR KoreanWord = N'친환경')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_80642', N'친환경', N'親環境', N'친환경', N'sự thân thiện với môi trường, sự vì môi trường', N'명사', NULL, N'Việc không làm tổn hại môi trường tự nhiên và hòa hợp với trạng thái vốn có.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_601229' OR KoreanWord = N'친환경적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_601229', N'친환경적', N'親環境的', N'친환경적', N'thân thiện với môi trường', N'명사', NULL, N'không gây tổn hại đến môi trường tự nhiên và phù hợp với trạng thái nguyên.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_58297' OR KoreanWord = N'직장')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_58297', N'직장', N'職場', N'직짱', N'cơ quan, nơi làm việc, chỗ làm', N'명사', NULL, N'Nơi nhận tiền và làm việc.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_28956' OR KoreanWord = N'직장인')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_28956', N'직장인', N'職場人', N'직짱인', N'người đi làm', N'명사', NULL, N'Người đi làm ở cơ quan.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_93417' OR KoreanWord = N'평생직장')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_93417', N'평생직장', N'平生職場', N'평생직짱', N'nơi làm việc cả đời', N'명사', NULL, N'Nơi làm việc liên tục từ lúc vào làm đến khi về hưu.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_36670' OR KoreanWord = N'건강')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_36670', N'건강', N'健康', N'건ː강', N'sự khỏe mạnh, sức khỏe', N'명사', NULL, N'Trạng thái tinh thần hay cơ thể khỏe khoắn không có gì bất thường.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_17317' OR KoreanWord = N'건강하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_17317', N'건강하다', N'健康하다', N'건ː강하다', N'khỏe mạnh, khỏe khoắn', N'형용사', NULL, N'Cơ thể hay tinh thần mạnh mẽ không có gì bất thường.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_21616' OR KoreanWord = N'건강 관리')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_21616', N'건강 관리', N'健康管理', NULL, N'sự quản lý sức khoẻ', N'Từ vựng', NULL, N'Việc nỗ lực để duy trì cơ thể ở trạng thái khoẻ mạnh và đề phòng bệnh tật.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_21671' OR KoreanWord = N'건강히')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_21671', N'건강히', N'健康히', N'건ː강히', N'một cách khoẻ khoắn, một cách khoẻ mạnh', N'부사', NULL, N'Một cách rắn rỏi không có bất thường về cơ thể hoặc tâm hồn.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_21626' OR KoreanWord = N'건강식품')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_21626', N'건강식품', N'健康食品', N'건ː강식품', N'thực phẩm sức khoẻ', N'명사', NULL, N'Thực phẩm ăn để khoẻ hơn hoặc duy trì sức khoẻ.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_21723' OR KoreanWord = N'건강식')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_21723', N'건강식', N'健康食', N'건ː강식', N'thức ăn dinh dưỡng', N'명사', NULL, N'Thức ăn chuẩn bị đặc biệt để hồi phục hoặc duy trì sức khoẻ.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_21620' OR KoreanWord = N'건강미')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_21620', N'건강미', N'健康美', N'건ː강미', N'vẻ đẹp khoẻ khoắn, cái đẹp khoẻ khoắn', N'명사', NULL, N'Vẻ đẹp được cảm nhận ở cơ thể khoẻ mạnh.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_21629' OR KoreanWord = N'건강 진단')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_21629', N'건강 진단', N'健康診斷', NULL, N'chẩn đoán sức khoẻ', N'Từ vựng', NULL, N'Việc kiểm tra tình trạng thể chất và tinh thần để đề phòng, phát hiện sớm bệnh tật hoặc duy trì sức khoẻ.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600526' OR KoreanWord = N'건강 보험')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600526', N'건강 보험', N'健康保險', NULL, N'bảo hiểm y tế', N'Từ vựng', NULL, N'Bảo hiểm bồi thường chi phí điều trị phát sinh khi có điều trị bệnh tật hoặc tai nạn.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_21786' OR KoreanWord = N'건강체')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_21786', N'건강체', N'健康體', N'건ː강체', N'cơ thể khoẻ mạnh', N'명사', NULL, N'Cơ thể rắn chắc không đau yếu về mặt thể chất, tinh thần.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_73355' OR KoreanWord = N'기술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_73355', N'기술', N'技術', N'기술', N'kỹ thuật', N'명사', NULL, N'Phương cách áp dụng lý thuyết khoa học vào thực tế và làm cho có ích đối với đời sống của con người.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32511' OR KoreanWord = N'기술자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32511', N'기술자', N'技術者', N'기술짜', N'kỹ sư, kỹ thuật viên', N'명사', NULL, N'Người có kỹ thuật mang tính chuyên môn ở lĩnh vực nào đó.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32512' OR KoreanWord = N'기술하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32512', N'기술하다', N'記述하다', N'기술하다', N'ghi chép', N'동사', NULL, N'Ghi chép lại một sự thật nào đó.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_38354' OR KoreanWord = N'기술적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_38354', N'기술적', N'技術的', N'기술쩍', N'mang tính kỹ thuật', N'관형사', NULL, N'Có liên quan đến kỹ huật hay dựa vào kỹ thuật.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_38355' OR KoreanWord = N'기술직')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_38355', N'기술직', N'技術職', N'기술직', N'nghề kỹ thuật, việc kỹ thuật', N'명사', NULL, N'Nghề nghiệp hoặc công việc trong lĩnh vực kỹ thuật.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_38341' OR KoreanWord = N'기술력')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_38341', N'기술력', N'技術力', N'기술력', N'khả năng kỹ thuật, năng lực kỹ thuật', N'명사', NULL, N'Năng lực nghiên cứu ra những cái hữu dụng cho con người hay xử lý và giải quyết vấn đề.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_38349' OR KoreanWord = N'기술되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_38349', N'기술되다', N'記述되다', N'기술되다/기술뒈다', N'được mô tả, được ghi chú lại', N'동사', NULL, N'Sự việc nào đó được ghi lại theo đúng thực tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_23691' OR KoreanWord = N'기술공')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_23691', N'기술공', N'技術工', N'기술공', N'công nhân kỹ thuật', N'명사', NULL, N'Người làm việc sử dụng kỹ thuật đặc biệt để sửa chữa hay tạo ra dụng cụ hoặc máy móc v.v ...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_23695' OR KoreanWord = N'기술진')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_23695', N'기술진', N'技術陣', N'기술찐', N'tập thể chuyên gia kỹ thuật, nhóm kỹ thuật viên, đoàn chuyên gia kỹ thuật', N'명사', NULL, N'Tổ chức gồm những người có kỹ thuật cần thiết đối với việc nào đó để làm việc đó.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_66186' OR KoreanWord = N'신기술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_66186', N'신기술', N'新技術', N'신기술', N'kỹ thuật mới', N'명사', NULL, N'Kỹ thuật mới tốt hơn kỹ thuật của trước đây.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71666' OR KoreanWord = N'의료')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71666', N'의료', N'醫療', N'의료', N'y tế, sự trị bệnh', N'명사', NULL, N'Việc chữa trị vết thương hoặc bệnh tật bằng kĩ thuật liên quan đến y học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71669' OR KoreanWord = N'의료 보험')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71669', N'의료 보험', N'醫療保險', N'의료보험', N'bảo hiểm y tế', N'Từ vựng', NULL, N'Bảo hiểm xã hội khiến cho có thể được chữa trị hoặc giảm bớt chi phí điều trị khi bị thương hay bệnh tật.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71670' OR KoreanWord = N'의료비')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71670', N'의료비', N'醫療費', N'의료비', N'chi phí điều trị, chi phí chữa trị', N'명사', NULL, N'Tiền chi trả cho việc chữa trị vết thương hay bệnh tật.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71671' OR KoreanWord = N'의료진')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71671', N'의료진', N'醫療陣', N'의료진', N'đội ngũ y bác sỹ', N'명사', NULL, N'Nhóm người chuyên chữa trị cho người bị thương hay bị bệnh.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71667' OR KoreanWord = N'의료계')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71667', N'의료계', N'醫療界', N'의료계/의료게', N'ngành y', N'명사', NULL, N'Lĩnh vực hoạt động của những người làm việc liên quan đến y tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71668' OR KoreanWord = N'의료기')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71668', N'의료기', N'醫療器', N'의료기', N'dụng cụ y tế', N'명사', NULL, N'Dụng cụ dùng trong việc chữa trị vết thương hay bệnh tật.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_90660' OR KoreanWord = N'의료인')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_90660', N'의료인', N'醫療人', N'의료인', N'y bác sĩ', N'명사', NULL, N'Người làm nghề chữa bệnh.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600203' OR KoreanWord = N'의료원')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600203', N'의료원', N'醫療院', N'의료원', N'trung tâm y tế', N'명사', NULL, N'Nơi được trang bị các thiết bị cần thiết để chẩn đoán hoặc điều trị bệnh nhân thông qua công nghệ y tế.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_55289' OR KoreanWord = N'교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_55289', N'교육', N'敎育', N'교ː육', N'sự giáo dục', N'명사', NULL, N'Việc dạy dỗ kiến thức, hiểu biết phổ thông, kỹ năng nhằm nuôi dưỡng khả năng cá nhân.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35126' OR KoreanWord = N'교육하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35126', N'교육하다', N'敎育하다', N'교ː유카다', N'giáo dục, dạy', N'동사', NULL, N'Giảng dạy kiến thức, văn hóa, kỹ thuật...để nuôi dưỡng năng lực của cá nhân.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32476' OR KoreanWord = N'교육되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32476', N'교육되다', N'敎育되다', N'교ː육뙤다/교ː육뛔다', N'được giáo dục, được đào tạo', N'동사', NULL, N'Được giảng dạy về kiến thức, văn hóa, kỹ thuật…để hình thành năng lực.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35113' OR KoreanWord = N'교육시키다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35113', N'교육시키다', N'敎育시키다', N'교ː육씨키다', N'giáo dục, dạy', N'동사', NULL, N'Làm cho được giảng dạy kiến thức, văn hóa hay kỹ thuật...để nuôi dưỡng năng lực của cá nhân.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_24060' OR KoreanWord = N'교육자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_24060', N'교육자', N'敎育者', N'교ː육짜', N'nhà giáo', N'명사', NULL, N'Người làm việc trong lĩnh vực giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_24053' OR KoreanWord = N'교육비')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_24053', N'교육비', N'敎育費', N'교ː육삐', N'phí giáo dục', N'명사', NULL, N'Chi phí dùng vào giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32475' OR KoreanWord = N'교육 대학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32475', N'교육 대학', N'敎育大學', NULL, N'trường sư phạm tiểu học', N'Từ vựng', NULL, N'Trường đại học mà có mục đích đào tạo giáo viên tiểu học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32471' OR KoreanWord = N'교육가')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32471', N'교육가', N'敎育家', N'교ː육까', N'nhà giáo dục', N'명사', NULL, N'Người làm nghề dạy hay công việc dạy.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32477' OR KoreanWord = N'교육 목표')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32477', N'교육 목표', N'敎育目標', NULL, N'mục tiêu giáo dục', N'Từ vựng', NULL, N'Điều muốn đạt được thông qua giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35120' OR KoreanWord = N'교육용')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35120', N'교육용', N'敎育用', N'교ː융뇽', N'(sự) dùng cho giáo dục, phục vụ giáo dục', N'명사', NULL, N'Việc được dùng với mục đích giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32474' OR KoreanWord = N'교육 기관')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32474', N'교육 기관', N'敎育機關', NULL, N'cơ quan giáo dục', N'Từ vựng', NULL, N'Tổ chức làm việc liên quan đến giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35115' OR KoreanWord = N'교육 실습')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35115', N'교육 실습', N'敎育實習', NULL, N'thực tập giảng dạy', N'Từ vựng', NULL, N'Quá trình sinh viên định trở thành giáo viên đến trường học và trải nghiệm hoạt động giảng dạy trong khoảng thời gian nhất định.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35117' OR KoreanWord = N'교육열')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35117', N'교육열', N'敎育熱', N'교ː융녈', N'nhiệt huyết giáo dục', N'명사', NULL, N'Nhiệt huyết đối với giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35111' OR KoreanWord = N'교육부')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35111', N'교육부', N'敎育部', N'교ː육뿌', N'Bộ giáo dục', N'명사', NULL, N'Ban ngành của chính phủ đảm nhận công việc có liên quan tới giáo dục của một quốc gia.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32473' OR KoreanWord = N'교육 과정')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32473', N'교육 과정', N'敎育課程', NULL, N'chương trình giảng dạy', N'Từ vựng', NULL, N'Sự tổ chức một cách hệ thống nội dung giáo dục và hoạt động học tập được chọn lọc nhằm đạt được mục tiêu giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35122' OR KoreanWord = N'교육적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35122', N'교육적', N'敎育的', N'교ː육쩍', N'tính giáo dục', N'명사', NULL, N'Việc liên quan tới giáo dục hoặc có ích cho giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35124' OR KoreanWord = N'교육청')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35124', N'교육청', N'敎育廳', N'교ː육청', N'Sở giáo dục', N'명사', NULL, N'Cơ quan đảm nhận công việc liên quan tới giáo dục của trường học, tính theo đơn vị thành phố hoặc quận huyện.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35127' OR KoreanWord = N'교육학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35127', N'교육학', N'敎育學', N'교ː유칵', N'giáo dục học', N'명사', NULL, N'Môn khoa học nghiên cứu lý luận liên quan tới giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32472' OR KoreanWord = N'교육계')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32472', N'교육계', N'敎育界', N'교ː육꼐/교ː육께', N'hệ thống giáo dục, khối giáo dục', N'명사', NULL, N'Lĩnh vực hoạt động của những người làm việc liên quan đến giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35123' OR KoreanWord = N'교육 철학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35123', N'교육 철학', N'敎育哲學', NULL, N'triết học sư phạm', N'Từ vựng', NULL, N'Môn khoa học nghiên cứu mang tính triết học về nguyên lý cơ bản, mục đích và khái niệm của giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_32478' OR KoreanWord = N'교육법')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_32478', N'교육법', N'敎育法', N'교ː육뻡', N'luật giáo dục', N'명사', NULL, N'Quy luật cơ bản về giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_35125' OR KoreanWord = N'교육 평가')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_35125', N'교육 평가', N'敎育評價', NULL, N'việc đánh giá giáo dục', N'Từ vựng', NULL, N'Việc phán đoán và đo lường mức độ học tập và phát triển của người học phản ánh trong mục tiêu giáo dục.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600820' OR KoreanWord = N'교육감')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600820', N'교육감', N'敎育監', N'교ː육깜', N'cán bộ quản lý giáo dục', N'명사', NULL, N'Chức vụ quản lý hoặc chỉ đạo các vấn đề liên quan đến giáo dục ở tỉnh, thành phố. Hoặc người làm công việc như vậy.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600054' OR KoreanWord = N'교육생')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600054', N'교육생', N'敎育生', N'교ː육쌩', N'thực tập sinh', N'명사', NULL, N'Người được đào tạo.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600057' OR KoreanWord = N'교육원')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600057', N'교육원', N'敎育院', N'교ː유권', N'Trung tâm đào tạo', N'명사', NULL, N'Cơ quan dạy kiến thức và kỹ năng riêng biệt.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600059' OR KoreanWord = N'교육장')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600059', N'교육장', N'敎育場', N'교ː육짱', N'địa điểm đào tạo', N'명사', NULL, N'Nơi gắn kết mọi người và dạy kiến ​​thức, văn hóa và kỹ năng, v.v.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_25833' OR KoreanWord = N'가정 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_25833', N'가정 교육', N'家庭敎育', NULL, N'giáo dục gia đình', N'Từ vựng', NULL, N'Việc hàng ngày người lớn trong nhà dạy cho bọn trẻ thái độ, thói quen, lễ nghĩa… cần thiết cho cuộc sống.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_75588' OR KoreanWord = N'조기 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_75588', N'조기 교육', N'早期敎育', NULL, N'sự giáo dục sớm', N'Từ vựng', NULL, N'Sự giáo dục được thực hiện với chương trình đào tạo nhất định, dành cho đối tượng là trẻ em trước khi vào lớp một nhưng đã có khả năng trí tuệ phát triển sớm.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_81250' OR KoreanWord = N'평생 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_81250', N'평생 교육', N'平生敎育', NULL, N'giáo dục thường xuyên', N'Từ vựng', NULL, N'Quan điểm việc giáo dục con người phải được thực hiện liên tục trong quá trình sống trong gia đình, nhà trường, xã hội.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_77535' OR KoreanWord = N'중등 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_77535', N'중등 교육', N'中等敎育', N'중등교육', N'giáo dục trung học', N'명사', NULL, N'Giáo dục của trường trung học cơ sở và trường phổ thông trung học, là giai đoạn tiếp theo sau khi kết thúc giáo dục tiểu học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_80512' OR KoreanWord = N'초등 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_80512', N'초등 교육', N'初等敎育', NULL, N'giáo dục tiểu học', N'Từ vựng', NULL, N'Giáo dục cơ bản và sơ khai nhất, giống như sự giáo dục ở trường tiểu học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_70573' OR KoreanWord = N'유아 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_70573', N'유아 교육', N'幼兒敎育', NULL, N'giáo dục mầm non', N'Từ vựng', NULL, N'Giáo dục dành cho trẻ em trước khi vào trường tiểu học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_83010' OR KoreanWord = N'특수 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_83010', N'특수 교육', N'特殊敎育', NULL, N'giáo dục đặc thù', N'Từ vựng', NULL, N'Giáo dục dành cho trẻ em có tài năng đặc biệt hoặc khuyết thiều về mặt cơ thể, tinh thần.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600592' OR KoreanWord = N'사전 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600592', N'사전 교육', N'事前敎育', NULL, N'đào tạo nhân viên', N'Từ vựng', NULL, N'Trước khi bắt đầu nhiệm vụ, giảng dạy những kiến ​​thức, kỹ năng liên quan đến nhiệm vụ đó.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_62034' OR KoreanWord = N'사교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_62034', N'사교육', N'私敎育', N'사교육', N'sự dạy tư, sự dạy thêm', N'명사', NULL, N'Sự giáo dục được tiến hành bằng chi phí do cá nhân chi trả ở các cơ sở do cá nhân thành lập giống như trung tâm dạy thêm v.v...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_19873' OR KoreanWord = N'공교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_19873', N'공교육', N'公敎育', N'공교육', N'giáo dục công', N'명사', NULL, N'Giáo dục học đường do nhà nước hay các đoàn thể chính quyền địa phương quản lý và điều hành.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_74457' OR KoreanWord = N'재교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_74457', N'재교육', N'再敎育', N'재ː교육', N'sự tái giáo dục, sự giáo dục lại, sự tái đào tạo', N'명사', NULL, N'Việc giáo dục mang tính chuyên môn hơn đối với những người đã có nghề nghiệp hoặc đã được học xong về kĩ năng hay kiến thức.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_71673' OR KoreanWord = N'의무 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_71673', N'의무 교육', N'義務敎育', NULL, N'(sự) giáo dục bắt buộc', N'Từ vựng', NULL, N'Giáo dục phổ thông phải được tiếp nhận mang tính nghĩa vụ  khi đến độ tuổi nhất định theo luật định của nhà nước.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_68432' OR KoreanWord = N'영재 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_68432', N'영재 교육', N'英才敎育', NULL, N'giáo dục năng khiếu, giáo dục tài năng', N'Từ vựng', NULL, N'Giáo dục trẻ em có tài năng vượt trội để phát triển một cách xuất sắc hơn.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_63103' OR KoreanWord = N'성교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_63103', N'성교육', N'性敎育', N'성ː교육', N'giáo dục giới tính', N'명사', NULL, N'Giáo dục để dạy tri thức đúng đắn về tình dục cho trẻ em đang lớn.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_74810' OR KoreanWord = N'전인 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_74810', N'전인 교육', N'全人敎育', NULL, N'sự giáo dục toàn diện', N'Từ vựng', NULL, N'Sự giáo dục với mục đích nhằm phát triển một cách cân đối tính cách và năng khiếu của con người, chứ không phải chỉ chú trọng vào việc dạy dỗ kiến thức hay kỹ năng v.v...', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600367' OR KoreanWord = N'무상 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600367', N'무상 교육', N'無償敎育', NULL, N'giáo dục miễn phí', N'Từ vựng', NULL, N'Giáo dục thực hiện miễn phí mà không cần trả giá.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_600029' OR KoreanWord = N'고등 교육')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_600029', N'고등 교육', N'高等敎育', NULL, N'giáo dục đại học', N'Từ vựng', NULL, N'Trình độ học vấn cao nhất dạy kiến ​​thức hoặc kỹ năng chuyên ngành, chẳng hạn như trường đại học hoặc sau đại học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_62035' OR KoreanWord = N'사교육비')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_62035', N'사교육비', N'私敎育費', N'사교육삐', N'tiền học thêm', N'명사', NULL, N'Tiền trả cho việc học gia sư hoặc đi học ở các trung tâm dạy thêm, ngoài học phí ở trường học.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_2_19876' OR KoreanWord = N'공교육비')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_2_19876', N'공교육비', N'公敎育費', N'공교육삐', N'chi phí giáo dục công', N'명사', NULL, N'Chi phí đưa vào giáo dục học đường do nhà nước quản lý.', N'TOPIK II', N'Trung cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62378' OR KoreanWord = N'사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62378', N'사회', N'社會', N'사회/사훼', N'xã hội, cộng đồng', N'명사', NULL, N'Tập hợp những người có giai cấp, nghề nghiệp, thân phận tương tự hợp lại,  tạo thành.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_15671' OR KoreanWord = N'사회자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_15671', N'사회자', N'司會者', N'사회자/사훼자', N'người dẫn chương trình', N'명사', NULL, N'Người dẫn dắt chương trình trong buổi lễ, hội nghị hay cuộc họp hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62129' OR KoreanWord = N'사회적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62129', N'사회적', N'社會的', N'사회적/사훼적', N'tính xã hội', N'명사', NULL, N'Cái có tính xã hội hoặc có liên quan đến xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_15670' OR KoreanWord = N'사회생활')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_15670', N'사회생활', N'社會生活', N'사회생활/사훼생활', N'đời sống xã hội', N'명사', NULL, N'Đời sống cộng đồng với quan hệ của nhiều người trong xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61585' OR KoreanWord = N'사회 복지')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61585', N'사회 복지', N'社會福祉', NULL, N'phúc lợi xã hội', N'Từ vựng', NULL, N'Chính sách xã hội và công trình hỗ trợ xuyên suốt mọi lĩnh vực của đời sống xã hội như giáo dục, văn hóa, y tế, lao động… nhằm nâng cao đời sống của người dân và đảm bảo xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61581' OR KoreanWord = N'사회 문제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61581', N'사회 문제', N'社會問題', NULL, N'vấn đề xã hội', N'Từ vựng', NULL, N'Tất cả vấn đề xảy ra do mâu thuẫn hoặc sự khiếm khuyết của chế độ xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61586' OR KoreanWord = N'사회봉사')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61586', N'사회봉사', N'社會奉仕', N'사회봉사/사훼봉사', N'hoạt động từ thiện xã hội', N'명사', NULL, N'Sự hỗ trợ nguồn lực hoặc trao gửi tiền mặt hoặc đồ vật vì lợi ích hay phúc lợi của xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61579' OR KoreanWord = N'사회단체')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61579', N'사회단체', N'社會團體', N'사회단체/사훼단체', N'đoàn thể xã hội, tổ chức xã hội', N'명사', NULL, N'Đoàn thể lập ra để giải quyết nhiều vấn đề của xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61576' OR KoreanWord = N'사회 계층')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61576', N'사회 계층', N'社會階層', NULL, N'giai tầng xã hội, tầng lớp xã hội', N'Từ vựng', NULL, N'Nhóm người được phân chia theo tiêu chí về tài sản, trình độ giáo dục, nghề nghiệp... trong một xã hội và có chung thái độ, ý thức hay tập quán sống...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61587' OR KoreanWord = N'사회사업')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61587', N'사회사업', N'社會事業', N'사회사업/사훼사업', N'công tác xã hội', N'명사', NULL, N'Công việc do tổ chức hay cá nhân thực hiện nhằm cải thiện đời sống của những người dân thường và giúp đỡ những người gặp hoàn cảnh khó khăn.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62131' OR KoreanWord = N'사회 제도')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62131', N'사회 제도', N'社會制度', NULL, N'chế độ xã hội', N'Từ vựng', NULL, N'Hệ thống quy phạm về kinh tế, pháp luật, tôn giáo, đạo đức, tập quán... được ủng hộ bởi các thành viên xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62140' OR KoreanWord = N'사회화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62140', N'사회화', N'社會化', N'사회화/사훼화', N'(sự) xã hội hóa', N'명사', NULL, N'Sự trở nên có tính chất xã hội để con người với tư cách là một thành viên của xã hội có thể sinh hoạt. Hoặc việc như vậy.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61593' OR KoreanWord = N'사회성')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61593', N'사회성', N'社會性', N'사회썽/사훼썽', N'tính xã hội', N'명사', NULL, N'Tính chất mà con người thích nghi với xã hội và hòa hợp với người khác một cách hòa đồng và cấu thành tập thể để cùng sinh sống.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_15672' OR KoreanWord = N'사회주의')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_15672', N'사회주의', N'社會主義', N'사회주의/사훼주이', N'chủ nghĩa xã hội', N'명사', NULL, N'Tư tưởng không công nhận tài sản tư nhân và xã hội hóa phương tiện sản xuất để thực hiện một chế độ xã hội vượt qua chủ nghĩa tư bản. Hoặc cuộc vận động như thế.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62141' OR KoreanWord = N'사회화하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62141', N'사회화하다', N'社會化하다', N'사회화하다/사훼화하다', N'xã hội hóa', N'동사', NULL, N'Trở nên có tính chất xã hội để con người với tư cách là một thành viên của xã hội có thể sinh hoạt. Hoặc làm cho có tính chất như vậy.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_91919' OR KoreanWord = N'사회화되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_91919', N'사회화되다', N'社會化되다', N'사회화되다/사훼화뒈다', N'được xã hội hóa', N'동사', NULL, N'Trở nên có tính chất xã hội để con người với tư cách là một thành viên của xã hội có thể sinh hoạt.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61578' OR KoreanWord = N'사회 과학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61578', N'사회 과학', N'社會科學', NULL, N'khoa học xã hội', N'Từ vựng', NULL, N'Môn khoa học nghiên cứu những quy luật khách quan ảnh hưởng tới hiện tượng xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61589' OR KoreanWord = N'사회악')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61589', N'사회악', N'社會惡', N'사회악/사훼악', N'tệ nạn xã hội', N'명사', NULL, N'Những việc làm phát sinh mâu thuẫn và gây tổn hại tới toàn thể thành viên cộng đồng xã hội như đánh bạc, mại dâm, nghèo túng, tội phạm v.v...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61584' OR KoreanWord = N'사회 보장 제도')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61584', N'사회 보장 제도', N'社會保障制度', NULL, N'chế độ cứu trợ xã hội', N'Từ vựng', NULL, N'Chế độ mà quốc gia hỗ trợ về kinh tế cho đời sống của những người gặp phải khó khăn như bệnh tật, tai họa, thất nghiệp...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_15673' OR KoreanWord = N'사회학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_15673', N'사회학', N'社會學', N'사회학/사훼학', N'xã hội học', N'명사', NULL, N'Ngành học nghiên cứu nguyên lý của cấu trúc và các hiện tượng xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61588' OR KoreanWord = N'사회상')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61588', N'사회상', N'社會相', N'사회상/사훼상', N'bộ mặt xã hội', N'명사', NULL, N'Hình ảnh hay trạng thái thực tế của xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62137' OR KoreanWord = N'사회주의 국가')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62137', N'사회주의 국가', N'社會主義國家', NULL, N'quốc gia xã hội chủ nghĩa', N'Từ vựng', NULL, N'Quốc gia phản đối chế độ  tài sản tư hữu và lấy tư tưởng kinh tế mong muốn thực hiện một xã hội bình đẳng về mặt kinh tế làm cơ sở.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62198' OR KoreanWord = N'사회인')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62198', N'사회인', N'社會人', N'사회인/사훼인', N'con người  trong xã hội, thành viên trong xã hội', N'명사', NULL, N'Cá nhân với tư cách là thành viên của xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61583' OR KoreanWord = N'사회 보장')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61583', N'사회 보장', N'社會保障', NULL, N'sự đảm bảo xã hội', N'Từ vựng', NULL, N'Sự bảo đảm về kinh tế mà quốc gia vận hành xuyên suốt các lĩnh vực như bảo hiểm xã hội, bảo vệ cuộc sống, vệ sinh công cộng... nhằm giữ gìn quyền sinh tồn của người dân.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61591' OR KoreanWord = N'사회의식')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61591', N'사회의식', N'社會意識', N'사회의식/사훼이식', N'ý thức xã hội', N'명사', NULL, N'Ý thức thuộc về đạo đức, tập quán, ý niệm mà thành viên trong xã hội đều có chung và chi phối suy nghĩ hoặc hành động của cá nhân một cách căn bản.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61580' OR KoreanWord = N'사회면')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61580', N'사회면', N'社會面', N'사회면/사훼면', N'trang xã hội', N'명사', NULL, N'Trang giấy đăng tin tức liên quan đến xã hội của tờ báo.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61590' OR KoreanWord = N'사회 운동')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61590', N'사회 운동', N'社會運動', NULL, N'phong trào xã hội', N'Từ vựng', NULL, N'Phong trào mang tính tự phát, có tổ chức và mang tính tập thể, được thực hiện một cách liên tục nhằm thay đổi thể chế xã hội một cách căn bản hoặc giải quyết những vấn đề xã hội cụ thể.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62139' OR KoreanWord = N'사회 현상')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62139', N'사회 현상', N'社會現象', NULL, N'hiện tượng xã hội', N'Từ vựng', NULL, N'Tất cả những hiện tượng xảy ra do sinh hoạt xã hội của con người như kinh tế, đạo đức, pháp luật, tôn giáo...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62130' OR KoreanWord = N'사회 정의')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62130', N'사회 정의', N'社會正義', NULL, N'chính nghĩa xã hội', N'Từ vựng', NULL, N'Luân lí mang tính xã hội đúng đắn phải được bảo đảm để mọi người dân có thể hưởng thụ cuộc sống nhân ái và bình đẳng về mặt xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62138' OR KoreanWord = N'사회 질서')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62138', N'사회 질서', N'社會秩序', NULL, N'trật tự xã hội', N'Từ vựng', NULL, N'Trạng thái mà nhiều yếu tố và tập thể cấu thành xã hội tạo nên sự cân bằng một cách nhất định và hài hòa.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61582' OR KoreanWord = N'사회 변동')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61582', N'사회 변동', N'社會變動', NULL, N'sự biến động xã hội', N'Từ vựng', NULL, N'Hiện tượng mà cấu trúc hay trật tự của một xã hội bị thay đổi một phần hoặc toàn bộ.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_601932' OR KoreanWord = N'사회 보험')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_601932', N'사회 보험', N'社會保險', NULL, N'bảo hiểm xã hội', N'Từ vựng', NULL, N'Bảo hiểm mang tính chất cưỡng chế được nhà nước và đoàn thể tự trị địa phương bảo đảm để đề phòng rủi ro xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_600134' OR KoreanWord = N'사회 통념')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_600134', N'사회 통념', N'社會通念', NULL, N'quan niệm thông thường về xã hội', N'Từ vựng', NULL, N'Ý tưởng chung được biết đến rộng rãi trong xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_600135' OR KoreanWord = N'사회 환원')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_600135', N'사회 환원', N'社會還元', NULL, N'sự hoàn lại cho xã hội', N'Từ vựng', NULL, N'Việc trả lại cho xã hội một phần lợi ích thu được từ cá nhân, tổ chức, doanh nghiệp, v.v..', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_600136' OR KoreanWord = N'사회주의자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_600136', N'사회주의자', N'社會主義者', N'사회주의자/사훼주이자', N'người theo chủ nghĩa xã hội', N'명사', NULL, N'Người ủng hộ hoặc đi theo ý tưởng hiện thực hóa hệ thống xã hội vượt xa chủ nghĩa tư bản bằng cách xã hội hóa các phương tiện sản xuất mà không công nhận tài sản cá nhân.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_87136' OR KoreanWord = N'현대 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_87136', N'현대 사회', N'現代社會', NULL, N'xã hội hiện đại', N'Từ vựng', NULL, N'Xã hội ngày nay.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_22714' OR KoreanWord = N'공동 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_22714', N'공동 사회', N'共同社會', NULL, N'xã hội cộng đồng', N'Từ vựng', NULL, N'Tập thể gắn kết với nhau một cách tự nhiên dựa trên mối quan hệ huyết thống, mối quan hệ cùng quê, tôn giáo...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_85245' OR KoreanWord = N'시사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_85245', N'시사회', N'試寫會', N'시ː사회/시ː사훼', N'cuộc xem trước, cuộc duyệt trước', N'명사', NULL, N'Nhóm tập họp để cho một số người xem trước những thứ như quảng cáo hoặc phim và đánh giá trước khi đưa rộng rãi ra công chúng.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_75794' OR KoreanWord = N'정보화 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_75794', N'정보화 사회', N'情報化社會', NULL, N'xã hội thông tin hóa', N'Từ vựng', NULL, N'Xã hội nơi thông tin trở thành nguồn tài nguyên quan trọng, tạo nên các giá trị và dẫn dắt nền kinh tế hoặc xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_71989' OR KoreanWord = N'이사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_71989', N'이사회', N'理事會', N'이ː사회/이ː사훼', N'hội đồng quản trị', N'명사', NULL, N'Cơ quan được cấu thành bởi các giám đốc, ra quyết định liên quan đến việc thực hiện nghiệp vụ của công ty.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_57056' OR KoreanWord = N'문명사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_57056', N'문명사회', N'文明社會', N'문명사회/문명사훼', N'xã hội văn minh', N'명사', NULL, N'Xã hội phát triển cao về khoa học kỹ thuật và giàu vật chất, đồng thời tiêu chuẩn văn hóa và ý thức của con người cao.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_15215' OR KoreanWord = N'계급 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_15215', N'계급 사회', N'階級社會', NULL, N'xã hội phân biệt giai cấp', N'Từ vựng', NULL, N'Xã hội trong đó sự khác biệt giữa các giai cấp được phân chia rạch ròi.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61971' OR KoreanWord = N'산업 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61971', N'산업 사회', N'産業社會', NULL, N'xã hội công nghiệp', N'Từ vựng', NULL, N'Xã hội mà công nghiệp làm trọng tâm của nền kinh tế, lấy sản xuất hàng loạt và tiêu dùng số lượng lớn làm nền tảng.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_59884' OR KoreanWord = N'봉건 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_59884', N'봉건 사회', N'封建社會', NULL, N'xã hội phong kiến', N'Từ vựng', NULL, N'Xã hội dựa trên phương thức sản xuất mà vua hay chư hầu… cho nông nô canh tác trên đất của mình rồi thu gom nông sản vào thời Trung cổ.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_59611' OR KoreanWord = N'복지 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_59611', N'복지 사회', N'福祉社會', NULL, N'xã hội phúc lợi', N'Từ vựng', NULL, N'Xã hội mà trong đó toàn thể người dân đều thoát khỏi cái nghèo, được đảm bảo quyền lợi có thể sống ở một tiêu chuẩn nhất định.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_61704' OR KoreanWord = N'상류 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_61704', N'상류 사회', N'上流社會', NULL, N'xã hội thượng lưu, giới thượng lưu', N'Từ vựng', NULL, N'Xã hội của những người có địa vị xã hội hay mức sống... cao.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_64422' OR KoreanWord = N'선진 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_64422', N'선진 사회', N'先進社會', NULL, N'xã hội tiên tiến', N'Từ vựng', NULL, N'Xã hội có thu nhập cá nhân cao, văn minh và văn hóa phát triển hơn xã hội khác.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_69963' OR KoreanWord = N'원시 사회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_69963', N'원시 사회', N'原始社會', NULL, N'xã hội nguyên thủy', N'Từ vựng', NULL, N'Xã hội trong thời đại mà văn hóa chưa phát triển.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_25329' OR KoreanWord = N'철학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_25329', N'철학', N'哲學', N'철학', N'triết học', N'명사', NULL, N'Ngành khoa học nghiên cứu nguyên lí căn bản về thế giới và con người.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_25340' OR KoreanWord = N'철학적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_25340', N'철학적', N'哲學的', N'철학쩍', N'tính triết học', N'명사', NULL, N'Những gì liên quan đến triết học hoặc dựa trên cơ sở triết học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_25334' OR KoreanWord = N'철학자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_25334', N'철학자', N'哲學者', N'철학짜', N'triết gia', N'명사', NULL, N'Người chuyên nghiên cứu triết học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_77360' OR KoreanWord = N'철학가')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_77360', N'철학가', N'哲學家', N'철학까', N'nhà triết học', N'명사', NULL, N'Người nghiên cứu triết học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_73025' OR KoreanWord = N'인생철학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_73025', N'인생철학', N'人生哲學', N'인생철학', N'triết lí nhân sinh', N'명사', NULL, N'Thái độ mang tính thực tiễn về nhân sinh.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_600846' OR KoreanWord = N'동양 철학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_600846', N'동양 철학', N'東洋哲學', NULL, N'triết học phương Đông', N'Từ vựng', NULL, N'Triết học nảy sinh và phát triển tại các nước phương Đông như Hàn Quốc, Trung Quốc, Ấn Độ, v.v.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_75623' OR KoreanWord = N'정책')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_75623', N'정책', N'政策', N'정책', N'chính sách', N'명사', NULL, N'Phương pháp nhằm đạt được mục đích chính trị.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_75625' OR KoreanWord = N'정책적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_75625', N'정책적', N'政策的', N'정책쩍', N'tính chính sách', N'명사', NULL, N'Cái có liên quan đến chính sách.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_64118' OR KoreanWord = N'쇄국 정책')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_64118', N'쇄국 정책', N'鎖國政策', NULL, N'chính sách bế quan tỏa cảng, chính sách đóng cửa nền kinh tế', N'Từ vựng', NULL, N'Chính sách cấm hoạt động thương mại và ngoại giao với nước khác.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_43864' OR KoreanWord = N'긴축 정책')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_43864', N'긴축 정책', N'緊縮政策', NULL, N'chính sách thắt lưng buộc bụng, chính sách thắt chặt tài chính, chính sách cắt giảm', N'Từ vựng', NULL, N'Chính sách cắt giảm tối thiểu ngân sách quốc gia.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_62879' OR KoreanWord = N'연구')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_62879', N'연구', N'硏究', N'연ː구', N'sự nghiên cứu', N'명사', NULL, N'Việc điều tra và phân tích chi tiết về sự vật hay công việc nào đó để làm sáng tỏ sự thật liên quan đến nó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_58171' OR KoreanWord = N'연구하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_58171', N'연구하다', N'硏究하다', N'연ː구하다', N'nghiên cứu', N'동사', NULL, N'Khảo sát và phân tích chi tiết để tìm ra sự thật liên quan đến một sự vật hay một sự việc nào đó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_13976' OR KoreanWord = N'연구원')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_13976', N'연구원', N'硏究員', N'연ː구원', N'nhà nghiên cứu', N'명사', NULL, N'Người làm việc trong lĩnh vực nghiên cứu chuyên môn.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67443' OR KoreanWord = N'연구소')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67443', N'연구소', N'硏究所', N'연ː구소', N'viện nghiên cứu', N'명사', NULL, N'Cơ quan chuyên làm công việc khảo sát và phân tích chi tiết về công việc hoặc sự vật nào đó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_13975' OR KoreanWord = N'연구실')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_13975', N'연구실', N'硏究室', N'연ː구실', N'phòng nghiên cứu', N'명사', NULL, N'Phòng được sử dụng để nghiên cứu chuyên môn.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67446' OR KoreanWord = N'연구자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67446', N'연구자', N'硏究者', N'연ː구자', N'nhà nghiên cứu', N'명사', NULL, N'Người khảo sát và phân tích chi tiết về công việc hay sự vật nào đó nhằm làm sáng tỏ sự thật liên quan đến điều đó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67442' OR KoreanWord = N'연구생')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67442', N'연구생', N'硏究生', N'연ː구생', N'sinh viên cao học, nghiên cứu sinh', N'명사', NULL, N'Sinh viên đã tốt nghiệp đại học và nghiên cứu thêm ở các cơ quan nghiên cứu để nhận được học vị.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67440' OR KoreanWord = N'연구되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67440', N'연구되다', N'硏究되다', N'연ː구되다/연ː구뒈다', N'được nghiên cứu', N'동사', NULL, N'Công việc hay sự vật nào đó được khảo sát và được phân tích chi tiết để làm rõ sự thật liên quan đến nó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67441' OR KoreanWord = N'연구비')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67441', N'연구비', N'硏究費', N'연ː구비', N'phí nghiên cứu', N'명사', NULL, N'Chi phí dùng trong việc khảo sát và phân tích chi tiết về sự vật hay việc nào đó để làm rõ sự thật liên quan đến nó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67447' OR KoreanWord = N'연구회')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67447', N'연구회', N'硏究會', N'연ː구회/연ː구훼', N'Hội nghiên cứu', N'명사', NULL, N'Nhóm tụ họp để thảo luận và trao đổi ý kiến với mục đích nghiên cứu.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_20592' OR KoreanWord = N'연구용')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_20592', N'연구용', N'硏究用', N'연ː구용', N'sự dùng cho nghiên cứu', N'명사', NULL, N'Việc được sử dụng vào việc nghiên cứu.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67444' OR KoreanWord = N'연구 수업')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67444', N'연구 수업', N'硏究授業', NULL, N'lớp học về phương pháp nghiên cứu giảng dạy', N'Từ vựng', NULL, N'Lớp học mà giáo viên tiến hành một cách công khai nhằm tìm ra phương pháp giảng dạy học tập mang tính hiệu quả.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_601942' OR KoreanWord = N'연구진')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_601942', N'연구진', N'硏究陣', N'연ː구진', N'nhà nghiên cứu', N'명사', NULL, N'Tổ chức chuyên nghiệp được thành lập để nghiên cứu.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70841' OR KoreanWord = N'전통')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70841', N'전통', N'傳統', N'전통', N'truyền thống', N'명사', NULL, N'Kiểu mẫu hành động, tập quán, tư tưởng được tạo ra một cách cố hữu và được truyền lại từ đời trước trong cộng đồng hay tập thể nào đó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70843' OR KoreanWord = N'전통적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70843', N'전통적', N'傳統的', N'전통적', N'tính truyền thống', N'명사', NULL, N'Cái được truyền lại từ đời trước trong cộng đồng hay tập thể nào đó.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_600865' OR KoreanWord = N'전통술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_600865', N'전통술', N'傳統술', N'전통술', N'rượu truyền thống', N'명사', NULL, N'Rượu được làm bằng phương pháp đã có từ rất lâu.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_600305' OR KoreanWord = N'전통차')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_600305', N'전통차', N'傳統차', N'전통차', N'trà truyền thống', N'명사', NULL, N'Trà được pha hoặc uống theo phương pháp truyền lại từ xa xưa.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_75083' OR KoreanWord = N'전통미')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_75083', N'전통미', N'傳統美', N'전통미', N'vẻ đẹp truyền thống', N'명사', NULL, N'Vẻ đẹp được truyền giữ lại mang tính truyền thống.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_600276' OR KoreanWord = N'전통주')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_600276', N'전통주', N'傳統酒', N'전통주', N'rượu truyền thống', N'명사', NULL, N'Rượu được làm bằng phương pháp đã có từ rất lâu.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_14458' OR KoreanWord = N'법률')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_14458', N'법률', N'法律', N'범뉼', N'pháp luật, quy định của pháp luật', N'명사', NULL, N'Những quy tắc hay mệnh lệnh do nhà nước làm ra và toàn dân nhất định phải giữ gìn.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_58748' OR KoreanWord = N'법률적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_58748', N'법률적', N'法律的', N'범뉼쩍', N'tính pháp lý', N'명사', NULL, N'Cái có liên quan tới luật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_58742' OR KoreanWord = N'법률가')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_58742', N'법률가', N'法律家', N'범뉼가', N'luật sư, luật gia', N'명사', NULL, N'Người chuyên làm việc nghiên cứu, giải thích và ứng dụng luật vào xã hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_58745' OR KoreanWord = N'법률안')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_58745', N'법률안', N'法律案', N'범뉴란', N'dự thảo luật', N'명사', NULL, N'Đề án hoặc văn bản điều chỉnh theo từng hạng mục định làm thành luật rồi trình lên quốc hội.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70565' OR KoreanWord = N'예술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70565', N'예술', N'藝術', N'예ː술', N'nghệ thuật', N'명사', NULL, N'Học vấn và kĩ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_14150' OR KoreanWord = N'예술적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_14150', N'예술적', N'藝術的', N'예ː술쩍', N'tính nghệ thuật', N'명사', NULL, N'Việc có đặc tính của nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70566' OR KoreanWord = N'예술가')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70566', N'예술가', N'藝術家', N'예ː술가', N'nghệ sỹ, nghệ nhân', N'명사', NULL, N'Người sáng tác hoặc thể hiện tác phẩm nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_90650' OR KoreanWord = N'예술 대학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_90650', N'예술 대학', N'藝術大學', NULL, N'đại học nghệ thuật', N'Từ vựng', NULL, N'Trường đại học chuyên ngành đào tạo các môn nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70570' OR KoreanWord = N'예술성')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70570', N'예술성', N'藝術性', N'예ː술썽', N'tính nghệ thuật', N'명사', NULL, N'Tính chất mang tính nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70575' OR KoreanWord = N'예술품')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70575', N'예술품', N'藝術品', N'예ː술품', N'tác phẩm nghệ thuật', N'명사', NULL, N'Tác phẩm có giá trị về mặt nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70568' OR KoreanWord = N'예술미')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70568', N'예술미', N'藝術美', N'예ː술미', N'vẻ đẹp nghệ thuật', N'명사', NULL, N'Vẻ đẹp thể hiện thông qua tác phẩm nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_70567' OR KoreanWord = N'예술계')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_70567', N'예술계', N'藝術界', N'예ː술계/예ː술게', N'giới nghệ sỹ', N'명사', NULL, N'Lĩnh vực hoạt động của những người làm việc liên quan đến nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_89420' OR KoreanWord = N'예술제')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_89420', N'예술제', N'藝術祭', N'예ː술쩨', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', N'명사', NULL, N'Lễ công bố hoặc công diễn âm nhạc, kịch, vũ đạo, văn học v.v...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_601082' OR KoreanWord = N'예술단')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_601082', N'예술단', N'藝術團', N'예ː술딴', N'đoàn nghệ thuật', N'명사', NULL, N'Tập thể hoặc nhóm biểu diễn âm nhạc, sân khấu, khiêu vũ, v.v.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_601083' OR KoreanWord = N'예술인')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_601083', N'예술인', N'藝術人', N'예ː수린', N'người nghệ thuật', N'명사', NULL, N'Người làm nghề sáng tạo hoặc thể hiện các tác phẩm nghệ thuật.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_55940' OR KoreanWord = N'무대 예술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_55940', N'무대 예술', N'舞臺藝術', NULL, N'nghệ thuật sân khấu', N'Từ vựng', NULL, N'Nghệ thuật biểu diễn trên sân khấu như kịch, âm nhạc, múa...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_67223' OR KoreanWord = N'언어 예술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_67223', N'언어 예술', N'言語藝術', NULL, N'nghệ thuật ngôn từ', N'Từ vựng', NULL, N'Nghệ thuật lấy lời nói hay bài văn như thơ, tiểu thuyết, kịch làm phương tiện biểu hiện.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_76227' OR KoreanWord = N'종합 예술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_76227', N'종합 예술', N'綜合藝術', NULL, N'nghệ thuật tổng hợp', N'Từ vựng', NULL, N'Nghệ thuật được hình thành bởi sự tập hợp nhiều yếu tố mang tính nghệ thuật ở các lĩnh vực khác nhau.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_74800' OR KoreanWord = N'전위 예술')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_74800', N'전위 예술', N'前衛藝術', NULL, N'nghệ thuật tiên phong, nghệ thuật thử nghiệm', N'Từ vựng', NULL, N'Nghệ thuật mang tính thực nghiệm, thử cái mới, thoát ra khỏi cái trước đây.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21353' OR KoreanWord = N'과학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21353', N'과학', N'科學', N'과학', N'khoa học', N'명사', NULL, N'Ngành học nghiên cứu về những hiện tượng xảy ra trong tự nhiên.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21640' OR KoreanWord = N'과학자')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21640', N'과학자', N'科學者', N'과학짜', N'nhà khoa học', N'명사', NULL, N'Người chuyên nghiên cứu khoa học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21645' OR KoreanWord = N'과학적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21645', N'과학적', N'科學的', N'과학쩍', N'khoa học,  tính khoa học', N'명사', NULL, N'Đúng với hệ thống hay lý luận khoa học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21715' OR KoreanWord = N'과학화')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21715', N'과학화', N'科學化', N'과하콰', N'sự khoa học hóa', N'명사', NULL, N'Việc có phương pháp và hệ thống có tính khoa học. Hoặc làm như vậy.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21531' OR KoreanWord = N'과학성')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21531', N'과학성', N'科學性', N'과학썽', N'tính khoa học', N'명사', NULL, N'Tính hợp lý hay tính chính xác về mặt khoa học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21528' OR KoreanWord = N'과학관')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21528', N'과학관', N'科學館', N'과학꽌', N'khu trưng bày khoa học', N'명사', NULL, N'Nơi trưng bày nhiều đồ vật về khoa học cho nhiều người đến xem.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21709' OR KoreanWord = N'과학화되다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21709', N'과학화되다', N'科學化되다', N'과하콰되다/과하콰뒈다', N'được khoa học hóa', N'동사', NULL, N'Có phương pháp hay hệ thống mang tính khoa học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21662' OR KoreanWord = N'과학화하다')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21662', N'과학화하다', N'科學化하다', N'과하콰하다', N'khoa học hóa', N'동사', NULL, N'Có phương pháp hay hệ thống mang tính khoa học. Hoặc cho áp dụng như vậy.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21720' OR KoreanWord = N'과학책')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21720', N'과학책', N'科學冊', N'과학책', N'sách khoa học', N'명사', NULL, N'Sách chứa tri thức và tư tưởng liên quan đến khoa học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_21542' OR KoreanWord = N'과학도')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_21542', N'과학도', N'科學徒', N'과학또', N'người làm khoa học', N'명사', NULL, N'Người học và chuyên nghiên cứu khoa học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_73482' OR KoreanWord = N'자연 과학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_73482', N'자연 과학', N'自然科學', NULL, N'khoa học tự nhiên', N'Từ vựng', NULL, N'Ngành khoa học nghiên cứu các hiện tượng xảy ra trong tự nhiên.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_72895' OR KoreanWord = N'인문 과학')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_72895', N'인문 과학', N'人文科學', NULL, N'khoa học nhân văn', N'Từ vựng', NULL, N'Ngành khoa học liên quan đến văn hóa của nhân loại như chính trị, kinh tế, xã hội, lịch sử, văn học, ngôn ngữ...', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE VocabCode = N'KRDICT_3_60416' OR KoreanWord = N'비과학적')
BEGIN
    INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Hanja, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, Status)
    VALUES (N'KRDICT_3_60416', N'비과학적', N'非科學的', N'비ː과학쩍', N'tính phi khoa học', N'명사', NULL, N'Điều không căn cứ vào hệ thống hay nội dung của khoa học.', N'TOPIK II', N'Cao cấp (KRDICT)', 'Published');
END
GO

PRINT N'✅ Đã nạp xong 382 từ vựng chuẩn từ krdict.korean.go.kr vào dbo.Vocabulary.';
GO