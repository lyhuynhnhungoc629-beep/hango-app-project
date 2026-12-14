USE [HangoDatasetDB];
SET NOCOUNT ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;
DECLARE @NewQId INT;

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (1, N'AUTO10_EX1_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "아이" trong bài học có nghĩa là gì?', N'아이', N'"아이" (a-i) có nghĩa là "Trẻ em, em bé".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Môn bóng chày', 0, 1),
  (@NewQId, 'B', N'Mẹ', 0, 2),
  (@NewQId, 'C', N'Dưa chuột (dưa leo)', 0, 3),
  (@NewQId, 'D', N'Trẻ em, em bé', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (1, N'AUTO10_EX1_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trẻ em, em bé":', N'Trẻ em, em bé', N'"Trẻ em, em bé" trong tiếng Hàn viết là "아이".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'오이', 0, 1),
  (@NewQId, 'B', N'어머니', 0, 2),
  (@NewQId, 'C', N'아이', 1, 3),
  (@NewQId, 'D', N'야구', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (1, N'AUTO10_EX1_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "오이" trong bài học có nghĩa là gì?', N'오이', N'"오이" (o-i) có nghĩa là "Dưa chuột (dưa leo)".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Dưa chuột (dưa leo)', 1, 1),
  (@NewQId, 'B', N'Mẹ', 0, 2),
  (@NewQId, 'C', N'Môn bóng chày', 0, 3),
  (@NewQId, 'D', N'Trẻ em, em bé', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (1, N'AUTO10_EX1_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Dưa chuột (dưa leo)":', N'Dưa chuột (dưa leo)', N'"Dưa chuột (dưa leo)" trong tiếng Hàn viết là "오이".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'오이', 1, 1),
  (@NewQId, 'B', N'아이', 0, 2),
  (@NewQId, 'C', N'야구', 0, 3),
  (@NewQId, 'D', N'어머니', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (1, N'AUTO10_EX1_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "야구" trong bài học có nghĩa là gì?', N'야구', N'"야구" (ya-gu) có nghĩa là "Môn bóng chày".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Trẻ em, em bé', 0, 1),
  (@NewQId, 'B', N'Mẹ', 0, 2),
  (@NewQId, 'C', N'Môn bóng chày', 1, 3),
  (@NewQId, 'D', N'Dưa chuột (dưa leo)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (1, N'AUTO10_EX1_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môn bóng chày":', N'Môn bóng chày', N'"Môn bóng chày" trong tiếng Hàn viết là "야구".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'오이', 0, 1),
  (@NewQId, 'B', N'어머니', 0, 2),
  (@NewQId, 'C', N'아이', 0, 3),
  (@NewQId, 'D', N'야구', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (1, N'AUTO10_EX1_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "어머니" trong bài học có nghĩa là gì?', N'어머니', N'"어머니" (eo-meo-ni) có nghĩa là "Mẹ".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Mẹ', 1, 1),
  (@NewQId, 'B', N'Dưa chuột (dưa leo)', 0, 2),
  (@NewQId, 'C', N'Trẻ em, em bé', 0, 3),
  (@NewQId, 'D', N'Môn bóng chày', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (2, N'AUTO10_EX2_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "우유" trong bài học có nghĩa là gì?', N'우유', N'"우유" (u-yu) có nghĩa là "Sữa".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Sữa', 1, 1),
  (@NewQId, 'B', N'Số 2 / Cái răng', 0, 2),
  (@NewQId, 'C', N'Con vịt', 0, 3),
  (@NewQId, 'D', N'Món ăn, việc nấu ăn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (2, N'AUTO10_EX2_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Sữa":', N'Sữa', N'"Sữa" trong tiếng Hàn viết là "우유".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'우유', 1, 1),
  (@NewQId, 'B', N'오리', 0, 2),
  (@NewQId, 'C', N'요리', 0, 3),
  (@NewQId, 'D', N'이', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (2, N'AUTO10_EX2_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "이" trong bài học có nghĩa là gì?', N'이', N'"이" (i) có nghĩa là "Số 2 / Cái răng".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Sữa', 0, 1),
  (@NewQId, 'B', N'Con vịt', 0, 2),
  (@NewQId, 'C', N'Món ăn, việc nấu ăn', 0, 3),
  (@NewQId, 'D', N'Số 2 / Cái răng', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (2, N'AUTO10_EX2_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Số 2 / Cái răng":', N'Số 2 / Cái răng', N'"Số 2 / Cái răng" trong tiếng Hàn viết là "이".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'우유', 0, 1),
  (@NewQId, 'B', N'요리', 0, 2),
  (@NewQId, 'C', N'이', 1, 3),
  (@NewQId, 'D', N'오리', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (2, N'AUTO10_EX2_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "오리" trong bài học có nghĩa là gì?', N'오리', N'"오리" (o-ri) có nghĩa là "Con vịt".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Con vịt', 1, 1),
  (@NewQId, 'B', N'Số 2 / Cái răng', 0, 2),
  (@NewQId, 'C', N'Món ăn, việc nấu ăn', 0, 3),
  (@NewQId, 'D', N'Sữa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (2, N'AUTO10_EX2_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Con vịt":', N'Con vịt', N'"Con vịt" trong tiếng Hàn viết là "오리".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'오리', 1, 1),
  (@NewQId, 'B', N'우유', 0, 2),
  (@NewQId, 'C', N'이', 0, 3),
  (@NewQId, 'D', N'요리', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (2, N'AUTO10_EX2_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "요리" trong bài học có nghĩa là gì?', N'요리', N'"요리" (yo-ri) có nghĩa là "Món ăn, việc nấu ăn".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Sữa', 0, 1),
  (@NewQId, 'B', N'Món ăn, việc nấu ăn', 1, 2),
  (@NewQId, 'C', N'Con vịt', 0, 3),
  (@NewQId, 'D', N'Số 2 / Cái răng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (3, N'AUTO10_EX3_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "가방" trong bài học có nghĩa là gì?', N'가방', N'"가방" (ga-bang) có nghĩa là "Cặp sách, túi xách".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cây cối, gỗ', 0, 1),
  (@NewQId, 'B', N'Quả táo', 0, 2),
  (@NewQId, 'C', N'Cặp sách, túi xách', 1, 3),
  (@NewQId, 'D', N'Biển', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (3, N'AUTO10_EX3_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cặp sách, túi xách":', N'Cặp sách, túi xách', N'"Cặp sách, túi xách" trong tiếng Hàn viết là "가방".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'나무', 0, 1),
  (@NewQId, 'B', N'사과', 0, 2),
  (@NewQId, 'C', N'바다', 0, 3),
  (@NewQId, 'D', N'가방', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (3, N'AUTO10_EX3_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "나무" trong bài học có nghĩa là gì?', N'나무', N'"나무" (na-mu) có nghĩa là "Cây cối, gỗ".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cây cối, gỗ', 1, 1),
  (@NewQId, 'B', N'Biển', 0, 2),
  (@NewQId, 'C', N'Cặp sách, túi xách', 0, 3),
  (@NewQId, 'D', N'Quả táo', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (3, N'AUTO10_EX3_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cây cối, gỗ":', N'Cây cối, gỗ', N'"Cây cối, gỗ" trong tiếng Hàn viết là "나무".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'나무', 1, 1),
  (@NewQId, 'B', N'바다', 0, 2),
  (@NewQId, 'C', N'사과', 0, 3),
  (@NewQId, 'D', N'가방', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (3, N'AUTO10_EX3_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "바다" trong bài học có nghĩa là gì?', N'바다', N'"바다" (ba-da) có nghĩa là "Biển".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cặp sách, túi xách', 0, 1),
  (@NewQId, 'B', N'Quả táo', 0, 2),
  (@NewQId, 'C', N'Cây cối, gỗ', 0, 3),
  (@NewQId, 'D', N'Biển', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (3, N'AUTO10_EX3_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Biển":', N'Biển', N'"Biển" trong tiếng Hàn viết là "바다".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가방', 0, 1),
  (@NewQId, 'B', N'사과', 0, 2),
  (@NewQId, 'C', N'바다', 1, 3),
  (@NewQId, 'D', N'나무', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (3, N'AUTO10_EX3_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "사과" trong bài học có nghĩa là gì?', N'사과', N'"사과" (sa-gwa) có nghĩa là "Quả táo".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cây cối, gỗ', 0, 1),
  (@NewQId, 'B', N'Biển', 0, 2),
  (@NewQId, 'C', N'Quả táo', 1, 3),
  (@NewQId, 'D', N'Cặp sách, túi xách', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (4, N'AUTO10_EX4_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "커피" trong bài học có nghĩa là gì?', N'커피', N'"커피" (keo-pi) có nghĩa là "Cà phê".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cà phê', 1, 1),
  (@NewQId, 'B', N'Quả nho', 0, 2),
  (@NewQId, 'C', N'Đà điểu', 0, 3),
  (@NewQId, 'D', N'Chân váy', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (4, N'AUTO10_EX4_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cà phê":', N'Cà phê', N'"Cà phê" trong tiếng Hàn viết là "커피".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'포도', 0, 1),
  (@NewQId, 'B', N'치마', 0, 2),
  (@NewQId, 'C', N'커피', 1, 3),
  (@NewQId, 'D', N'타조', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (4, N'AUTO10_EX4_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "치마" trong bài học có nghĩa là gì?', N'치마', N'"치마" (chi-ma) có nghĩa là "Chân váy".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cà phê', 0, 1),
  (@NewQId, 'B', N'Chân váy', 1, 2),
  (@NewQId, 'C', N'Đà điểu', 0, 3),
  (@NewQId, 'D', N'Quả nho', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (4, N'AUTO10_EX4_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Chân váy":', N'Chân váy', N'"Chân váy" trong tiếng Hàn viết là "치마".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'커피', 0, 1),
  (@NewQId, 'B', N'타조', 0, 2),
  (@NewQId, 'C', N'포도', 0, 3),
  (@NewQId, 'D', N'치마', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (4, N'AUTO10_EX4_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "포도" trong bài học có nghĩa là gì?', N'포도', N'"포도" (po-do) có nghĩa là "Quả nho".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Chân váy', 0, 1),
  (@NewQId, 'B', N'Cà phê', 0, 2),
  (@NewQId, 'C', N'Quả nho', 1, 3),
  (@NewQId, 'D', N'Đà điểu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (4, N'AUTO10_EX4_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Quả nho":', N'Quả nho', N'"Quả nho" trong tiếng Hàn viết là "포도".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'포도', 1, 1),
  (@NewQId, 'B', N'치마', 0, 2),
  (@NewQId, 'C', N'타조', 0, 3),
  (@NewQId, 'D', N'커피', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (4, N'AUTO10_EX4_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "타조" trong bài học có nghĩa là gì?', N'타조', N'"타조" (ta-jo) có nghĩa là "Đà điểu".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Chân váy', 0, 1),
  (@NewQId, 'B', N'Quả nho', 0, 2),
  (@NewQId, 'C', N'Cà phê', 0, 3),
  (@NewQId, 'D', N'Đà điểu', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (5, N'AUTO10_EX5_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "토끼" trong bài học có nghĩa là gì?', N'토끼', N'"토끼" (to-kki) có nghĩa là "Con thỏ".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Anh trai (em gái gọi)', 0, 1),
  (@NewQId, 'B', N'Viết / Đắng / Đội (mũ)', 0, 2),
  (@NewQId, 'C', N'Bố, ba', 0, 3),
  (@NewQId, 'D', N'Con thỏ', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (5, N'AUTO10_EX5_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Con thỏ":', N'Con thỏ', N'"Con thỏ" trong tiếng Hàn viết là "토끼".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'쓰다', 0, 1),
  (@NewQId, 'B', N'토끼', 1, 2),
  (@NewQId, 'C', N'오빠', 0, 3),
  (@NewQId, 'D', N'아빠', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (5, N'AUTO10_EX5_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "오빠" trong bài học có nghĩa là gì?', N'오빠', N'"오빠" (o-ppa) có nghĩa là "Anh trai (em gái gọi)".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bố, ba', 0, 1),
  (@NewQId, 'B', N'Viết / Đắng / Đội (mũ)', 0, 2),
  (@NewQId, 'C', N'Anh trai (em gái gọi)', 1, 3),
  (@NewQId, 'D', N'Con thỏ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (5, N'AUTO10_EX5_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Anh trai (em gái gọi)":', N'Anh trai (em gái gọi)', N'"Anh trai (em gái gọi)" trong tiếng Hàn viết là "오빠".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'아빠', 0, 1),
  (@NewQId, 'B', N'토끼', 0, 2),
  (@NewQId, 'C', N'오빠', 1, 3),
  (@NewQId, 'D', N'쓰다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (5, N'AUTO10_EX5_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "아빠" trong bài học có nghĩa là gì?', N'아빠', N'"아빠" (a-ppa) có nghĩa là "Bố, ba".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Viết / Đắng / Đội (mũ)', 0, 1),
  (@NewQId, 'B', N'Bố, ba', 1, 2),
  (@NewQId, 'C', N'Con thỏ', 0, 3),
  (@NewQId, 'D', N'Anh trai (em gái gọi)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (5, N'AUTO10_EX5_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bố, ba":', N'Bố, ba', N'"Bố, ba" trong tiếng Hàn viết là "아빠".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'토끼', 0, 1),
  (@NewQId, 'B', N'쓰다', 0, 2),
  (@NewQId, 'C', N'오빠', 0, 3),
  (@NewQId, 'D', N'아빠', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (5, N'AUTO10_EX5_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "쓰다" trong bài học có nghĩa là gì?', N'쓰다', N'"쓰다" (sseu-da) có nghĩa là "Viết / Đắng / Đội (mũ)".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Viết / Đắng / Đội (mũ)', 1, 1),
  (@NewQId, 'B', N'Con thỏ', 0, 2),
  (@NewQId, 'C', N'Anh trai (em gái gọi)', 0, 3),
  (@NewQId, 'D', N'Bố, ba', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (6, N'AUTO10_EX6_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "시계" trong bài học có nghĩa là gì?', N'시계', N'"시계" (si-gye) có nghĩa là "Đồng hồ".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Thế giới', 0, 1),
  (@NewQId, 'B', N'Bánh quy, snack', 0, 2),
  (@NewQId, 'C', N'Đồng hồ', 1, 3),
  (@NewQId, 'D', N'Tại sao', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (6, N'AUTO10_EX6_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Đồng hồ":', N'Đồng hồ', N'"Đồng hồ" trong tiếng Hàn viết là "시계".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'시계', 1, 1),
  (@NewQId, 'B', N'왜', 0, 2),
  (@NewQId, 'C', N'세계', 0, 3),
  (@NewQId, 'D', N'과자', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (6, N'AUTO10_EX6_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "과자" trong bài học có nghĩa là gì?', N'과자', N'"과자" (gwa-ja) có nghĩa là "Bánh quy, snack".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Thế giới', 0, 1),
  (@NewQId, 'B', N'Tại sao', 0, 2),
  (@NewQId, 'C', N'Đồng hồ', 0, 3),
  (@NewQId, 'D', N'Bánh quy, snack', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (6, N'AUTO10_EX6_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bánh quy, snack":', N'Bánh quy, snack', N'"Bánh quy, snack" trong tiếng Hàn viết là "과자".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'왜', 0, 1),
  (@NewQId, 'B', N'과자', 1, 2),
  (@NewQId, 'C', N'시계', 0, 3),
  (@NewQId, 'D', N'세계', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (6, N'AUTO10_EX6_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "세계" trong bài học có nghĩa là gì?', N'세계', N'"세계" (se-gye) có nghĩa là "Thế giới".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Thế giới', 1, 1),
  (@NewQId, 'B', N'Tại sao', 0, 2),
  (@NewQId, 'C', N'Bánh quy, snack', 0, 3),
  (@NewQId, 'D', N'Đồng hồ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (6, N'AUTO10_EX6_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Thế giới":', N'Thế giới', N'"Thế giới" trong tiếng Hàn viết là "세계".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'과자', 0, 1),
  (@NewQId, 'B', N'시계', 0, 2),
  (@NewQId, 'C', N'세계', 1, 3),
  (@NewQId, 'D', N'왜', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (6, N'AUTO10_EX6_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "왜" trong bài học có nghĩa là gì?', N'왜', N'"왜" (wae) có nghĩa là "Tại sao".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Đồng hồ', 0, 1),
  (@NewQId, 'B', N'Thế giới', 0, 2),
  (@NewQId, 'C', N'Tại sao', 1, 3),
  (@NewQId, 'D', N'Bánh quy, snack', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (7, N'AUTO10_EX7_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "의사" trong bài học có nghĩa là gì?', N'의사', N'"의사" (ui-sa) có nghĩa là "Bác sĩ".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Phía trên / Dạ dày', 0, 1),
  (@NewQId, 'B', N'Bác sĩ', 1, 2),
  (@NewQId, 'C', N'Cái ghế', 0, 3),
  (@NewQId, 'D', N'Công ty', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (7, N'AUTO10_EX7_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bác sĩ":', N'Bác sĩ', N'"Bác sĩ" trong tiếng Hàn viết là "의사".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의자', 0, 1),
  (@NewQId, 'B', N'회사', 0, 2),
  (@NewQId, 'C', N'위', 0, 3),
  (@NewQId, 'D', N'의사', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (7, N'AUTO10_EX7_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "의자" trong bài học có nghĩa là gì?', N'의자', N'"의자" (ui-ja) có nghĩa là "Cái ghế".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cái ghế', 1, 1),
  (@NewQId, 'B', N'Bác sĩ', 0, 2),
  (@NewQId, 'C', N'Công ty', 0, 3),
  (@NewQId, 'D', N'Phía trên / Dạ dày', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (7, N'AUTO10_EX7_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cái ghế":', N'Cái ghế', N'"Cái ghế" trong tiếng Hàn viết là "의자".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의자', 1, 1),
  (@NewQId, 'B', N'위', 0, 2),
  (@NewQId, 'C', N'회사', 0, 3),
  (@NewQId, 'D', N'의사', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (7, N'AUTO10_EX7_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "회사" trong bài học có nghĩa là gì?', N'회사', N'"회사" (hoe-sa) có nghĩa là "Công ty".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bác sĩ', 0, 1),
  (@NewQId, 'B', N'Cái ghế', 0, 2),
  (@NewQId, 'C', N'Phía trên / Dạ dày', 0, 3),
  (@NewQId, 'D', N'Công ty', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (7, N'AUTO10_EX7_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Công ty":', N'Công ty', N'"Công ty" trong tiếng Hàn viết là "회사".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'위', 0, 1),
  (@NewQId, 'B', N'회사', 1, 2),
  (@NewQId, 'C', N'의사', 0, 3),
  (@NewQId, 'D', N'의자', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (7, N'AUTO10_EX7_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "위" trong bài học có nghĩa là gì?', N'위', N'"위" (wi) có nghĩa là "Phía trên / Dạ dày".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Phía trên / Dạ dày', 1, 1),
  (@NewQId, 'B', N'Cái ghế', 0, 2),
  (@NewQId, 'C', N'Công ty', 0, 3),
  (@NewQId, 'D', N'Bác sĩ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (8, N'AUTO10_EX8_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "한국" trong bài học có nghĩa là gì?', N'한국', N'"한국" (han-guk) có nghĩa là "Hàn Quốc".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Hàn Quốc', 1, 1),
  (@NewQId, 'B', N'Nước', 0, 2),
  (@NewQId, 'C', N'Bông hoa', 0, 3),
  (@NewQId, 'D', N'Quyển sách', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (8, N'AUTO10_EX8_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Hàn Quốc":', N'Hàn Quốc', N'"Hàn Quốc" trong tiếng Hàn viết là "한국".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'한국', 1, 1),
  (@NewQId, 'B', N'꽃', 0, 2),
  (@NewQId, 'C', N'책', 0, 3),
  (@NewQId, 'D', N'물', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (8, N'AUTO10_EX8_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "책" trong bài học có nghĩa là gì?', N'책', N'"책" (chaek) có nghĩa là "Quyển sách".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Hàn Quốc', 0, 1),
  (@NewQId, 'B', N'Nước', 0, 2),
  (@NewQId, 'C', N'Quyển sách', 1, 3),
  (@NewQId, 'D', N'Bông hoa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (8, N'AUTO10_EX8_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Quyển sách":', N'Quyển sách', N'"Quyển sách" trong tiếng Hàn viết là "책".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'한국', 0, 1),
  (@NewQId, 'B', N'꽃', 0, 2),
  (@NewQId, 'C', N'물', 0, 3),
  (@NewQId, 'D', N'책', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (8, N'AUTO10_EX8_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "꽃" trong bài học có nghĩa là gì?', N'꽃', N'"꽃" (kkot) có nghĩa là "Bông hoa".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bông hoa', 1, 1),
  (@NewQId, 'B', N'Quyển sách', 0, 2),
  (@NewQId, 'C', N'Hàn Quốc', 0, 3),
  (@NewQId, 'D', N'Nước', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (8, N'AUTO10_EX8_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bông hoa":', N'Bông hoa', N'"Bông hoa" trong tiếng Hàn viết là "꽃".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'꽃', 1, 1),
  (@NewQId, 'B', N'물', 0, 2),
  (@NewQId, 'C', N'책', 0, 3),
  (@NewQId, 'D', N'한국', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (8, N'AUTO10_EX8_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "물" trong bài học có nghĩa là gì?', N'물', N'"물" (mul) có nghĩa là "Nước".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Hàn Quốc', 0, 1),
  (@NewQId, 'B', N'Bông hoa', 0, 2),
  (@NewQId, 'C', N'Quyển sách', 0, 3),
  (@NewQId, 'D', N'Nước', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (9, N'AUTO10_EX9_Q4_0', 'multiple_choice', N'Từ tiếng Hàn "한글" trong bài học có nghĩa là gì?', N'한글', N'"한글" (han-geul) có nghĩa là "Bảng chữ cái tiếng Hàn (Hangeul)".', 10, 4, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giáo viên, thầy/cô giáo', 0, 1),
  (@NewQId, 'B', N'Học sinh, sinh viên', 0, 2),
  (@NewQId, 'C', N'Tôi yêu bạn', 0, 3),
  (@NewQId, 'D', N'Bảng chữ cái tiếng Hàn (Hangeul)', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (9, N'AUTO10_EX9_Q5_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bảng chữ cái tiếng Hàn (Hangeul)":', N'Bảng chữ cái tiếng Hàn (Hangeul)', N'"Bảng chữ cái tiếng Hàn (Hangeul)" trong tiếng Hàn viết là "한글".', 10, 5, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'선생님', 0, 1),
  (@NewQId, 'B', N'한글', 1, 2),
  (@NewQId, 'C', N'사랑해요', 0, 3),
  (@NewQId, 'D', N'학생', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (9, N'AUTO10_EX9_Q6_2', 'multiple_choice', N'Từ tiếng Hàn "선생님" trong bài học có nghĩa là gì?', N'선생님', N'"선생님" (seon-saeng-nim) có nghĩa là "Giáo viên, thầy/cô giáo".', 10, 6, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giáo viên, thầy/cô giáo', 1, 1),
  (@NewQId, 'B', N'Học sinh, sinh viên', 0, 2),
  (@NewQId, 'C', N'Tôi yêu bạn', 0, 3),
  (@NewQId, 'D', N'Bảng chữ cái tiếng Hàn (Hangeul)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (9, N'AUTO10_EX9_Q7_3', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Giáo viên, thầy/cô giáo":', N'Giáo viên, thầy/cô giáo', N'"Giáo viên, thầy/cô giáo" trong tiếng Hàn viết là "선생님".', 10, 7, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'선생님', 1, 1),
  (@NewQId, 'B', N'학생', 0, 2),
  (@NewQId, 'C', N'한글', 0, 3),
  (@NewQId, 'D', N'사랑해요', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (9, N'AUTO10_EX9_Q8_4', 'multiple_choice', N'Từ tiếng Hàn "학생" trong bài học có nghĩa là gì?', N'학생', N'"학생" (hak-saeng) có nghĩa là "Học sinh, sinh viên".', 10, 8, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bảng chữ cái tiếng Hàn (Hangeul)', 0, 1),
  (@NewQId, 'B', N'Học sinh, sinh viên', 1, 2),
  (@NewQId, 'C', N'Tôi yêu bạn', 0, 3),
  (@NewQId, 'D', N'Giáo viên, thầy/cô giáo', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (9, N'AUTO10_EX9_Q9_5', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Học sinh, sinh viên":', N'Học sinh, sinh viên', N'"Học sinh, sinh viên" trong tiếng Hàn viết là "학생".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'한글', 0, 1),
  (@NewQId, 'B', N'선생님', 0, 2),
  (@NewQId, 'C', N'사랑해요', 0, 3),
  (@NewQId, 'D', N'학생', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (9, N'AUTO10_EX9_Q10_6', 'multiple_choice', N'Từ tiếng Hàn "사랑해요" trong bài học có nghĩa là gì?', N'사랑해요', N'"사랑해요" (sa-rang-hae-yo) có nghĩa là "Tôi yêu bạn".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giáo viên, thầy/cô giáo', 0, 1),
  (@NewQId, 'B', N'Bảng chữ cái tiếng Hàn (Hangeul)', 0, 2),
  (@NewQId, 'C', N'Tôi yêu bạn', 1, 3),
  (@NewQId, 'D', N'Học sinh, sinh viên', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (10, N'AUTO10_EX10_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인사" trong bài học có nghĩa là gì?', N'인사', N'"인사" (in-sa) có nghĩa là "Lời chào, sự chào hỏi".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 1, 1),
  (@NewQId, 'B', N'Chào bạn.', 0, 2),
  (@NewQId, 'C', N'Cuộc hẹn, lời hứa', 0, 3),
  (@NewQId, 'D', N'Nói cho tôi đi.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (10, N'AUTO10_EX10_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Lời chào, sự chào hỏi":', N'Lời chào, sự chào hỏi', N'"Lời chào, sự chào hỏi" trong tiếng Hàn viết là "인사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'저기요!', 0, 1),
  (@NewQId, 'B', N'말해.', 0, 2),
  (@NewQId, 'C', N'인사', 1, 3),
  (@NewQId, 'D', N'약속', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (11, N'AUTO10_EX11_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 0, 1),
  (@NewQId, 'B', N'Cuộc hẹn, lời hứa', 1, 2),
  (@NewQId, 'C', N'Chào bạn.', 0, 3),
  (@NewQId, 'D', N'Nói cho tôi đi.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (11, N'AUTO10_EX11_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'말해.', 0, 1),
  (@NewQId, 'B', N'안녕!', 0, 2),
  (@NewQId, 'C', N'인사', 0, 3),
  (@NewQId, 'D', N'약속', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (12, N'AUTO10_EX12_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통" trong bài học có nghĩa là gì?', N'교통', N'"교통" (gyo-tong) có nghĩa là "Giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'mua sắm', 0, 1),
  (@NewQId, 'B', N'bàn ăn, mâm cơm', 0, 2),
  (@NewQId, 'C', N'Giao thông', 1, 3),
  (@NewQId, 'D', N'quán ăn, tiệm ăn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (12, N'AUTO10_EX12_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Giao thông":', N'Giao thông', N'"Giao thông" trong tiếng Hàn viết là "교통".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통', 1, 1),
  (@NewQId, 'B', N'음식점', 0, 2),
  (@NewQId, 'C', N'쇼핑하다', 0, 3),
  (@NewQId, 'D', N'음식상', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (20, N'AUTO10_EX20_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "시간당" trong bài học có nghĩa là gì?', N'시간당', N'"시간당" (시간당) có nghĩa là "mỗi giờ".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'mỗi giờ', 1, 1),
  (@NewQId, 'B', N'giảng viên hợp đồng theo giờ', 0, 2),
  (@NewQId, 'C', N'thời gian dài', 0, 3),
  (@NewQId, 'D', N'giờ bán hàng, thời gian mở cửa hàng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (20, N'AUTO10_EX20_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "mỗi giờ":', N'mỗi giờ', N'"mỗi giờ" trong tiếng Hàn viết là "시간당".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'시간당', 1, 1),
  (@NewQId, 'B', N'장시간', 0, 2),
  (@NewQId, 'C', N'영업시간', 0, 3),
  (@NewQId, 'D', N'시간 강사', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (21, N'AUTO10_EX21_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가족회의" trong bài học có nghĩa là gì?', N'가족회의', N'"가족회의" (가조쾨의/가조쾨이/가족퀘의/가족퀘이) có nghĩa là "cuộc họp gia đình, họp mặt gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Ông (nội/ngoại)', 0, 1),
  (@NewQId, 'B', N'gia đình trực hệ', 0, 2),
  (@NewQId, 'C', N'Anh em', 0, 3),
  (@NewQId, 'D', N'cuộc họp gia đình, họp mặt gia đình', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (21, N'AUTO10_EX21_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cuộc họp gia đình, họp mặt gia đình":', N'cuộc họp gia đình, họp mặt gia đình', N'"cuộc họp gia đình, họp mặt gia đình" trong tiếng Hàn viết là "가족회의".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'할아버지', 0, 1),
  (@NewQId, 'B', N'가족회의', 1, 2),
  (@NewQId, 'C', N'형제', 0, 3),
  (@NewQId, 'D', N'직계 가족', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (22, N'AUTO10_EX22_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "음식" trong bài học có nghĩa là gì?', N'음식', N'"음식" (음ː식) có nghĩa là "thức ăn, đồ ăn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thức ăn, đồ ăn', 1, 1),
  (@NewQId, 'B', N'trung tâm mua sắm', 0, 2),
  (@NewQId, 'C', N'việc mua sắm', 0, 3),
  (@NewQId, 'D', N'Giảm giá', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (22, N'AUTO10_EX22_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thức ăn, đồ ăn":', N'thức ăn, đồ ăn', N'"thức ăn, đồ ăn" trong tiếng Hàn viết là "음식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'쇼핑센터', 0, 1),
  (@NewQId, 'B', N'할인', 0, 2),
  (@NewQId, 'C', N'음식', 1, 3),
  (@NewQId, 'D', N'쇼핑', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (23, N'AUTO10_EX23_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "제철 음식" trong bài học có nghĩa là gì?', N'제철 음식', N'"제철 음식" có nghĩa là "món ăn theo mùa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giá cả', 0, 1),
  (@NewQId, 'B', N'món ăn theo mùa', 1, 2),
  (@NewQId, 'C', N'việc mua sắm', 0, 3),
  (@NewQId, 'D', N'thức ăn, đồ ăn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (23, N'AUTO10_EX23_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "món ăn theo mùa":', N'món ăn theo mùa', N'"món ăn theo mùa" trong tiếng Hàn viết là "제철 음식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식', 0, 1),
  (@NewQId, 'B', N'쇼핑', 0, 2),
  (@NewQId, 'C', N'가격', 0, 3),
  (@NewQId, 'D', N'제철 음식', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (24, N'AUTO10_EX24_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통" trong bài học có nghĩa là gì?', N'교통', N'"교통" (gyo-tong) có nghĩa là "Giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự điều khiển giao thông', 0, 1),
  (@NewQId, 'B', N'Đặt vé trước', 0, 2),
  (@NewQId, 'C', N'Giao thông', 1, 3),
  (@NewQId, 'D', N'lượng tham gia giao thông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (24, N'AUTO10_EX24_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Giao thông":', N'Giao thông', N'"Giao thông" trong tiếng Hàn viết là "교통".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통', 1, 1),
  (@NewQId, 'B', N'교통량', 0, 2),
  (@NewQId, 'C', N'교통정리', 0, 3),
  (@NewQId, 'D', N'예매하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (25, N'AUTO10_EX25_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "국내 여행" trong bài học có nghĩa là gì?', N'국내 여행', N'"국내 여행" có nghĩa là "du lịch nội địa, du lịch trong nước".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà du lịch,  nhà lữ hành', 0, 1),
  (@NewQId, 'B', N'địa ngục giao thông', 0, 2),
  (@NewQId, 'C', N'trật tự giao thông', 0, 3),
  (@NewQId, 'D', N'du lịch nội địa, du lịch trong nước', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (25, N'AUTO10_EX25_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "du lịch nội địa, du lịch trong nước":', N'du lịch nội địa, du lịch trong nước', N'"du lịch nội địa, du lịch trong nước" trong tiếng Hàn viết là "국내 여행".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통질서', 0, 1),
  (@NewQId, 'B', N'교통지옥', 0, 2),
  (@NewQId, 'C', N'국내 여행', 1, 3),
  (@NewQId, 'D', N'여행가', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (26, N'AUTO10_EX26_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "하다" trong bài học có nghĩa là gì?', N'하다', N'"하다" có nghĩa là "보조 용언".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'보조 용언', 1, 1),
  (@NewQId, 'B', N'Định từ (한 명)', 0, 2),
  (@NewQId, 'C', N'Phó từ (하나 더)', 0, 3),
  (@NewQId, 'D', N'의존명사 (Hán Hàn: 中 · 회의 중)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (26, N'AUTO10_EX26_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "보조 용언":', N'보조 용언', N'"보조 용언" trong tiếng Hàn viết là "하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'하다', 1, 1),
  (@NewQId, 'B', N'더', 0, 2),
  (@NewQId, 'C', N'중', 0, 3),
  (@NewQId, 'D', N'한', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (27, N'AUTO10_EX27_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인사" trong bài học có nghĩa là gì?', N'인사', N'"인사" (in-sa) có nghĩa là "Lời chào, sự chào hỏi".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cuộc hẹn, lời hứa', 0, 1),
  (@NewQId, 'B', N'Nói cho tôi đi.', 0, 2),
  (@NewQId, 'C', N'Lời chào, sự chào hỏi', 1, 3),
  (@NewQId, 'D', N'Chào bạn.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (27, N'AUTO10_EX27_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Lời chào, sự chào hỏi":', N'Lời chào, sự chào hỏi', N'"Lời chào, sự chào hỏi" trong tiếng Hàn viết là "인사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'약속', 0, 1),
  (@NewQId, 'B', N'저기요!', 0, 2),
  (@NewQId, 'C', N'안녕!', 0, 3),
  (@NewQId, 'D', N'인사', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (28, N'AUTO10_EX28_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "준비" trong bài học có nghĩa là gì?', N'준비', N'"준비" (jun-bi) có nghĩa là "Sự chuẩn bị".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Sự chuẩn bị', 1, 1),
  (@NewQId, 'B', N'trung học cơ sở và trung học phổ thông', 0, 2),
  (@NewQId, 'C', N'trường Hangeul', 0, 3),
  (@NewQId, 'D', N'giáo dục học đường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (28, N'AUTO10_EX28_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Sự chuẩn bị":', N'Sự chuẩn bị', N'"Sự chuẩn bị" trong tiếng Hàn viết là "준비".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'중고등학교', 0, 1),
  (@NewQId, 'B', N'학교 교육', 0, 2),
  (@NewQId, 'C', N'준비', 1, 3),
  (@NewQId, 'D', N'한글 학교', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (29, N'AUTO10_EX29_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 0, 1),
  (@NewQId, 'B', N'Chào bạn.', 0, 2),
  (@NewQId, 'C', N'Nói cho tôi đi.', 0, 3),
  (@NewQId, 'D', N'Cuộc hẹn, lời hứa', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (29, N'AUTO10_EX29_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'안녕!', 0, 1),
  (@NewQId, 'B', N'약속', 1, 2),
  (@NewQId, 'C', N'인사', 0, 3),
  (@NewQId, 'D', N'말해.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (30, N'AUTO10_EX30_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "실시간" trong bài học có nghĩa là gì?', N'실시간', N'"실시간" (실씨간) có nghĩa là "Thời gian thực tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trong nháy mắt, trong phút chốc', 0, 1),
  (@NewQId, 'B', N'khoảng thời gian', 0, 2),
  (@NewQId, 'C', N'Thời gian thực tế', 1, 3),
  (@NewQId, 'D', N'vấn đề thời gian', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (30, N'AUTO10_EX30_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Thời gian thực tế":', N'Thời gian thực tế', N'"Thời gian thực tế" trong tiếng Hàn viết là "실시간".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'실시간', 1, 1),
  (@NewQId, 'B', N'시간문제', 0, 2),
  (@NewQId, 'C', N'삽시간', 0, 3),
  (@NewQId, 'D', N'시간대', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (31, N'AUTO10_EX31_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "핵가족" trong bài học có nghĩa là gì?', N'핵가족', N'"핵가족" (핵까족) có nghĩa là "gia đình hạt nhân".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Ông (nội/ngoại)', 0, 1),
  (@NewQId, 'B', N'gia đình hạt nhân', 1, 2),
  (@NewQId, 'C', N'Bố mẹ', 0, 3),
  (@NewQId, 'D', N'cuộc họp gia đình, họp mặt gia đình', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (31, N'AUTO10_EX31_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "gia đình hạt nhân":', N'gia đình hạt nhân', N'"gia đình hạt nhân" trong tiếng Hàn viết là "핵가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'부모님', 0, 1),
  (@NewQId, 'B', N'가족회의', 0, 2),
  (@NewQId, 'C', N'할아버지', 0, 3),
  (@NewQId, 'D', N'핵가족', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (32, N'AUTO10_EX32_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "음식" trong bài học có nghĩa là gì?', N'음식', N'"음식" (음ː식) có nghĩa là "thức ăn, đồ ăn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thức ăn, đồ ăn', 1, 1),
  (@NewQId, 'B', N'trung tâm mua sắm', 0, 2),
  (@NewQId, 'C', N'đồ ăn thức uống', 0, 3),
  (@NewQId, 'D', N'việc mua sắm', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (32, N'AUTO10_EX32_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thức ăn, đồ ăn":', N'thức ăn, đồ ăn', N'"thức ăn, đồ ăn" trong tiếng Hàn viết là "음식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식', 1, 1),
  (@NewQId, 'B', N'음식물', 0, 2),
  (@NewQId, 'C', N'쇼핑', 0, 3),
  (@NewQId, 'D', N'쇼핑센터', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (33, N'AUTO10_EX33_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "제철 음식" trong bài học có nghĩa là gì?', N'제철 음식', N'"제철 음식" có nghĩa là "món ăn theo mùa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giá cả', 0, 1),
  (@NewQId, 'B', N'trung tâm mua sắm, shopping mall', 0, 2),
  (@NewQId, 'C', N'Gọi món, đặt hàng', 0, 3),
  (@NewQId, 'D', N'món ăn theo mùa', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (33, N'AUTO10_EX33_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "món ăn theo mùa":', N'món ăn theo mùa', N'"món ăn theo mùa" trong tiếng Hàn viết là "제철 음식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가격', 0, 1),
  (@NewQId, 'B', N'제철 음식', 1, 2),
  (@NewQId, 'C', N'주문하다', 0, 3),
  (@NewQId, 'D', N'쇼핑몰', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (34, N'AUTO10_EX34_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "여행객" trong bài học có nghĩa là gì?', N'여행객', N'"여행객" (여행객) có nghĩa là "du khách, khách du lịch".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'du khách, khách du lịch', 1, 1),
  (@NewQId, 'B', N'Tàu điện ngầm', 0, 2),
  (@NewQId, 'C', N'phương tiện giao thông', 0, 3),
  (@NewQId, 'D', N'du lịch trọn gói', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (34, N'AUTO10_EX34_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "du khách, khách du lịch":', N'du khách, khách du lịch', N'"du khách, khách du lịch" trong tiếng Hàn viết là "여행객".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'지하철', 0, 1),
  (@NewQId, 'B', N'패키지여행', 0, 2),
  (@NewQId, 'C', N'여행객', 1, 3),
  (@NewQId, 'D', N'교통수단', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (35, N'AUTO10_EX35_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "날씨" trong bài học có nghĩa là gì?', N'날씨', N'"날씨" (날씨) có nghĩa là "thời tiết".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đi du lịch, đi tham quan', 0, 1),
  (@NewQId, 'B', N'thời tiết', 1, 2),
  (@NewQId, 'C', N'bản đồ giao thông', 0, 3),
  (@NewQId, 'D', N'thẻ giao thông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (35, N'AUTO10_EX35_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thời tiết":', N'thời tiết', N'"thời tiết" trong tiếng Hàn viết là "날씨".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통 카드', 0, 1),
  (@NewQId, 'B', N'교통 지도', 0, 2),
  (@NewQId, 'C', N'여행하다', 0, 3),
  (@NewQId, 'D', N'날씨', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (36, N'AUTO10_EX36_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "그" trong bài học có nghĩa là gì?', N'그', N'"그" có nghĩa là "Đại từ (그 사람)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Định từ (그런 사람)', 0, 1),
  (@NewQId, 'B', N'Danh từ (에 빠지다)', 0, 2),
  (@NewQId, 'C', N'Đại từ (그 사람)', 1, 3),
  (@NewQId, 'D', N'Động từ (한국에)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (36, N'AUTO10_EX36_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Đại từ (그 사람)":', N'Đại từ (그 사람)', N'"Đại từ (그 사람)" trong tiếng Hàn viết là "그".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'그', 1, 1),
  (@NewQId, 'B', N'오다', 0, 2),
  (@NewQId, 'C', N'그런', 0, 3),
  (@NewQId, 'D', N'생각', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (37, N'AUTO10_EX37_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Nói cho tôi đi.', 0, 1),
  (@NewQId, 'B', N'Chào bạn.', 0, 2),
  (@NewQId, 'C', N'Lời chào, sự chào hỏi', 0, 3),
  (@NewQId, 'D', N'Cuộc hẹn, lời hứa', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (37, N'AUTO10_EX37_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인사', 0, 1),
  (@NewQId, 'B', N'안녕!', 0, 2),
  (@NewQId, 'C', N'약속', 1, 3),
  (@NewQId, 'D', N'말해.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (38, N'AUTO10_EX38_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "남학교" trong bài học có nghĩa là gì?', N'남학교', N'"남학교" (남학꾜) có nghĩa là "trường nam sinh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trường nam sinh', 1, 1),
  (@NewQId, 'B', N'giáo sư đại học', 0, 2),
  (@NewQId, 'C', N'trường trung học phổ thông', 0, 3),
  (@NewQId, 'D', N'trường tiểu học, trường cấp 1', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (38, N'AUTO10_EX38_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trường nam sinh":', N'trường nam sinh', N'"trường nam sinh" trong tiếng Hàn viết là "남학교".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'남학교', 1, 1),
  (@NewQId, 'B', N'고등학교', 0, 2),
  (@NewQId, 'C', N'국민학교', 0, 3),
  (@NewQId, 'D', N'대학교수', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (39, N'AUTO10_EX39_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 0, 1),
  (@NewQId, 'B', N'Chào bạn.', 0, 2),
  (@NewQId, 'C', N'Cuộc hẹn, lời hứa', 1, 3),
  (@NewQId, 'D', N'Nói cho tôi đi.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (39, N'AUTO10_EX39_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인사', 0, 1),
  (@NewQId, 'B', N'안녕!', 0, 2),
  (@NewQId, 'C', N'말해.', 0, 3),
  (@NewQId, 'D', N'약속', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (40, N'AUTO10_EX40_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "시간적" trong bài học có nghĩa là gì?', N'시간적', N'"시간적" (시간적) có nghĩa là "tính thời gian".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính thời gian', 1, 1),
  (@NewQId, 'B', N'mỗi giờ, từng giờ', 0, 2),
  (@NewQId, 'C', N'thời gian dài', 0, 3),
  (@NewQId, 'D', N'Thời gian thực tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (40, N'AUTO10_EX40_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tính thời gian":', N'tính thời gian', N'"tính thời gian" trong tiếng Hàn viết là "시간적".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'매시간', 0, 1),
  (@NewQId, 'B', N'실시간', 0, 2),
  (@NewQId, 'C', N'시간적', 1, 3),
  (@NewQId, 'D', N'장시간', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (41, N'AUTO10_EX41_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "핵가족" trong bài học có nghĩa là gì?', N'핵가족', N'"핵가족" (핵까족) có nghĩa là "gia đình hạt nhân".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bố mẹ', 0, 1),
  (@NewQId, 'B', N'cuộc họp gia đình, họp mặt gia đình', 0, 2),
  (@NewQId, 'C', N'kế hoạch gia đình', 0, 3),
  (@NewQId, 'D', N'gia đình hạt nhân', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (41, N'AUTO10_EX41_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "gia đình hạt nhân":', N'gia đình hạt nhân', N'"gia đình hạt nhân" trong tiếng Hàn viết là "핵가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가족회의', 0, 1),
  (@NewQId, 'B', N'핵가족', 1, 2),
  (@NewQId, 'C', N'부모님', 0, 3),
  (@NewQId, 'D', N'가족계획', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (42, N'AUTO10_EX42_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "제철 음식" trong bài học có nghĩa là gì?', N'제철 음식', N'"제철 음식" có nghĩa là "món ăn theo mùa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giảm giá', 0, 1),
  (@NewQId, 'B', N'Giá cả', 0, 2),
  (@NewQId, 'C', N'món ăn theo mùa', 1, 3),
  (@NewQId, 'D', N'quán ăn, tiệm ăn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (42, N'AUTO10_EX42_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "món ăn theo mùa":', N'món ăn theo mùa', N'"món ăn theo mùa" trong tiếng Hàn viết là "제철 음식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'제철 음식', 1, 1),
  (@NewQId, 'B', N'음식점', 0, 2),
  (@NewQId, 'C', N'할인', 0, 3),
  (@NewQId, 'D', N'가격', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (43, N'AUTO10_EX43_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "음식물" trong bài học có nghĩa là gì?', N'음식물', N'"음식물" (음ː싱물) có nghĩa là "đồ ăn thức uống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thức ăn, đồ ăn', 0, 1),
  (@NewQId, 'B', N'đồ ăn thức uống', 1, 2),
  (@NewQId, 'C', N'món ăn theo mùa', 0, 3),
  (@NewQId, 'D', N'Giá cả', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (43, N'AUTO10_EX43_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đồ ăn thức uống":', N'đồ ăn thức uống', N'"đồ ăn thức uống" trong tiếng Hàn viết là "음식물".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'제철 음식', 0, 1),
  (@NewQId, 'B', N'가격', 0, 2),
  (@NewQId, 'C', N'음식', 0, 3),
  (@NewQId, 'D', N'음식물', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (44, N'AUTO10_EX44_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통질서" trong bài học có nghĩa là gì?', N'교통질서', N'"교통질서" (교통질써) có nghĩa là "trật tự giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trật tự giao thông', 1, 1),
  (@NewQId, 'B', N'phí giao thông', 0, 2),
  (@NewQId, 'C', N'nhà du lịch,  nhà lữ hành', 0, 3),
  (@NewQId, 'D', N'điểm du lịch, địa điểm du lịch', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (44, N'AUTO10_EX44_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trật tự giao thông":', N'trật tự giao thông', N'"trật tự giao thông" trong tiếng Hàn viết là "교통질서".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통질서', 1, 1),
  (@NewQId, 'B', N'여행가', 0, 2),
  (@NewQId, 'C', N'여행지', 0, 3),
  (@NewQId, 'D', N'교통비', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (45, N'AUTO10_EX45_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통난" trong bài học có nghĩa là gì?', N'교통난', N'"교통난" (교통난) có nghĩa là "tình trạng tắc đường, tình trạng tắc nghẽn giao thông, sự tắc đường, sự tắc nghẽn giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thời tiết', 0, 1),
  (@NewQId, 'B', N'đi du lịch, đi tham quan', 0, 2),
  (@NewQId, 'C', N'thẻ giao thông', 0, 3),
  (@NewQId, 'D', N'tình trạng tắc đường, tình trạng tắc nghẽn giao thông, sự tắc đường, sự tắc nghẽn giao thông', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (45, N'AUTO10_EX45_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tình trạng tắc đường, tình trạng tắc nghẽn giao thông, sự tắc đường, sự tắc nghẽn giao thông":', N'tình trạng tắc đường, tình trạng tắc nghẽn giao thông, sự tắc đường, sự tắc nghẽn giao thông', N'"tình trạng tắc đường, tình trạng tắc nghẽn giao thông, sự tắc đường, sự tắc nghẽn giao thông" trong tiếng Hàn viết là "교통난".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'날씨', 0, 1),
  (@NewQId, 'B', N'교통난', 1, 2),
  (@NewQId, 'C', N'교통 카드', 0, 3),
  (@NewQId, 'D', N'여행하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (46, N'AUTO10_EX46_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "있다" trong bài học có nghĩa là gì?', N'있다', N'"있다" có nghĩa là "Tính từ (집에)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính từ (집에)', 1, 1),
  (@NewQId, 'B', N'Định từ (이런 일)', 0, 2),
  (@NewQId, 'C', N'Tính từ (돈이)', 0, 3),
  (@NewQId, 'D', N'보조 용언', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (46, N'AUTO10_EX46_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính từ (집에)":', N'Tính từ (집에)', N'"Tính từ (집에)" trong tiếng Hàn viết là "있다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'이런', 0, 1),
  (@NewQId, 'B', N'버리다', 0, 2),
  (@NewQId, 'C', N'있다', 1, 3),
  (@NewQId, 'D', N'많다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (47, N'AUTO10_EX47_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 0, 1),
  (@NewQId, 'B', N'Cuộc hẹn, lời hứa', 1, 2),
  (@NewQId, 'C', N'Chào bạn.', 0, 3),
  (@NewQId, 'D', N'Nói cho tôi đi.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (47, N'AUTO10_EX47_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'말해.', 0, 1),
  (@NewQId, 'B', N'안녕!', 0, 2),
  (@NewQId, 'C', N'인사', 0, 3),
  (@NewQId, 'D', N'약속', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (48, N'AUTO10_EX48_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "학교 교육" trong bài học có nghĩa là gì?', N'학교 교육', N'"학교 교육" có nghĩa là "giáo dục học đường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trường nữ', 0, 1),
  (@NewQId, 'B', N'trung học cơ sở và trung học phổ thông', 0, 2),
  (@NewQId, 'C', N'giáo dục học đường', 1, 3),
  (@NewQId, 'D', N'trường tiểu học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (48, N'AUTO10_EX48_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục học đường":', N'giáo dục học đường', N'"giáo dục học đường" trong tiếng Hàn viết là "학교 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'학교 교육', 1, 1),
  (@NewQId, 'B', N'소학교', 0, 2),
  (@NewQId, 'C', N'여학교', 0, 3),
  (@NewQId, 'D', N'중고등학교', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (49, N'AUTO10_EX49_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Nói cho tôi đi.', 0, 1),
  (@NewQId, 'B', N'Chào bạn.', 0, 2),
  (@NewQId, 'C', N'Lời chào, sự chào hỏi', 0, 3),
  (@NewQId, 'D', N'Cuộc hẹn, lời hứa', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (49, N'AUTO10_EX49_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인사', 0, 1),
  (@NewQId, 'B', N'안녕!', 0, 2),
  (@NewQId, 'C', N'약속', 1, 3),
  (@NewQId, 'D', N'말해.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (50, N'AUTO10_EX50_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "매시간" trong bài học có nghĩa là gì?', N'매시간', N'"매시간" (매ː시간) có nghĩa là "mỗi giờ, từng giờ".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'mỗi giờ, từng giờ', 1, 1),
  (@NewQId, 'B', N'tính thời gian', 0, 2),
  (@NewQId, 'C', N'trường dạy ban đêm, trung tâm dạy ban đêm', 0, 3),
  (@NewQId, 'D', N'khoảng thời gian', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (50, N'AUTO10_EX50_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "mỗi giờ, từng giờ":', N'mỗi giờ, từng giờ', N'"mỗi giờ, từng giờ" trong tiếng Hàn viết là "매시간".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'매시간', 1, 1),
  (@NewQId, 'B', N'야간 학교', 0, 2),
  (@NewQId, 'C', N'시간대', 0, 3),
  (@NewQId, 'D', N'시간적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (51, N'AUTO10_EX51_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "핵가족" trong bài học có nghĩa là gì?', N'핵가족', N'"핵가족" (핵까족) có nghĩa là "gia đình hạt nhân".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bố mẹ', 0, 1),
  (@NewQId, 'B', N'gia đình ly tán', 0, 2),
  (@NewQId, 'C', N'gia đình hạt nhân', 1, 3),
  (@NewQId, 'D', N'gia đình', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (51, N'AUTO10_EX51_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "gia đình hạt nhân":', N'gia đình hạt nhân', N'"gia đình hạt nhân" trong tiếng Hàn viết là "핵가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'부모님', 0, 1),
  (@NewQId, 'B', N'이산가족', 0, 2),
  (@NewQId, 'C', N'가족', 0, 3),
  (@NewQId, 'D', N'핵가족', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (52, N'AUTO10_EX52_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "길거리 음식" trong bài học có nghĩa là gì?', N'길거리 음식', N'"길거리 음식" có nghĩa là "thức ăn đường phố".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thức ăn đường phố', 1, 1),
  (@NewQId, 'B', N'mua sắm', 0, 2),
  (@NewQId, 'C', N'bàn ăn, mâm cơm', 0, 3),
  (@NewQId, 'D', N'quán ăn, tiệm ăn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (52, N'AUTO10_EX52_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thức ăn đường phố":', N'thức ăn đường phố', N'"thức ăn đường phố" trong tiếng Hàn viết là "길거리 음식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'쇼핑하다', 0, 1),
  (@NewQId, 'B', N'음식점', 0, 2),
  (@NewQId, 'C', N'길거리 음식', 1, 3),
  (@NewQId, 'D', N'음식상', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (53, N'AUTO10_EX53_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "음식물" trong bài học có nghĩa là gì?', N'음식물', N'"음식물" (음ː싱물) có nghĩa là "đồ ăn thức uống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Gọi món, đặt hàng', 0, 1),
  (@NewQId, 'B', N'việc mua sắm', 0, 2),
  (@NewQId, 'C', N'thức ăn, đồ ăn', 0, 3),
  (@NewQId, 'D', N'đồ ăn thức uống', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (53, N'AUTO10_EX53_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đồ ăn thức uống":', N'đồ ăn thức uống', N'"đồ ăn thức uống" trong tiếng Hàn viết là "음식물".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'쇼핑', 0, 1),
  (@NewQId, 'B', N'음식물', 1, 2),
  (@NewQId, 'C', N'주문하다', 0, 3),
  (@NewQId, 'D', N'음식', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (54, N'AUTO10_EX54_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "공항" trong bài học có nghĩa là gì?', N'공항', N'"공항" (gong-hang) có nghĩa là "Sân bay".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'du lịch tuần trăng mật', 0, 1),
  (@NewQId, 'B', N'Đặt vé trước', 0, 2),
  (@NewQId, 'C', N'Sân bay', 1, 3),
  (@NewQId, 'D', N'tình trạng tắc nghẽn giao thông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (54, N'AUTO10_EX54_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Sân bay":', N'Sân bay', N'"Sân bay" trong tiếng Hàn viết là "공항".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'공항', 1, 1),
  (@NewQId, 'B', N'교통 체증', 0, 2),
  (@NewQId, 'C', N'밀월여행', 0, 3),
  (@NewQId, 'D', N'예매하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (55, N'AUTO10_EX55_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "수학여행" trong bài học có nghĩa là gì?', N'수학여행', N'"수학여행" (수항녀행) có nghĩa là "sự đi tham quan, sự đi thực tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'mạng giao thông', 0, 1),
  (@NewQId, 'B', N'sự đi tham quan, sự đi thực tế', 1, 2),
  (@NewQId, 'C', N'tình trạng tắc nghẽn giao thông', 0, 3),
  (@NewQId, 'D', N'tình trạng tắc đường, tình trạng tắc nghẽn giao thông, sự tắc đường, sự tắc nghẽn giao thông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (55, N'AUTO10_EX55_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự đi tham quan, sự đi thực tế":', N'sự đi tham quan, sự đi thực tế', N'"sự đi tham quan, sự đi thực tế" trong tiếng Hàn viết là "수학여행".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통 체증', 0, 1),
  (@NewQId, 'B', N'교통난', 0, 2),
  (@NewQId, 'C', N'교통망', 0, 3),
  (@NewQId, 'D', N'수학여행', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (56, N'AUTO10_EX56_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사람" trong bài học có nghĩa là gì?', N'사람', N'"사람" có nghĩa là "Danh từ (이 살다)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (이 살다)', 1, 1),
  (@NewQId, 'B', N'Động từ (돈이; 여관에 ~)', 0, 2),
  (@NewQId, 'C', N'Danh từ (Hán Hàn: 自身 · 나 자신)', 0, 3),
  (@NewQId, 'D', N'Động từ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (56, N'AUTO10_EX56_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Danh từ (이 살다)":', N'Danh từ (이 살다)', N'"Danh từ (이 살다)" trong tiếng Hàn viết là "사람".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사람', 1, 1),
  (@NewQId, 'B', N'자신', 0, 2),
  (@NewQId, 'C', N'말하다', 0, 3),
  (@NewQId, 'D', N'들다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (57, N'AUTO10_EX57_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 0, 1),
  (@NewQId, 'B', N'Nói cho tôi đi.', 0, 2),
  (@NewQId, 'C', N'Chào bạn.', 0, 3),
  (@NewQId, 'D', N'Cuộc hẹn, lời hứa', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (57, N'AUTO10_EX57_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인사', 0, 1),
  (@NewQId, 'B', N'약속', 1, 2),
  (@NewQId, 'C', N'안녕!', 0, 3),
  (@NewQId, 'D', N'말해.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (58, N'AUTO10_EX58_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "초등학교" trong bài học có nghĩa là gì?', N'초등학교', N'"초등학교" (초등학꾜) có nghĩa là "trường tiểu học, trường cấp một".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trường tiểu học, trường cấp một', 1, 1),
  (@NewQId, 'B', N'sinh hoạt học đường', 0, 2),
  (@NewQId, 'C', N'trường nghề, trường dạy nghề', 0, 3),
  (@NewQId, 'D', N'trường nam sinh', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (58, N'AUTO10_EX58_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trường tiểu học, trường cấp một":', N'trường tiểu học, trường cấp một', N'"trường tiểu học, trường cấp một" trong tiếng Hàn viết là "초등학교".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'학교생활', 0, 1),
  (@NewQId, 'B', N'남학교', 0, 2),
  (@NewQId, 'C', N'초등학교', 1, 3),
  (@NewQId, 'D', N'실업 학교', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (59, N'AUTO10_EX59_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 0, 1),
  (@NewQId, 'B', N'Cuộc hẹn, lời hứa', 1, 2),
  (@NewQId, 'C', N'Đi mà...', 0, 3),
  (@NewQId, 'D', N'Chào bạn.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (59, N'AUTO10_EX59_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'저기요!', 0, 1),
  (@NewQId, 'B', N'제발...', 0, 2),
  (@NewQId, 'C', N'인사', 0, 3),
  (@NewQId, 'D', N'약속', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (60, N'AUTO10_EX60_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "시간표" trong bài học có nghĩa là gì?', N'시간표', N'"시간표" (시간표) có nghĩa là "thời gian biểu, thời khóa biểu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính thời gian', 0, 1),
  (@NewQId, 'B', N'đúng thời gian', 0, 2),
  (@NewQId, 'C', N'thời gian biểu, thời khóa biểu', 1, 3),
  (@NewQId, 'D', N'mỗi giờ, từng giờ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (60, N'AUTO10_EX60_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thời gian biểu, thời khóa biểu":', N'thời gian biểu, thời khóa biểu', N'"thời gian biểu, thời khóa biểu" trong tiếng Hàn viết là "시간표".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'시간표', 1, 1),
  (@NewQId, 'B', N'매시간', 0, 2),
  (@NewQId, 'C', N'시간적', 0, 3),
  (@NewQId, 'D', N'제시간', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (61, N'AUTO10_EX61_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "일가족" trong bài học có nghĩa là gì?', N'일가족', N'"일가족" (일가족) có nghĩa là "một gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bố mẹ', 0, 1),
  (@NewQId, 'B', N'gia đình trực hệ', 0, 2),
  (@NewQId, 'C', N'gia đình hạt nhân', 0, 3),
  (@NewQId, 'D', N'một gia đình', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (61, N'AUTO10_EX61_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "một gia đình":', N'một gia đình', N'"một gia đình" trong tiếng Hàn viết là "일가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'핵가족', 0, 1),
  (@NewQId, 'B', N'직계 가족', 0, 2),
  (@NewQId, 'C', N'일가족', 1, 3),
  (@NewQId, 'D', N'부모님', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (62, N'AUTO10_EX62_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "음식물" trong bài học có nghĩa là gì?', N'음식물', N'"음식물" (음ː싱물) có nghĩa là "đồ ăn thức uống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đồ ăn thức uống', 1, 1),
  (@NewQId, 'B', N'thức ăn đường phố', 0, 2),
  (@NewQId, 'C', N'quán ăn, tiệm ăn', 0, 3),
  (@NewQId, 'D', N'Tính tiền, thanh toán', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (62, N'AUTO10_EX62_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đồ ăn thức uống":', N'đồ ăn thức uống', N'"đồ ăn thức uống" trong tiếng Hàn viết là "음식물".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식물', 1, 1),
  (@NewQId, 'B', N'음식점', 0, 2),
  (@NewQId, 'C', N'계산하다', 0, 3),
  (@NewQId, 'D', N'길거리 음식', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (63, N'AUTO10_EX63_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "음식물" trong bài học có nghĩa là gì?', N'음식물', N'"음식물" (음ː싱물) có nghĩa là "đồ ăn thức uống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'lượng thức ăn', 0, 1),
  (@NewQId, 'B', N'Gọi món, đặt hàng', 0, 2),
  (@NewQId, 'C', N'đồ ăn thức uống', 1, 3),
  (@NewQId, 'D', N'trung tâm mua sắm, shopping mall', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (63, N'AUTO10_EX63_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đồ ăn thức uống":', N'đồ ăn thức uống', N'"đồ ăn thức uống" trong tiếng Hàn viết là "음식물".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식량', 0, 1),
  (@NewQId, 'B', N'주문하다', 0, 2),
  (@NewQId, 'C', N'쇼핑몰', 0, 3),
  (@NewQId, 'D', N'음식물', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (64, N'AUTO10_EX64_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "패키지여행" trong bài học có nghĩa là gì?', N'패키지여행', N'"패키지여행" có nghĩa là "du lịch trọn gói".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'du lịch trọn gói', 1, 1),
  (@NewQId, 'B', N'chuyện đi du lịch', 0, 2),
  (@NewQId, 'C', N'tín hiệu giao thông', 0, 3),
  (@NewQId, 'D', N'thông tin giao thông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (64, N'AUTO10_EX64_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "du lịch trọn gói":', N'du lịch trọn gói', N'"du lịch trọn gói" trong tiếng Hàn viết là "패키지여행".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'여행담', 0, 1),
  (@NewQId, 'B', N'교통 정보', 0, 2),
  (@NewQId, 'C', N'패키지여행', 1, 3),
  (@NewQId, 'D', N'교통 신호', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (65, N'AUTO10_EX65_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통편" trong bài học có nghĩa là gì?', N'교통편', N'"교통편" (교통편) có nghĩa là "phương tiện giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Sân bay', 0, 1),
  (@NewQId, 'B', N'tình trạng tắc nghẽn giao thông', 0, 2),
  (@NewQId, 'C', N'sự đi tham quan, sự đi thực tế', 0, 3),
  (@NewQId, 'D', N'phương tiện giao thông', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (65, N'AUTO10_EX65_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "phương tiện giao thông":', N'phương tiện giao thông', N'"phương tiện giao thông" trong tiếng Hàn viết là "교통편".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통 체증', 0, 1),
  (@NewQId, 'B', N'교통편', 1, 2),
  (@NewQId, 'C', N'공항', 0, 3),
  (@NewQId, 'D', N'수학여행', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (66, N'AUTO10_EX66_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "것" trong bài học có nghĩa là gì?', N'것', N'"것" có nghĩa là "의존명사 (먹을 것)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Phó từ (또 생기다)', 0, 1),
  (@NewQId, 'B', N'보조 용언', 0, 2),
  (@NewQId, 'C', N'의존명사 (먹을 것)', 1, 3),
  (@NewQId, 'D', N'Động từ (규칙을)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (66, N'AUTO10_EX66_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "의존명사 (먹을 것)":', N'의존명사 (먹을 것)', N'"의존명사 (먹을 것)" trong tiếng Hàn viết là "것".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'것', 1, 1),
  (@NewQId, 'B', N'모르다', 0, 2),
  (@NewQId, 'C', N'또', 0, 3),
  (@NewQId, 'D', N'보다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (67, N'AUTO10_EX67_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Chạy!', 0, 1),
  (@NewQId, 'B', N'Cuộc hẹn, lời hứa', 1, 2),
  (@NewQId, 'C', N'Lời chào, sự chào hỏi', 0, 3),
  (@NewQId, 'D', N'Tạm biệt!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (67, N'AUTO10_EX67_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인사', 0, 1),
  (@NewQId, 'B', N'잘 가!', 0, 2),
  (@NewQId, 'C', N'뛰어!', 0, 3),
  (@NewQId, 'D', N'약속', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (68, N'AUTO10_EX68_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "공립 학교" trong bài học có nghĩa là gì?', N'공립 학교', N'"공립 학교" có nghĩa là "trường công lập".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trường công lập', 1, 1),
  (@NewQId, 'B', N'trường trung học cơ sở', 0, 2),
  (@NewQId, 'C', N'Sự chuẩn bị', 0, 3),
  (@NewQId, 'D', N'trường tiểu học, trường cấp một', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (68, N'AUTO10_EX68_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trường công lập":', N'trường công lập', N'"trường công lập" trong tiếng Hàn viết là "공립 학교".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'공립 학교', 1, 1),
  (@NewQId, 'B', N'준비', 0, 2),
  (@NewQId, 'C', N'초등학교', 0, 3),
  (@NewQId, 'D', N'중학교', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (69, N'AUTO10_EX69_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인사" trong bài học có nghĩa là gì?', N'인사', N'"인사" (in-sa) có nghĩa là "Lời chào, sự chào hỏi".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cuộc hẹn, lời hứa', 0, 1),
  (@NewQId, 'B', N'Vâng.', 0, 2),
  (@NewQId, 'C', N'Hãy nhìn thật kỹ.', 0, 3),
  (@NewQId, 'D', N'Lời chào, sự chào hỏi', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (69, N'AUTO10_EX69_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Lời chào, sự chào hỏi":', N'Lời chào, sự chào hỏi', N'"Lời chào, sự chào hỏi" trong tiếng Hàn viết là "인사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'약속', 0, 1),
  (@NewQId, 'B', N'인사', 1, 2),
  (@NewQId, 'C', N'잘 봐.', 0, 3),
  (@NewQId, 'D', N'네.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (70, N'AUTO10_EX70_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "제시간" trong bài học có nghĩa là gì?', N'제시간', N'"제시간" (제시간) có nghĩa là "đúng thời gian".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đúng thời gian', 1, 1),
  (@NewQId, 'B', N'giờ ăn trưa, thời gian ăn trưa', 0, 2),
  (@NewQId, 'C', N'thời gian biểu, thời khóa biểu', 0, 3),
  (@NewQId, 'D', N'thời gian làm việc', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (70, N'AUTO10_EX70_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đúng thời gian":', N'đúng thời gian', N'"đúng thời gian" trong tiếng Hàn viết là "제시간".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'점심시간', 0, 1),
  (@NewQId, 'B', N'근무 시간', 0, 2),
  (@NewQId, 'C', N'제시간', 1, 3),
  (@NewQId, 'D', N'시간표', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (71, N'AUTO10_EX71_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가족계획" trong bài học có nghĩa là gì?', N'가족계획', N'"가족계획" (가족꼐획/가족께훽) có nghĩa là "kế hoạch gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'một gia đình', 0, 1),
  (@NewQId, 'B', N'kế hoạch gia đình', 1, 2),
  (@NewQId, 'C', N'Bố mẹ', 0, 3),
  (@NewQId, 'D', N'gia đình hạt nhân', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (71, N'AUTO10_EX71_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "kế hoạch gia đình":', N'kế hoạch gia đình', N'"kế hoạch gia đình" trong tiếng Hàn viết là "가족계획".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'핵가족', 0, 1),
  (@NewQId, 'B', N'부모님', 0, 2),
  (@NewQId, 'C', N'일가족', 0, 3),
  (@NewQId, 'D', N'가족계획', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (72, N'AUTO10_EX72_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "쇼핑센터" trong bài học có nghĩa là gì?', N'쇼핑센터', N'"쇼핑센터" có nghĩa là "trung tâm mua sắm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giảm giá', 0, 1),
  (@NewQId, 'B', N'thức ăn đường phố', 0, 2),
  (@NewQId, 'C', N'trung tâm mua sắm', 1, 3),
  (@NewQId, 'D', N'túi đựng hàng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (72, N'AUTO10_EX72_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trung tâm mua sắm":', N'trung tâm mua sắm', N'"trung tâm mua sắm" trong tiếng Hàn viết là "쇼핑센터".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'쇼핑센터', 1, 1),
  (@NewQId, 'B', N'쇼핑백', 0, 2),
  (@NewQId, 'C', N'할인', 0, 3),
  (@NewQId, 'D', N'길거리 음식', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (73, N'AUTO10_EX73_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "계산하다" trong bài học có nghĩa là gì?', N'계산하다', N'"계산하다" (gye-san-ha-da) có nghĩa là "Tính tiền, thanh toán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'món ăn theo mùa', 0, 1),
  (@NewQId, 'B', N'Giá cả', 0, 2),
  (@NewQId, 'C', N'bàn ăn, mâm cơm', 0, 3),
  (@NewQId, 'D', N'Tính tiền, thanh toán', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (73, N'AUTO10_EX73_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính tiền, thanh toán":', N'Tính tiền, thanh toán', N'"Tính tiền, thanh toán" trong tiếng Hàn viết là "계산하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식상', 0, 1),
  (@NewQId, 'B', N'가격', 0, 2),
  (@NewQId, 'C', N'계산하다', 1, 3),
  (@NewQId, 'D', N'제철 음식', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (74, N'AUTO10_EX74_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "국내 여행" trong bài học có nghĩa là gì?', N'국내 여행', N'"국내 여행" có nghĩa là "du lịch nội địa, du lịch trong nước".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'du lịch nội địa, du lịch trong nước', 1, 1),
  (@NewQId, 'B', N'cảnh sát giao thông', 0, 2),
  (@NewQId, 'C', N'trật tự giao thông', 0, 3),
  (@NewQId, 'D', N'điểm du lịch, địa điểm du lịch', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (74, N'AUTO10_EX74_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "du lịch nội địa, du lịch trong nước":', N'du lịch nội địa, du lịch trong nước', N'"du lịch nội địa, du lịch trong nước" trong tiếng Hàn viết là "국내 여행".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'국내 여행', 1, 1),
  (@NewQId, 'B', N'교통질서', 0, 2),
  (@NewQId, 'C', N'여행지', 0, 3),
  (@NewQId, 'D', N'교통경찰', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (75, N'AUTO10_EX75_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "배낭여행" trong bài học có nghĩa là gì?', N'배낭여행', N'"배낭여행" (배ː낭녀행) có nghĩa là "du lịch ba lô".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phương tiện giao thông', 0, 1),
  (@NewQId, 'B', N'Giao thông', 0, 2),
  (@NewQId, 'C', N'du lịch ba lô', 1, 3),
  (@NewQId, 'D', N'Sân bay', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (75, N'AUTO10_EX75_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "du lịch ba lô":', N'du lịch ba lô', N'"du lịch ba lô" trong tiếng Hàn viết là "배낭여행".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통편', 0, 1),
  (@NewQId, 'B', N'교통', 0, 2),
  (@NewQId, 'C', N'공항', 0, 3),
  (@NewQId, 'D', N'배낭여행', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (76, N'AUTO10_EX76_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "그" trong bài học có nghĩa là gì?', N'그', N'"그" có nghĩa là "Định từ (그 사람)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Định từ (그 사람)', 1, 1),
  (@NewQId, 'B', N'Đại từ (−)', 0, 2),
  (@NewQId, 'C', N'Phó từ (잘 알다)', 0, 3),
  (@NewQId, 'D', N'Danh từ (이 쌓이다)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (76, N'AUTO10_EX76_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Định từ (그 사람)":', N'Định từ (그 사람)', N'"Định từ (그 사람)" trong tiếng Hàn viết là "그".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'그것', 0, 1),
  (@NewQId, 'B', N'일', 0, 2),
  (@NewQId, 'C', N'그', 1, 3),
  (@NewQId, 'D', N'잘', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (77, N'AUTO10_EX77_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Lời chào, sự chào hỏi', 0, 1),
  (@NewQId, 'B', N'Con vịt kìa!', 0, 2),
  (@NewQId, 'C', N'Chào buổi sáng!', 0, 3),
  (@NewQId, 'D', N'Cuộc hẹn, lời hứa', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (77, N'AUTO10_EX77_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'숙여!', 0, 1),
  (@NewQId, 'B', N'약속', 1, 2),
  (@NewQId, 'C', N'인사', 0, 3),
  (@NewQId, 'D', N'안녕?', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (78, N'AUTO10_EX78_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "대학교" trong bài học có nghĩa là gì?', N'대학교', N'"대학교" (대ː학꾜) có nghĩa là "trường đại học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trường tiểu học, trường cấp một', 0, 1),
  (@NewQId, 'B', N'trường công lập', 0, 2),
  (@NewQId, 'C', N'trường đại học', 1, 3),
  (@NewQId, 'D', N'trường nữ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (78, N'AUTO10_EX78_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trường đại học":', N'trường đại học', N'"trường đại học" trong tiếng Hàn viết là "대학교".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'대학교', 1, 1),
  (@NewQId, 'B', N'여학교', 0, 2),
  (@NewQId, 'C', N'초등학교', 0, 3),
  (@NewQId, 'D', N'공립 학교', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (79, N'AUTO10_EX79_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인사" trong bài học có nghĩa là gì?', N'인사', N'"인사" (in-sa) có nghĩa là "Lời chào, sự chào hỏi".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Thật khó tin!', 0, 1),
  (@NewQId, 'B', N'Lời chào, sự chào hỏi', 1, 2),
  (@NewQId, 'C', N'Cuộc hẹn, lời hứa', 0, 3),
  (@NewQId, 'D', N'Mẹ nó!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (79, N'AUTO10_EX79_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Lời chào, sự chào hỏi":', N'Lời chào, sự chào hỏi', N'"Lời chào, sự chào hỏi" trong tiếng Hàn viết là "인사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'약속', 0, 1),
  (@NewQId, 'B', N'제미!', 0, 2),
  (@NewQId, 'C', N'설마!', 0, 3),
  (@NewQId, 'D', N'인사', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (80, N'AUTO10_EX80_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "생활시간" trong bài học có nghĩa là gì?', N'생활시간', N'"생활시간" (생활시간) có nghĩa là "thời gian sinh hoạt".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thời gian sinh hoạt', 1, 1),
  (@NewQId, 'B', N'trong nháy mắt, trong phút chốc', 0, 2),
  (@NewQId, 'C', N'thời gian biểu, thời khóa biểu', 0, 3),
  (@NewQId, 'D', N'đúng thời gian', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (80, N'AUTO10_EX80_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thời gian sinh hoạt":', N'thời gian sinh hoạt', N'"thời gian sinh hoạt" trong tiếng Hàn viết là "생활시간".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'생활시간', 1, 1),
  (@NewQId, 'B', N'시간표', 0, 2),
  (@NewQId, 'C', N'제시간', 0, 3),
  (@NewQId, 'D', N'삽시간', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (81, N'AUTO10_EX81_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인사" trong bài học có nghĩa là gì?', N'인사', N'"인사" (in-sa) có nghĩa là "Lời chào, sự chào hỏi".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Hử?', 0, 1),
  (@NewQId, 'B', N'Tấn công!', 0, 2),
  (@NewQId, 'C', N'Chết đi!', 0, 3),
  (@NewQId, 'D', N'Lời chào, sự chào hỏi', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (81, N'AUTO10_EX81_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Lời chào, sự chào hỏi":', N'Lời chào, sự chào hỏi', N'"Lời chào, sự chào hỏi" trong tiếng Hàn viết là "인사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'ㅇ?', 0, 1),
  (@NewQId, 'B', N'인사', 1, 2),
  (@NewQId, 'C', N'죽어!', 0, 3),
  (@NewQId, 'D', N'공격!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (13, N'AUTO10_EX13_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "준비" trong bài học có nghĩa là gì?', N'준비', N'"준비" (jun-bi) có nghĩa là "Sự chuẩn bị".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phương tiện và công trình giao thông', 0, 1),
  (@NewQId, 'B', N'công ty du lịch, công ty lữ hành', 0, 2),
  (@NewQId, 'C', N'du lịch tuần trăng mật, đi nghỉ tuần trăng mật', 0, 3),
  (@NewQId, 'D', N'Sự chuẩn bị', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (13, N'AUTO10_EX13_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Sự chuẩn bị":', N'Sự chuẩn bị', N'"Sự chuẩn bị" trong tiếng Hàn viết là "준비".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'신혼여행', 0, 1),
  (@NewQId, 'B', N'여행사', 0, 2),
  (@NewQId, 'C', N'준비', 1, 3),
  (@NewQId, 'D', N'교통 기관', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (14, N'AUTO10_EX14_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "약속" trong bài học có nghĩa là gì?', N'약속', N'"약속" (yak-sok) có nghĩa là "Cuộc hẹn, lời hứa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Cuộc hẹn, lời hứa', 1, 1),
  (@NewQId, 'B', N'Không.', 0, 2),
  (@NewQId, 'C', N'Chúc ngủ ngon.', 0, 3),
  (@NewQId, 'D', N'Đừng làm thế!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (14, N'AUTO10_EX14_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Cuộc hẹn, lời hứa":', N'Cuộc hẹn, lời hứa', N'"Cuộc hẹn, lời hứa" trong tiếng Hàn viết là "약속".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'약속', 1, 1),
  (@NewQId, 'B', N'잘자.', 0, 2),
  (@NewQId, 'C', N'하지 마!', 0, 3),
  (@NewQId, 'D', N'아니.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (82, N'AUTO10_EX82_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "계산하다" trong bài học có nghĩa là gì?', N'계산하다', N'"계산하다" (gye-san-ha-da) có nghĩa là "Tính tiền, thanh toán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính tiền, thanh toán', 1, 1),
  (@NewQId, 'B', N'Hóa đơn', 0, 2),
  (@NewQId, 'C', N'việc mua sắm qua mạng', 0, 3),
  (@NewQId, 'D', N'giáo dục học đường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (82, N'AUTO10_EX82_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính tiền, thanh toán":', N'Tính tiền, thanh toán', N'"Tính tiền, thanh toán" trong tiếng Hàn viết là "계산하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'영수증', 0, 1),
  (@NewQId, 'B', N'학교 교육', 0, 2),
  (@NewQId, 'C', N'계산하다', 1, 3),
  (@NewQId, 'D', N'홈 쇼핑', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (83, N'AUTO10_EX83_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "쇼핑센터" trong bài học có nghĩa là gì?', N'쇼핑센터', N'"쇼핑센터" có nghĩa là "trung tâm mua sắm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giảm giá', 0, 1),
  (@NewQId, 'B', N'trung tâm mua sắm', 1, 2),
  (@NewQId, 'C', N'quán ăn, tiệm ăn', 0, 3),
  (@NewQId, 'D', N'thức ăn đường phố', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (83, N'AUTO10_EX83_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trung tâm mua sắm":', N'trung tâm mua sắm', N'"trung tâm mua sắm" trong tiếng Hàn viết là "쇼핑센터".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'길거리 음식', 0, 1),
  (@NewQId, 'B', N'음식점', 0, 2),
  (@NewQId, 'C', N'할인', 0, 3),
  (@NewQId, 'D', N'쇼핑센터', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (84, N'AUTO10_EX84_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "직계 가족" trong bài học có nghĩa là gì?', N'직계 가족', N'"직계 가족" có nghĩa là "gia đình trực hệ".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thân nhân, gia quyến', 0, 1),
  (@NewQId, 'B', N'Em (trai/gái)', 0, 2),
  (@NewQId, 'C', N'gia đình trực hệ', 1, 3),
  (@NewQId, 'D', N'Anh em', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (84, N'AUTO10_EX84_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "gia đình trực hệ":', N'gia đình trực hệ', N'"gia đình trực hệ" trong tiếng Hàn viết là "직계 가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'직계 가족', 1, 1),
  (@NewQId, 'B', N'형제', 0, 2),
  (@NewQId, 'C', N'유가족', 0, 3),
  (@NewQId, 'D', N'동생', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (85, N'AUTO10_EX85_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "지하철" trong bài học có nghĩa là gì?', N'지하철', N'"지하철" (ji-ha-cheol) có nghĩa là "Tàu điện ngầm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thông tin giao thông', 0, 1),
  (@NewQId, 'B', N'chuyện đi du lịch', 0, 2),
  (@NewQId, 'C', N'du lịch trọn gói', 0, 3),
  (@NewQId, 'D', N'Tàu điện ngầm', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (85, N'AUTO10_EX85_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tàu điện ngầm":', N'Tàu điện ngầm', N'"Tàu điện ngầm" trong tiếng Hàn viết là "지하철".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'패키지여행', 0, 1),
  (@NewQId, 'B', N'여행담', 0, 2),
  (@NewQId, 'C', N'지하철', 1, 3),
  (@NewQId, 'D', N'교통 정보', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (86, N'AUTO10_EX86_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "저어..." trong bài học có nghĩa là gì?', N'저어...', N'"저어..." có nghĩa là "Ờm...".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Ờm...', 1, 1),
  (@NewQId, 'B', N'Nhảy đi!', 0, 2),
  (@NewQId, 'C', N'Vâng.', 0, 3),
  (@NewQId, 'D', N'Bai nha!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (86, N'AUTO10_EX86_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Ờm...":', N'Ờm...', N'"Ờm..." trong tiếng Hàn viết là "저어...".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'저어...', 1, 1),
  (@NewQId, 'B', N'응.', 0, 2),
  (@NewQId, 'C', N'빠이!', 0, 3),
  (@NewQId, 'D', N'점프!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (87, N'AUTO10_EX87_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "ㅇ?" trong bài học có nghĩa là gì?', N'ㅇ?', N'"ㅇ?" có nghĩa là "Hử?".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tấn công!', 0, 1),
  (@NewQId, 'B', N'thời gian sinh hoạt', 0, 2),
  (@NewQId, 'C', N'Hử?', 1, 3),
  (@NewQId, 'D', N'Chết đi!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (87, N'AUTO10_EX87_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Hử?":', N'Hử?', N'"Hử?" trong tiếng Hàn viết là "ㅇ?".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'공격!', 0, 1),
  (@NewQId, 'B', N'생활시간', 0, 2),
  (@NewQId, 'C', N'죽어!', 0, 3),
  (@NewQId, 'D', N'ㅇ?', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (88, N'AUTO10_EX88_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "원시 사회" trong bài học có nghĩa là gì?', N'원시 사회', N'"원시 사회" có nghĩa là "xã hội nguyên thủy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội nguyên thủy', 1, 1),
  (@NewQId, 'B', N'bảo hiểm xã hội', 0, 2),
  (@NewQId, 'C', N'phúc lợi xã hội', 0, 3),
  (@NewQId, 'D', N'pháp luật, quy định của pháp luật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (88, N'AUTO10_EX88_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "xã hội nguyên thủy":', N'xã hội nguyên thủy', N'"xã hội nguyên thủy" trong tiếng Hàn viết là "원시 사회".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 보험', 0, 1),
  (@NewQId, 'B', N'법률', 0, 2),
  (@NewQId, 'C', N'원시 사회', 1, 3),
  (@NewQId, 'D', N'사회 복지', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (89, N'AUTO10_EX89_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "손" trong bài học có nghĩa là gì?', N'손', N'"손" có nghĩa là "Danh từ (신체의 일부)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (Hán Hàn: 先生- · 국어 선생님)', 0, 1),
  (@NewQId, 'B', N'Tính từ (사정이)', 0, 2),
  (@NewQId, 'C', N'Danh từ (시간; 어릴 때)', 0, 3),
  (@NewQId, 'D', N'Danh từ (신체의 일부)', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (89, N'AUTO10_EX89_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Danh từ (신체의 일부)":', N'Danh từ (신체의 일부)', N'"Danh từ (신체의 일부)" trong tiếng Hàn viết là "손".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'그렇다', 0, 1),
  (@NewQId, 'B', N'손', 1, 2),
  (@NewQId, 'C', N'선생님', 0, 3),
  (@NewQId, 'D', N'때', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (90, N'AUTO10_EX90_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "왜?" trong bài học có nghĩa là gì?', N'왜?', N'"왜?" có nghĩa là "Tại sao?".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Hắt xì!', 0, 1),
  (@NewQId, 'B', N'Bây giờ!', 0, 2),
  (@NewQId, 'C', N'Tại sao?', 1, 3),
  (@NewQId, 'D', N'Im miệng!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (90, N'AUTO10_EX90_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tại sao?":', N'Tại sao?', N'"Tại sao?" trong tiếng Hàn viết là "왜?".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'왜?', 1, 1),
  (@NewQId, 'B', N'입 닥쳐!', 0, 2),
  (@NewQId, 'C', N'에취!', 0, 3),
  (@NewQId, 'D', N'당장!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (91, N'AUTO10_EX91_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강체" trong bài học có nghĩa là gì?', N'건강체', N'"건강체" (건ː강체) có nghĩa là "cơ thể khoẻ mạnh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự quản lý sức khoẻ', 0, 1),
  (@NewQId, 'B', N'cơ thể khoẻ mạnh', 1, 2),
  (@NewQId, 'C', N'khỏe mạnh, khỏe khoắn', 0, 3),
  (@NewQId, 'D', N'chẩn đoán sức khoẻ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (91, N'AUTO10_EX91_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cơ thể khoẻ mạnh":', N'cơ thể khoẻ mạnh', N'"cơ thể khoẻ mạnh" trong tiếng Hàn viết là "건강체".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강하다', 0, 1),
  (@NewQId, 'B', N'건강 진단', 0, 2),
  (@NewQId, 'C', N'건강 관리', 0, 3),
  (@NewQId, 'D', N'건강체', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (92, N'AUTO10_EX92_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "계산하다" trong bài học có nghĩa là gì?', N'계산하다', N'"계산하다" (gye-san-ha-da) có nghĩa là "Tính tiền, thanh toán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính tiền, thanh toán', 1, 1),
  (@NewQId, 'B', N'Hóa đơn', 0, 2),
  (@NewQId, 'C', N'giáo dục học đường', 0, 3),
  (@NewQId, 'D', N'việc mua sắm qua mạng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (92, N'AUTO10_EX92_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính tiền, thanh toán":', N'Tính tiền, thanh toán', N'"Tính tiền, thanh toán" trong tiếng Hàn viết là "계산하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'계산하다', 1, 1),
  (@NewQId, 'B', N'학교 교육', 0, 2),
  (@NewQId, 'C', N'홈 쇼핑', 0, 3),
  (@NewQId, 'D', N'영수증', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (93, N'AUTO10_EX93_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "쇼핑센터" trong bài học có nghĩa là gì?', N'쇼핑센터', N'"쇼핑센터" có nghĩa là "trung tâm mua sắm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giảm giá', 0, 1),
  (@NewQId, 'B', N'thức ăn đường phố', 0, 2),
  (@NewQId, 'C', N'quán ăn, tiệm ăn', 0, 3),
  (@NewQId, 'D', N'trung tâm mua sắm', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (93, N'AUTO10_EX93_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trung tâm mua sắm":', N'trung tâm mua sắm', N'"trung tâm mua sắm" trong tiếng Hàn viết là "쇼핑센터".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'할인', 0, 1),
  (@NewQId, 'B', N'쇼핑센터', 1, 2),
  (@NewQId, 'C', N'음식점', 0, 3),
  (@NewQId, 'D', N'길거리 음식', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (94, N'AUTO10_EX94_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "핵가족" trong bài học có nghĩa là gì?', N'핵가족', N'"핵가족" (핵까족) có nghĩa là "gia đình hạt nhân".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'gia đình hạt nhân', 1, 1),
  (@NewQId, 'B', N'mang tính gia đình', 0, 2),
  (@NewQId, 'C', N'Bố mẹ', 0, 3),
  (@NewQId, 'D', N'thành viên gia đình', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (94, N'AUTO10_EX94_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "gia đình hạt nhân":', N'gia đình hạt nhân', N'"gia đình hạt nhân" trong tiếng Hàn viết là "핵가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가족적', 0, 1),
  (@NewQId, 'B', N'가족원', 0, 2),
  (@NewQId, 'C', N'핵가족', 1, 3),
  (@NewQId, 'D', N'부모님', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (95, N'AUTO10_EX95_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통경찰" trong bài học có nghĩa là gì?', N'교통경찰', N'"교통경찰" (교통경찰) có nghĩa là "cảnh sát giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'điểm du lịch, địa điểm du lịch', 0, 1),
  (@NewQId, 'B', N'cảnh sát giao thông', 1, 2),
  (@NewQId, 'C', N'du lịch ba lô', 0, 3),
  (@NewQId, 'D', N'phí giao thông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (95, N'AUTO10_EX95_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cảnh sát giao thông":', N'cảnh sát giao thông', N'"cảnh sát giao thông" trong tiếng Hàn viết là "교통경찰".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통비', 0, 1),
  (@NewQId, 'B', N'배낭여행', 0, 2),
  (@NewQId, 'C', N'여행지', 0, 3),
  (@NewQId, 'D', N'교통경찰', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (96, N'AUTO10_EX96_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "점프!" trong bài học có nghĩa là gì?', N'점프!', N'"점프!" có nghĩa là "Nhảy đi!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bai nha!', 0, 1),
  (@NewQId, 'B', N'Hả?', 0, 2),
  (@NewQId, 'C', N'Nhảy đi!', 1, 3),
  (@NewQId, 'D', N'Vâng.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (96, N'AUTO10_EX96_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Nhảy đi!":', N'Nhảy đi!', N'"Nhảy đi!" trong tiếng Hàn viết là "점프!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'점프!', 1, 1),
  (@NewQId, 'B', N'응.', 0, 2),
  (@NewQId, 'C', N'빠이!', 0, 3),
  (@NewQId, 'D', N'뭐?', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (97, N'AUTO10_EX97_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "당장!" trong bài học có nghĩa là gì?', N'당장!', N'"당장!" có nghĩa là "Bây giờ!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Im miệng!', 0, 1),
  (@NewQId, 'B', N'Vâng.', 0, 2),
  (@NewQId, 'C', N'Hắt xì!', 0, 3),
  (@NewQId, 'D', N'Bây giờ!', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (97, N'AUTO10_EX97_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bây giờ!":', N'Bây giờ!', N'"Bây giờ!" trong tiếng Hàn viết là "당장!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'에취!', 0, 1),
  (@NewQId, 'B', N'네.', 0, 2),
  (@NewQId, 'C', N'당장!', 1, 3),
  (@NewQId, 'D', N'입 닥쳐!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (98, N'AUTO10_EX98_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화원" trong bài học có nghĩa là gì?', N'문화원', N'"문화원" (문화원) có nghĩa là "viện văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'viện văn hóa', 1, 1),
  (@NewQId, 'B', N'đa văn hoá', 0, 2),
  (@NewQId, 'C', N'Quyền lợi, quyền hạn', 0, 3),
  (@NewQId, 'D', N'xã hội văn minh', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (98, N'AUTO10_EX98_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "viện văn hóa":', N'viện văn hóa', N'"viện văn hóa" trong tiếng Hàn viết là "문화원".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화원', 1, 1),
  (@NewQId, 'B', N'권리', 0, 2),
  (@NewQId, 'C', N'문명사회', 0, 3),
  (@NewQId, 'D', N'다문화', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (99, N'AUTO10_EX99_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "시" trong bài học có nghĩa là gì?', N'시', N'"시" có nghĩa là "의존명사 (Hán Hàn: 時 · 몇 시/태어난 시)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Động từ (밖으로)', 0, 1),
  (@NewQId, 'B', N'Đại từ (그, 저)', 0, 2),
  (@NewQId, 'C', N'의존명사 (Hán Hàn: 時 · 몇 시/태어난 시)', 1, 3),
  (@NewQId, 'D', N'Tính từ (재미가)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (99, N'AUTO10_EX99_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "의존명사 (Hán Hàn: 時 · 몇 시/태어난 시)":', N'의존명사 (Hán Hàn: 時 · 몇 시/태어난 시)', N'"의존명사 (Hán Hàn: 時 · 몇 시/태어난 시)" trong tiếng Hàn viết là "시".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'나가다', 0, 1),
  (@NewQId, 'B', N'이', 0, 2),
  (@NewQId, 'C', N'없다', 0, 3),
  (@NewQId, 'D', N'시', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (100, N'AUTO10_EX100_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "말해." trong bài học có nghĩa là gì?', N'말해.', N'"말해." có nghĩa là "Nói cho tôi đi.".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Nói cho tôi đi.', 1, 1),
  (@NewQId, 'B', N'Tôi không biết.', 0, 2),
  (@NewQId, 'C', N'Cuộc hẹn, lời hứa', 0, 3),
  (@NewQId, 'D', N'Đau!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (100, N'AUTO10_EX100_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Nói cho tôi đi.":', N'Nói cho tôi đi.', N'"Nói cho tôi đi." trong tiếng Hàn viết là "말해.".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'몰라.', 0, 1),
  (@NewQId, 'B', N'아야!', 0, 2),
  (@NewQId, 'C', N'말해.', 1, 3),
  (@NewQId, 'D', N'약속', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (101, N'AUTO10_EX101_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강체" trong bài học có nghĩa là gì?', N'건강체', N'"건강체" (건ː강체) có nghĩa là "cơ thể khoẻ mạnh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'khỏe mạnh, khỏe khoắn', 0, 1),
  (@NewQId, 'B', N'sự quản lý sức khoẻ', 0, 2),
  (@NewQId, 'C', N'chẩn đoán sức khoẻ', 0, 3),
  (@NewQId, 'D', N'cơ thể khoẻ mạnh', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (101, N'AUTO10_EX101_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cơ thể khoẻ mạnh":', N'cơ thể khoẻ mạnh', N'"cơ thể khoẻ mạnh" trong tiếng Hàn viết là "건강체".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강 관리', 0, 1),
  (@NewQId, 'B', N'건강체', 1, 2),
  (@NewQId, 'C', N'건강하다', 0, 3),
  (@NewQId, 'D', N'건강 진단', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (102, N'AUTO10_EX102_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "계산하다" trong bài học có nghĩa là gì?', N'계산하다', N'"계산하다" (gye-san-ha-da) có nghĩa là "Tính tiền, thanh toán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục học đường', 0, 1),
  (@NewQId, 'B', N'việc mua sắm qua mạng', 0, 2),
  (@NewQId, 'C', N'Tính tiền, thanh toán', 1, 3),
  (@NewQId, 'D', N'thời gian làm việc', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (102, N'AUTO10_EX102_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính tiền, thanh toán":', N'Tính tiền, thanh toán', N'"Tính tiền, thanh toán" trong tiếng Hàn viết là "계산하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'계산하다', 1, 1),
  (@NewQId, 'B', N'근무 시간', 0, 2),
  (@NewQId, 'C', N'학교 교육', 0, 3),
  (@NewQId, 'D', N'홈 쇼핑', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (103, N'AUTO10_EX103_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "쇼핑" trong bài học có nghĩa là gì?', N'쇼핑', N'"쇼핑" có nghĩa là "việc mua sắm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trung tâm mua sắm', 0, 1),
  (@NewQId, 'B', N'việc mua sắm', 1, 2),
  (@NewQId, 'C', N'trung tâm mua sắm, shopping mall', 0, 3),
  (@NewQId, 'D', N'đồ ăn thức uống', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (103, N'AUTO10_EX103_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "việc mua sắm":', N'việc mua sắm', N'"việc mua sắm" trong tiếng Hàn viết là "쇼핑".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'쇼핑몰', 0, 1),
  (@NewQId, 'B', N'음식물', 0, 2),
  (@NewQId, 'C', N'쇼핑센터', 0, 3),
  (@NewQId, 'D', N'쇼핑', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (104, N'AUTO10_EX104_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "직계 가족" trong bài học có nghĩa là gì?', N'직계 가족', N'"직계 가족" có nghĩa là "gia đình trực hệ".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'gia đình trực hệ', 1, 1),
  (@NewQId, 'B', N'Bà (nội/ngoại)', 0, 2),
  (@NewQId, 'C', N'thân nhân, gia quyến', 0, 3),
  (@NewQId, 'D', N'Anh em', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (104, N'AUTO10_EX104_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "gia đình trực hệ":', N'gia đình trực hệ', N'"gia đình trực hệ" trong tiếng Hàn viết là "직계 가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'직계 가족', 1, 1),
  (@NewQId, 'B', N'유가족', 0, 2),
  (@NewQId, 'C', N'형제', 0, 3),
  (@NewQId, 'D', N'할머니', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (105, N'AUTO10_EX105_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "밀월여행" trong bài học có nghĩa là gì?', N'밀월여행', N'"밀월여행" (미뤌려행) có nghĩa là "du lịch tuần trăng mật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'mạng giao thông', 0, 1),
  (@NewQId, 'B', N'cảnh sát giao thông', 0, 2),
  (@NewQId, 'C', N'du khách, khách du lịch', 0, 3),
  (@NewQId, 'D', N'du lịch tuần trăng mật', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (105, N'AUTO10_EX105_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "du lịch tuần trăng mật":', N'du lịch tuần trăng mật', N'"du lịch tuần trăng mật" trong tiếng Hàn viết là "밀월여행".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통망', 0, 1),
  (@NewQId, 'B', N'밀월여행', 1, 2),
  (@NewQId, 'C', N'여행객', 0, 3),
  (@NewQId, 'D', N'교통순경', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (106, N'AUTO10_EX106_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "씨발!" trong bài học có nghĩa là gì?', N'씨발!', N'"씨발!" có nghĩa là "Mẹ nó!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Mẹ nó!', 1, 1),
  (@NewQId, 'B', N'Lạnh.', 0, 2),
  (@NewQId, 'C', N'Thật sao?', 0, 3),
  (@NewQId, 'D', N'Chạy!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (106, N'AUTO10_EX106_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Mẹ nó!":', N'Mẹ nó!', N'"Mẹ nó!" trong tiếng Hàn viết là "씨발!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'추워.', 0, 1),
  (@NewQId, 'B', N'도망가!', 0, 2),
  (@NewQId, 'C', N'씨발!', 1, 3),
  (@NewQId, 'D', N'정말?', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (107, N'AUTO10_EX107_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가!" trong bài học có nghĩa là gì?', N'가!', N'"가!" có nghĩa là "Đi đi!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Này.', 0, 1),
  (@NewQId, 'B', N'Đi đi!', 1, 2),
  (@NewQId, 'C', N'Chạy!', 0, 3),
  (@NewQId, 'D', N'Tại sao?', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (107, N'AUTO10_EX107_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Đi đi!":', N'Đi đi!', N'"Đi đi!" trong tiếng Hàn viết là "가!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'왜?', 0, 1),
  (@NewQId, 'B', N'뛰어!', 0, 2),
  (@NewQId, 'C', N'있지.', 0, 3),
  (@NewQId, 'D', N'가!', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (108, N'AUTO10_EX108_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회봉사" trong bài học có nghĩa là gì?', N'사회봉사', N'"사회봉사" (사회봉사/사훼봉사) có nghĩa là "hoạt động từ thiện xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội phúc lợi', 0, 1),
  (@NewQId, 'B', N'viện văn hóa', 0, 2),
  (@NewQId, 'C', N'hoạt động từ thiện xã hội', 1, 3),
  (@NewQId, 'D', N'trang xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (108, N'AUTO10_EX108_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "hoạt động từ thiện xã hội":', N'hoạt động từ thiện xã hội', N'"hoạt động từ thiện xã hội" trong tiếng Hàn viết là "사회봉사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회봉사', 1, 1),
  (@NewQId, 'B', N'사회면', 0, 2),
  (@NewQId, 'C', N'복지 사회', 0, 3),
  (@NewQId, 'D', N'문화원', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (109, N'AUTO10_EX109_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "내다" trong bài học có nghĩa là gì?', N'내다', N'"내다" có nghĩa là "Động từ (길을 ~; 문제를)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Động từ (운동을)', 0, 1),
  (@NewQId, 'B', N'Tính từ (서로 같다)', 0, 2),
  (@NewQId, 'C', N'Phó từ (못 마시다)', 0, 3),
  (@NewQId, 'D', N'Động từ (길을 ~; 문제를)', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (109, N'AUTO10_EX109_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (길을 ~; 문제를)":', N'Động từ (길을 ~; 문제를)', N'"Động từ (길을 ~; 문제를)" trong tiếng Hàn viết là "내다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'못', 0, 1),
  (@NewQId, 'B', N'같다', 0, 2),
  (@NewQId, 'C', N'내다', 1, 3),
  (@NewQId, 'D', N'하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (110, N'AUTO10_EX110_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "지금!" trong bài học có nghĩa là gì?', N'지금!', N'"지금!" có nghĩa là "Bây giờ!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bây giờ!', 1, 1),
  (@NewQId, 'B', N'Đừng có rầu rĩ quá như thế.', 0, 2),
  (@NewQId, 'C', N'Tại sao?', 0, 3),
  (@NewQId, 'D', N'Không.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (110, N'AUTO10_EX110_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bây giờ!":', N'Bây giờ!', N'"Bây giờ!" trong tiếng Hàn viết là "지금!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'지금!', 1, 1),
  (@NewQId, 'B', N'왜요?', 0, 2),
  (@NewQId, 'C', N'아니.', 0, 3),
  (@NewQId, 'D', N'힘내.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (111, N'AUTO10_EX111_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강체" trong bài học có nghĩa là gì?', N'건강체', N'"건강체" (건ː강체) có nghĩa là "cơ thể khoẻ mạnh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'khỏe mạnh, khỏe khoắn', 0, 1),
  (@NewQId, 'B', N'sự quản lý sức khoẻ', 0, 2),
  (@NewQId, 'C', N'cơ thể khoẻ mạnh', 1, 3),
  (@NewQId, 'D', N'chẩn đoán sức khoẻ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (111, N'AUTO10_EX111_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cơ thể khoẻ mạnh":', N'cơ thể khoẻ mạnh', N'"cơ thể khoẻ mạnh" trong tiếng Hàn viết là "건강체".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강하다', 0, 1),
  (@NewQId, 'B', N'건강 관리', 0, 2),
  (@NewQId, 'C', N'건강 진단', 0, 3),
  (@NewQId, 'D', N'건강체', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (112, N'AUTO10_EX112_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "계산하다" trong bài học có nghĩa là gì?', N'계산하다', N'"계산하다" (gye-san-ha-da) có nghĩa là "Tính tiền, thanh toán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính tiền, thanh toán', 1, 1),
  (@NewQId, 'B', N'lượng thức ăn', 0, 2),
  (@NewQId, 'C', N'nhà giáo dục', 0, 3),
  (@NewQId, 'D', N'việc mua sắm qua mạng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (112, N'AUTO10_EX112_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính tiền, thanh toán":', N'Tính tiền, thanh toán', N'"Tính tiền, thanh toán" trong tiếng Hàn viết là "계산하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식량', 0, 1),
  (@NewQId, 'B', N'홈 쇼핑', 0, 2),
  (@NewQId, 'C', N'계산하다', 1, 3),
  (@NewQId, 'D', N'교육가', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (113, N'AUTO10_EX113_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "음식" trong bài học có nghĩa là gì?', N'음식', N'"음식" (음ː식) có nghĩa là "thức ăn, đồ ăn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'việc mua sắm', 0, 1),
  (@NewQId, 'B', N'quán ăn, tiệm ăn', 0, 2),
  (@NewQId, 'C', N'Gọi món, đặt hàng', 0, 3),
  (@NewQId, 'D', N'thức ăn, đồ ăn', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (113, N'AUTO10_EX113_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thức ăn, đồ ăn":', N'thức ăn, đồ ăn', N'"thức ăn, đồ ăn" trong tiếng Hàn viết là "음식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식점', 0, 1),
  (@NewQId, 'B', N'음식', 1, 2),
  (@NewQId, 'C', N'쇼핑', 0, 3),
  (@NewQId, 'D', N'주문하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (114, N'AUTO10_EX114_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "이산가족" trong bài học có nghĩa là gì?', N'이산가족', N'"이산가족" (이ː산가족) có nghĩa là "gia đình ly tán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'cuộc họp gia đình, họp mặt gia đình', 0, 1),
  (@NewQId, 'B', N'kế hoạch gia đình', 0, 2),
  (@NewQId, 'C', N'gia đình ly tán', 1, 3),
  (@NewQId, 'D', N'gia đình nhỏ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (114, N'AUTO10_EX114_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "gia đình ly tán":', N'gia đình ly tán', N'"gia đình ly tán" trong tiếng Hàn viết là "이산가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'이산가족', 1, 1),
  (@NewQId, 'B', N'소가족', 0, 2),
  (@NewQId, 'C', N'가족회의', 0, 3),
  (@NewQId, 'D', N'가족계획', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (115, N'AUTO10_EX115_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통정리" trong bài học có nghĩa là gì?', N'교통정리', N'"교통정리" (교통정니) có nghĩa là "sự điều khiển giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tín hiệu giao thông', 0, 1),
  (@NewQId, 'B', N'sự điều khiển giao thông', 1, 2),
  (@NewQId, 'C', N'Đặt vé trước', 0, 3),
  (@NewQId, 'D', N'chuyện đi du lịch', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (115, N'AUTO10_EX115_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự điều khiển giao thông":', N'sự điều khiển giao thông', N'"sự điều khiển giao thông" trong tiếng Hàn viết là "교통정리".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예매하다', 0, 1),
  (@NewQId, 'B', N'여행담', 0, 2),
  (@NewQId, 'C', N'교통 신호', 0, 3),
  (@NewQId, 'D', N'교통정리', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (116, N'AUTO10_EX116_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "당장!" trong bài học có nghĩa là gì?', N'당장!', N'"당장!" có nghĩa là "Bây giờ!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Bây giờ!', 1, 1),
  (@NewQId, 'B', N'Im miệng!', 0, 2),
  (@NewQId, 'C', N'Hắt xì!', 0, 3),
  (@NewQId, 'D', N'Nghe này.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (116, N'AUTO10_EX116_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Bây giờ!":', N'Bây giờ!', N'"Bây giờ!" trong tiếng Hàn viết là "당장!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'당장!', 1, 1),
  (@NewQId, 'B', N'에취!', 0, 2),
  (@NewQId, 'C', N'들어.', 0, 3),
  (@NewQId, 'D', N'입 닥쳐!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (117, N'AUTO10_EX117_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "안녕." trong bài học có nghĩa là gì?', N'안녕.', N'"안녕." có nghĩa là "Chào chị.".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tôi đang bận.', 0, 1),
  (@NewQId, 'B', N'Không.', 0, 2),
  (@NewQId, 'C', N'Đi đi!', 0, 3),
  (@NewQId, 'D', N'Chào chị.', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (117, N'AUTO10_EX117_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Chào chị.":', N'Chào chị.', N'"Chào chị." trong tiếng Hàn viết là "안녕.".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'바빠.', 0, 1),
  (@NewQId, 'B', N'안녕.', 1, 2),
  (@NewQId, 'C', N'가!', 0, 3),
  (@NewQId, 'D', N'아니야.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (118, N'AUTO10_EX118_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "신문화" trong bài học có nghĩa là gì?', N'신문화', N'"신문화" (신문화) có nghĩa là "văn hóa mới".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa mới', 1, 1),
  (@NewQId, 'B', N'trang xã hội', 0, 2),
  (@NewQId, 'C', N'hoạt động từ thiện xã hội', 0, 3),
  (@NewQId, 'D', N'xã hội phúc lợi', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (118, N'AUTO10_EX118_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "văn hóa mới":', N'văn hóa mới', N'"văn hóa mới" trong tiếng Hàn viết là "신문화".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회면', 0, 1),
  (@NewQId, 'B', N'복지 사회', 0, 2),
  (@NewQId, 'C', N'신문화', 1, 3),
  (@NewQId, 'D', N'사회봉사', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (119, N'AUTO10_EX119_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "하나" trong bài học có nghĩa là gì?', N'하나', N'"하나" có nghĩa là "Số từ (숫자)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (을 벌다)', 0, 1),
  (@NewQId, 'B', N'Số từ (숫자)', 1, 2),
  (@NewQId, 'C', N'Tính từ (기억이)', 0, 3),
  (@NewQId, 'D', N'Phó từ (왜 그래?)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (119, N'AUTO10_EX119_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Số từ (숫자)":', N'Số từ (숫자)', N'"Số từ (숫자)" trong tiếng Hàn viết là "하나".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'왜', 0, 1),
  (@NewQId, 'B', N'새롭다', 0, 2),
  (@NewQId, 'C', N'돈', 0, 3),
  (@NewQId, 'D', N'하나', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (120, N'AUTO10_EX120_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "만나다" trong bài học có nghĩa là gì?', N'만나다', N'"만나다" có nghĩa là "Động từ (친구를)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Chào bạn.', 0, 1),
  (@NewQId, 'B', N'Vâng.', 0, 2),
  (@NewQId, 'C', N'Động từ (친구를)', 1, 3),
  (@NewQId, 'D', N'Nói cho tôi đi.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (120, N'AUTO10_EX120_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (친구를)":', N'Động từ (친구를)', N'"Động từ (친구를)" trong tiếng Hàn viết là "만나다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'만나다', 1, 1),
  (@NewQId, 'B', N'말해.', 0, 2),
  (@NewQId, 'C', N'안녕!', 0, 3),
  (@NewQId, 'D', N'네', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (121, N'AUTO10_EX121_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강" trong bài học có nghĩa là gì?', N'건강', N'"건강" (건ː강) có nghĩa là "sự khỏe mạnh, sức khỏe".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'khỏe mạnh, khỏe khoắn', 0, 1),
  (@NewQId, 'B', N'chẩn đoán sức khoẻ', 0, 2),
  (@NewQId, 'C', N'cơ thể khoẻ mạnh', 0, 3),
  (@NewQId, 'D', N'sự khỏe mạnh, sức khỏe', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (121, N'AUTO10_EX121_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự khỏe mạnh, sức khỏe":', N'sự khỏe mạnh, sức khỏe', N'"sự khỏe mạnh, sức khỏe" trong tiếng Hàn viết là "건강".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강체', 0, 1),
  (@NewQId, 'B', N'건강 진단', 0, 2),
  (@NewQId, 'C', N'건강', 1, 3),
  (@NewQId, 'D', N'건강하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (122, N'AUTO10_EX122_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "계산하다" trong bài học có nghĩa là gì?', N'계산하다', N'"계산하다" (gye-san-ha-da) có nghĩa là "Tính tiền, thanh toán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính tiền, thanh toán', 1, 1),
  (@NewQId, 'B', N'việc mua sắm qua mạng', 0, 2),
  (@NewQId, 'C', N'lượng thức ăn', 0, 3),
  (@NewQId, 'D', N'chuyến du lịch không tốn tiền', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (122, N'AUTO10_EX122_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính tiền, thanh toán":', N'Tính tiền, thanh toán', N'"Tính tiền, thanh toán" trong tiếng Hàn viết là "계산하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'계산하다', 1, 1),
  (@NewQId, 'B', N'음식량', 0, 2),
  (@NewQId, 'C', N'무전여행', 0, 3),
  (@NewQId, 'D', N'홈 쇼핑', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (123, N'AUTO10_EX123_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "주문하다" trong bài học có nghĩa là gì?', N'주문하다', N'"주문하다" (ju-mun-ha-da) có nghĩa là "Gọi món, đặt hàng".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'thức ăn, đồ ăn', 0, 1),
  (@NewQId, 'B', N'trung tâm mua sắm', 0, 2),
  (@NewQId, 'C', N'Gọi món, đặt hàng', 1, 3),
  (@NewQId, 'D', N'việc mua sắm', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (123, N'AUTO10_EX123_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Gọi món, đặt hàng":', N'Gọi món, đặt hàng', N'"Gọi món, đặt hàng" trong tiếng Hàn viết là "주문하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식', 0, 1),
  (@NewQId, 'B', N'쇼핑센터', 0, 2),
  (@NewQId, 'C', N'쇼핑', 0, 3),
  (@NewQId, 'D', N'주문하다', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (124, N'AUTO10_EX124_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "일가족" trong bài học có nghĩa là gì?', N'일가족', N'"일가족" (일가족) có nghĩa là "một gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'một gia đình', 1, 1),
  (@NewQId, 'B', N'gia đình lớn', 0, 2),
  (@NewQId, 'C', N'hình ảnh gia đình', 0, 3),
  (@NewQId, 'D', N'Ông (nội/ngoại)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (124, N'AUTO10_EX124_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "một gia đình":', N'một gia đình', N'"một gia đình" trong tiếng Hàn viết là "일가족".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'대가족', 0, 1),
  (@NewQId, 'B', N'할아버지', 0, 2),
  (@NewQId, 'C', N'일가족', 1, 3),
  (@NewQId, 'D', N'가족사진', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (125, N'AUTO10_EX125_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교통" trong bài học có nghĩa là gì?', N'교통', N'"교통" (gyo-tong) có nghĩa là "Giao thông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'lượng tham gia giao thông', 0, 1),
  (@NewQId, 'B', N'phí giao thông', 0, 2),
  (@NewQId, 'C', N'điểm du lịch, địa điểm du lịch', 0, 3),
  (@NewQId, 'D', N'Giao thông', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (125, N'AUTO10_EX125_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Giao thông":', N'Giao thông', N'"Giao thông" trong tiếng Hàn viết là "교통".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통비', 0, 1),
  (@NewQId, 'B', N'교통', 1, 2),
  (@NewQId, 'C', N'교통량', 0, 3),
  (@NewQId, 'D', N'여행지', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (126, N'AUTO10_EX126_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건배!" trong bài học có nghĩa là gì?', N'건배!', N'"건배!" có nghĩa là "Dô!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Ờm...', 0, 1),
  (@NewQId, 'B', N'Tạm biệt!', 0, 2),
  (@NewQId, 'C', N'Dô!', 1, 3),
  (@NewQId, 'D', N'Nhảy đi!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (126, N'AUTO10_EX126_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Dô!":', N'Dô!', N'"Dô!" trong tiếng Hàn viết là "건배!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건배!', 1, 1),
  (@NewQId, 'B', N'점프!', 0, 2),
  (@NewQId, 'C', N'저어...', 0, 3),
  (@NewQId, 'D', N'잘 가요!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (127, N'AUTO10_EX127_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예." trong bài học có nghĩa là gì?', N'예.', N'"예." có nghĩa là "Vâng.".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Đừng làm thế!', 0, 1),
  (@NewQId, 'B', N'Vâng.', 1, 2),
  (@NewQId, 'C', N'Không.', 0, 3),
  (@NewQId, 'D', N'Chúc ngủ ngon.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (127, N'AUTO10_EX127_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Vâng.":', N'Vâng.', N'"Vâng." trong tiếng Hàn viết là "예.".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'아니.', 0, 1),
  (@NewQId, 'B', N'잘자.', 0, 2),
  (@NewQId, 'C', N'하지 마!', 0, 3),
  (@NewQId, 'D', N'예.', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (128, N'AUTO10_EX128_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "법률가" trong bài học có nghĩa là gì?', N'법률가', N'"법률가" (범뉼가) có nghĩa là "luật sư, luật gia".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'luật sư, luật gia', 1, 1),
  (@NewQId, 'B', N'dự thảo luật', 0, 2),
  (@NewQId, 'C', N'sự đảm bảo xã hội', 0, 3),
  (@NewQId, 'D', N'văn hóa mới', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (128, N'AUTO10_EX128_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "luật sư, luật gia":', N'luật sư, luật gia', N'"luật sư, luật gia" trong tiếng Hàn viết là "법률가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'법률가', 1, 1),
  (@NewQId, 'B', N'사회 보장', 0, 2),
  (@NewQId, 'C', N'신문화', 0, 3),
  (@NewQId, 'D', N'법률안', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (129, N'AUTO10_EX129_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "들어가다" trong bài học có nghĩa là gì?', N'들어가다', N'"들어가다" có nghĩa là "Động từ (방으로)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (Hán Hàn: 方法 · 사용 방법)', 0, 1),
  (@NewQId, 'B', N'Danh từ (Hán Hàn: 敎育 · 을 받다)', 0, 2),
  (@NewQId, 'C', N'보조 용언', 0, 3),
  (@NewQId, 'D', N'Động từ (방으로)', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (129, N'AUTO10_EX129_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (방으로)":', N'Động từ (방으로)', N'"Động từ (방으로)" trong tiếng Hàn viết là "들어가다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'방법', 0, 1),
  (@NewQId, 'B', N'들어가다', 1, 2),
  (@NewQId, 'C', N'싶다', 0, 3),
  (@NewQId, 'D', N'교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (130, N'AUTO10_EX130_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "잘 가!" trong bài học có nghĩa là gì?', N'잘 가!', N'"잘 가!" có nghĩa là "Tạm biệt!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tạm biệt!', 1, 1),
  (@NewQId, 'B', N'Không.', 0, 2),
  (@NewQId, 'C', N'Chạy!', 0, 3),
  (@NewQId, 'D', N'Tại sao?', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (130, N'AUTO10_EX130_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tạm biệt!":', N'Tạm biệt!', N'"Tạm biệt!" trong tiếng Hàn viết là "잘 가!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'아니요.', 0, 1),
  (@NewQId, 'B', N'왜요?', 0, 2),
  (@NewQId, 'C', N'잘 가!', 1, 3),
  (@NewQId, 'D', N'뛰어!', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (131, N'AUTO10_EX131_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강 보험" trong bài học có nghĩa là gì?', N'건강 보험', N'"건강 보험" có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự khỏe mạnh, sức khỏe', 0, 1),
  (@NewQId, 'B', N'bảo hiểm y tế', 1, 2),
  (@NewQId, 'C', N'khỏe mạnh, khỏe khoắn', 0, 3),
  (@NewQId, 'D', N'cơ thể khoẻ mạnh', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (131, N'AUTO10_EX131_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "건강 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강체', 0, 1),
  (@NewQId, 'B', N'건강하다', 0, 2),
  (@NewQId, 'C', N'건강', 0, 3),
  (@NewQId, 'D', N'건강 보험', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (132, N'AUTO10_EX132_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "계산하다" trong bài học có nghĩa là gì?', N'계산하다', N'"계산하다" (gye-san-ha-da) có nghĩa là "Tính tiền, thanh toán".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà giáo dục', 0, 1),
  (@NewQId, 'B', N'lượng thức ăn', 0, 2),
  (@NewQId, 'C', N'Tính tiền, thanh toán', 1, 3),
  (@NewQId, 'D', N'việc mua sắm qua mạng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (132, N'AUTO10_EX132_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính tiền, thanh toán":', N'Tính tiền, thanh toán', N'"Tính tiền, thanh toán" trong tiếng Hàn viết là "계산하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'계산하다', 1, 1),
  (@NewQId, 'B', N'홈 쇼핑', 0, 2),
  (@NewQId, 'C', N'교육가', 0, 3),
  (@NewQId, 'D', N'음식량', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (133, N'AUTO10_EX133_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "주문하다" trong bài học có nghĩa là gì?', N'주문하다', N'"주문하다" (ju-mun-ha-da) có nghĩa là "Gọi món, đặt hàng".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'quán ăn, tiệm ăn', 0, 1),
  (@NewQId, 'B', N'mua sắm', 0, 2),
  (@NewQId, 'C', N'thức ăn, đồ ăn', 0, 3),
  (@NewQId, 'D', N'Gọi món, đặt hàng', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (133, N'AUTO10_EX133_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Gọi món, đặt hàng":', N'Gọi món, đặt hàng', N'"Gọi món, đặt hàng" trong tiếng Hàn viết là "주문하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'음식', 0, 1),
  (@NewQId, 'B', N'쇼핑하다', 0, 2),
  (@NewQId, 'C', N'주문하다', 1, 3),
  (@NewQId, 'D', N'음식점', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (134, N'AUTO10_EX134_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가족계획" trong bài học có nghĩa là gì?', N'가족계획', N'"가족계획" (가족꼐획/가족께훽) có nghĩa là "kế hoạch gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'kế hoạch gia đình', 1, 1),
  (@NewQId, 'B', N'một gia đình', 0, 2),
  (@NewQId, 'C', N'Em (trai/gái)', 0, 3),
  (@NewQId, 'D', N'gia đình hạt nhân', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (134, N'AUTO10_EX134_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "kế hoạch gia đình":', N'kế hoạch gia đình', N'"kế hoạch gia đình" trong tiếng Hàn viết là "가족계획".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가족계획', 1, 1),
  (@NewQId, 'B', N'동생', 0, 2),
  (@NewQId, 'C', N'핵가족', 0, 3),
  (@NewQId, 'D', N'일가족', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (135, N'AUTO10_EX135_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "여행가" trong bài học có nghĩa là gì?', N'여행가', N'"여행가" (여행가) có nghĩa là "nhà du lịch,  nhà lữ hành".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'địa ngục giao thông', 0, 1),
  (@NewQId, 'B', N'Giao thông', 0, 2),
  (@NewQId, 'C', N'nhà du lịch,  nhà lữ hành', 1, 3),
  (@NewQId, 'D', N'giao thông công cộng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (135, N'AUTO10_EX135_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà du lịch,  nhà lữ hành":', N'nhà du lịch,  nhà lữ hành', N'"nhà du lịch,  nhà lữ hành" trong tiếng Hàn viết là "여행가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교통지옥', 0, 1),
  (@NewQId, 'B', N'교통', 0, 2),
  (@NewQId, 'C', N'대중교통', 0, 3),
  (@NewQId, 'D', N'여행가', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (136, N'AUTO10_EX136_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "몰라요." trong bài học có nghĩa là gì?', N'몰라요.', N'"몰라요." có nghĩa là "Tôi không biết.".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tôi không biết.', 1, 1),
  (@NewQId, 'B', N'Hãy nhìn thật kỹ.', 0, 2),
  (@NewQId, 'C', N'Không.', 0, 3),
  (@NewQId, 'D', N'Vâng.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (136, N'AUTO10_EX136_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tôi không biết.":', N'Tôi không biết.', N'"Tôi không biết." trong tiếng Hàn viết là "몰라요.".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'잘 봐.', 0, 1),
  (@NewQId, 'B', N'네.', 0, 2),
  (@NewQId, 'C', N'몰라요.', 1, 3),
  (@NewQId, 'D', N'아냐.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (137, N'AUTO10_EX137_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "아뇨." trong bài học có nghĩa là gì?', N'아뇨.', N'"아뇨." có nghĩa là "Không.".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Đợi đã!', 0, 1),
  (@NewQId, 'B', N'Chạy!', 0, 2),
  (@NewQId, 'C', N'Lạnh.', 0, 3),
  (@NewQId, 'D', N'Không.', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (137, N'AUTO10_EX137_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Không.":', N'Không.', N'"Không." trong tiếng Hàn viết là "아뇨.".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'추워.', 0, 1),
  (@NewQId, 'B', N'아뇨.', 1, 2),
  (@NewQId, 'C', N'잠깐!', 0, 3),
  (@NewQId, 'D', N'추워요.', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (138, N'AUTO10_EX138_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "전통문화" trong bài học có nghĩa là gì?', N'전통문화', N'"전통문화" (전통문화) có nghĩa là "văn hóa truyền thống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội văn minh', 0, 1),
  (@NewQId, 'B', N'luật sư, luật gia', 0, 2),
  (@NewQId, 'C', N'văn hóa truyền thống', 1, 3),
  (@NewQId, 'D', N'tính pháp lý', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (138, N'AUTO10_EX138_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "văn hóa truyền thống":', N'văn hóa truyền thống', N'"văn hóa truyền thống" trong tiếng Hàn viết là "전통문화".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전통문화', 1, 1),
  (@NewQId, 'B', N'법률적', 0, 2),
  (@NewQId, 'C', N'문명사회', 0, 3),
  (@NewQId, 'D', N'법률가', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (139, N'AUTO10_EX139_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "잘 있어!" trong bài học có nghĩa là gì?', N'잘 있어!', N'"잘 있어!" có nghĩa là "Tạm biệt!".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Nói cho tôi đi.', 0, 1),
  (@NewQId, 'B', N'Tạm biệt!', 1, 2),
  (@NewQId, 'C', N'Danh từ (Hán Hàn: 親舊 · 를 만나다)', 0, 3),
  (@NewQId, 'D', N'Động từ (친구를)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (139, N'AUTO10_EX139_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tạm biệt!":', N'Tạm biệt!', N'"Tạm biệt!" trong tiếng Hàn viết là "잘 있어!".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'친구', 0, 1),
  (@NewQId, 'B', N'만나다', 0, 2),
  (@NewQId, 'C', N'말해.', 0, 3),
  (@NewQId, 'D', N'잘 있어!', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (15, N'AUTO10_EX15_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giải quyết', 0, 1),
  (@NewQId, 'B', N'bảo vệ môi trường', 0, 2),
  (@NewQId, 'C', N'Môi trường', 1, 3),
  (@NewQId, 'D', N'sự ô nhiễm môi trường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (15, N'AUTO10_EX15_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'해결하다', 0, 1),
  (@NewQId, 'B', N'환경 보호', 0, 2),
  (@NewQId, 'C', N'환경 오염', 0, 3),
  (@NewQId, 'D', N'환경', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (140, N'AUTO10_EX140_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제 성장" trong bài học có nghĩa là gì?', N'경제 성장', N'"경제 성장" có nghĩa là "sự tăng trưởng kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự tăng trưởng kinh tế', 1, 1),
  (@NewQId, 'B', N'Thu nhập', 0, 2),
  (@NewQId, 'C', N'Thống kê, số liệu', 0, 3),
  (@NewQId, 'D', N'chỉ số kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (140, N'AUTO10_EX140_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự tăng trưởng kinh tế":', N'sự tăng trưởng kinh tế', N'"sự tăng trưởng kinh tế" trong tiếng Hàn viết là "경제 성장".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제 성장', 1, 1),
  (@NewQId, 'B', N'통계', 0, 2),
  (@NewQId, 'C', N'경제 지표', 0, 3),
  (@NewQId, 'D', N'소득', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (141, N'AUTO10_EX141_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự ô nhiễm môi trường', 0, 1),
  (@NewQId, 'B', N'bảo vệ môi trường', 0, 2),
  (@NewQId, 'C', N'môi trường tự nhiên', 0, 3),
  (@NewQId, 'D', N'Môi trường', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (141, N'AUTO10_EX141_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경 오염', 0, 1),
  (@NewQId, 'B', N'환경', 1, 2),
  (@NewQId, 'C', N'자연환경', 0, 3),
  (@NewQId, 'D', N'환경 보호', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (142, N'AUTO10_EX142_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강" trong bài học có nghĩa là gì?', N'건강', N'"건강" (건ː강) có nghĩa là "sự khỏe mạnh, sức khỏe".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự khỏe mạnh, sức khỏe', 1, 1),
  (@NewQId, 'B', N'khỏe mạnh, khỏe khoắn', 0, 2),
  (@NewQId, 'C', N'cơ thể khoẻ mạnh', 0, 3),
  (@NewQId, 'D', N'một cách khoẻ khoắn, một cách khoẻ mạnh', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (142, N'AUTO10_EX142_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự khỏe mạnh, sức khỏe":', N'sự khỏe mạnh, sức khỏe', N'"sự khỏe mạnh, sức khỏe" trong tiếng Hàn viết là "건강".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강하다', 0, 1),
  (@NewQId, 'B', N'건강히', 0, 2),
  (@NewQId, 'C', N'건강', 1, 3),
  (@NewQId, 'D', N'건강체', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (143, N'AUTO10_EX143_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학적" trong bài học có nghĩa là gì?', N'철학적', N'"철학적" (철학쩍) có nghĩa là "tính triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết gia', 0, 1),
  (@NewQId, 'B', N'tính triết học', 1, 2),
  (@NewQId, 'C', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 3),
  (@NewQId, 'D', N'nhà triết học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (143, N'AUTO10_EX143_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tính triết học":', N'tính triết học', N'"tính triết học" trong tiếng Hàn viết là "철학적".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학가', 0, 1),
  (@NewQId, 'B', N'연구 수업', 0, 2),
  (@NewQId, 'C', N'철학자', 0, 3),
  (@NewQId, 'D', N'철학적', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (144, N'AUTO10_EX144_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "윤리" trong bài học có nghĩa là gì?', N'윤리', N'"윤리" (yul-li) có nghĩa là "Đạo đức, luân lý".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'khoa học tự nhiên', 0, 1),
  (@NewQId, 'B', N'khoa học,  tính khoa học', 0, 2),
  (@NewQId, 'C', N'Đạo đức, luân lý', 1, 3),
  (@NewQId, 'D', N'Trí tuệ nhân tạo (AI)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (144, N'AUTO10_EX144_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Đạo đức, luân lý":', N'Đạo đức, luân lý', N'"Đạo đức, luân lý" trong tiếng Hàn viết là "윤리".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'윤리', 1, 1),
  (@NewQId, 'B', N'인공지능', 0, 2),
  (@NewQId, 'C', N'자연 과학', 0, 3),
  (@NewQId, 'D', N'과학적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (145, N'AUTO10_EX145_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 보장 제도" trong bài học có nghĩa là gì?', N'사회 보장 제도', N'"사회 보장 제도" có nghĩa là "chế độ cứu trợ xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'quốc gia xã hội chủ nghĩa', 0, 1),
  (@NewQId, 'B', N'chủ nghĩa xã hội', 0, 2),
  (@NewQId, 'C', N'chế độ xã hội', 0, 3),
  (@NewQId, 'D', N'chế độ cứu trợ xã hội', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (145, N'AUTO10_EX145_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "chế độ cứu trợ xã hội":', N'chế độ cứu trợ xã hội', N'"chế độ cứu trợ xã hội" trong tiếng Hàn viết là "사회 보장 제도".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 제도', 0, 1),
  (@NewQId, 'B', N'사회주의', 0, 2),
  (@NewQId, 'C', N'사회 보장 제도', 1, 3),
  (@NewQId, 'D', N'사회주의 국가', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (146, N'AUTO10_EX146_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 보장 제도" trong bài học có nghĩa là gì?', N'사회 보장 제도', N'"사회 보장 제도" có nghĩa là "chế độ cứu trợ xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'chế độ cứu trợ xã hội', 1, 1),
  (@NewQId, 'B', N'chế độ xã hội', 0, 2),
  (@NewQId, 'C', N'quốc gia xã hội chủ nghĩa', 0, 3),
  (@NewQId, 'D', N'chủ nghĩa xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (146, N'AUTO10_EX146_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "chế độ cứu trợ xã hội":', N'chế độ cứu trợ xã hội', N'"chế độ cứu trợ xã hội" trong tiếng Hàn viết là "사회 보장 제도".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 보장 제도', 1, 1),
  (@NewQId, 'B', N'사회주의 국가', 0, 2),
  (@NewQId, 'C', N'사회주의', 0, 3),
  (@NewQId, 'D', N'사회 제도', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (147, N'AUTO10_EX147_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학자" trong bài học có nghĩa là gì?', N'철학자', N'"철학자" (철학짜) có nghĩa là "triết gia".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 1),
  (@NewQId, 'B', N'sinh viên cao học, nghiên cứu sinh', 0, 2),
  (@NewQId, 'C', N'triết gia', 1, 3),
  (@NewQId, 'D', N'triết học phương Đông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (147, N'AUTO10_EX147_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết gia":', N'triết gia', N'"triết gia" trong tiếng Hàn viết là "철학자".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구 수업', 0, 1),
  (@NewQId, 'B', N'연구생', 0, 2),
  (@NewQId, 'C', N'동양 철학', 0, 3),
  (@NewQId, 'D', N'철학자', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (148, N'AUTO10_EX148_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "퍼센트" trong bài học có nghĩa là gì?', N'퍼센트', N'"퍼센트" có nghĩa là "의존명사 (percent; 백 퍼센트)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의존명사 (percent; 백 퍼센트)', 1, 1),
  (@NewQId, 'B', N'di sản văn hóa vật thể', 0, 2),
  (@NewQId, 'C', N'nhà nghiên cứu', 0, 3),
  (@NewQId, 'D', N'quỹ văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (148, N'AUTO10_EX148_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "의존명사 (percent; 백 퍼센트)":', N'의존명사 (percent; 백 퍼센트)', N'"의존명사 (percent; 백 퍼센트)" trong tiếng Hàn viết là "퍼센트".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'유형 문화재', 0, 1),
  (@NewQId, 'B', N'문화 재단', 0, 2),
  (@NewQId, 'C', N'퍼센트', 1, 3),
  (@NewQId, 'D', N'연구자', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (149, N'AUTO10_EX149_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự ô nhiễm môi trường', 0, 1),
  (@NewQId, 'B', N'môi trường tự nhiên', 0, 2),
  (@NewQId, 'C', N'bảo vệ môi trường', 0, 3),
  (@NewQId, 'D', N'Môi trường', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (149, N'AUTO10_EX149_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'자연환경', 0, 1),
  (@NewQId, 'B', N'환경', 1, 2),
  (@NewQId, 'C', N'환경 오염', 0, 3),
  (@NewQId, 'D', N'환경 보호', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (150, N'AUTO10_EX150_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제 성장" trong bài học có nghĩa là gì?', N'경제 성장', N'"경제 성장" có nghĩa là "sự tăng trưởng kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Thống kê, số liệu', 0, 1),
  (@NewQId, 'B', N'chỉ số kinh tế', 0, 2),
  (@NewQId, 'C', N'sự tăng trưởng kinh tế', 1, 3),
  (@NewQId, 'D', N'Thu nhập', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (150, N'AUTO10_EX150_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự tăng trưởng kinh tế":', N'sự tăng trưởng kinh tế', N'"sự tăng trưởng kinh tế" trong tiếng Hàn viết là "경제 성장".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제 성장', 1, 1),
  (@NewQId, 'B', N'소득', 0, 2),
  (@NewQId, 'C', N'통계', 0, 3),
  (@NewQId, 'D', N'경제 지표', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (151, N'AUTO10_EX151_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'bảo vệ môi trường', 0, 1),
  (@NewQId, 'B', N'Môi trường', 1, 2),
  (@NewQId, 'C', N'môi trường tự nhiên', 0, 3),
  (@NewQId, 'D', N'sự ô nhiễm môi trường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (151, N'AUTO10_EX151_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'자연환경', 0, 1),
  (@NewQId, 'B', N'환경 오염', 0, 2),
  (@NewQId, 'C', N'환경 보호', 0, 3),
  (@NewQId, 'D', N'환경', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (152, N'AUTO10_EX152_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강 보험" trong bài học có nghĩa là gì?', N'건강 보험', N'"건강 보험" có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'bảo hiểm y tế', 1, 1),
  (@NewQId, 'B', N'sự quản lý sức khoẻ', 0, 2),
  (@NewQId, 'C', N'sự khỏe mạnh, sức khỏe', 0, 3),
  (@NewQId, 'D', N'trung tâm y tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (152, N'AUTO10_EX152_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "건강 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강 보험', 1, 1),
  (@NewQId, 'B', N'건강', 0, 2),
  (@NewQId, 'C', N'의료원', 0, 3),
  (@NewQId, 'D', N'건강 관리', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (153, N'AUTO10_EX153_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학" trong bài học có nghĩa là gì?', N'철학', N'"철학" (철학) có nghĩa là "triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính triết học', 0, 1),
  (@NewQId, 'B', N'triết gia', 0, 2),
  (@NewQId, 'C', N'nhà triết học', 0, 3),
  (@NewQId, 'D', N'triết học', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (153, N'AUTO10_EX153_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết học":', N'triết học', N'"triết học" trong tiếng Hàn viết là "철학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학적', 0, 1),
  (@NewQId, 'B', N'철학', 1, 2),
  (@NewQId, 'C', N'철학가', 0, 3),
  (@NewQId, 'D', N'철학자', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (154, N'AUTO10_EX154_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인공지능" trong bài học có nghĩa là gì?', N'인공지능', N'"인공지능" (in-gong-ji-neung) có nghĩa là "Trí tuệ nhân tạo (AI)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Trí tuệ nhân tạo (AI)', 1, 1),
  (@NewQId, 'B', N'khoa học hóa', 0, 2),
  (@NewQId, 'C', N'Đạo đức, luân lý', 0, 3),
  (@NewQId, 'D', N'Kỹ thuật số', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (154, N'AUTO10_EX154_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trí tuệ nhân tạo (AI)":', N'Trí tuệ nhân tạo (AI)', N'"Trí tuệ nhân tạo (AI)" trong tiếng Hàn viết là "인공지능".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'과학화하다', 0, 1),
  (@NewQId, 'B', N'디지털', 0, 2),
  (@NewQId, 'C', N'인공지능', 1, 3),
  (@NewQId, 'D', N'윤리', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (155, N'AUTO10_EX155_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "선진 사회" trong bài học có nghĩa là gì?', N'선진 사회', N'"선진 사회" có nghĩa là "xã hội tiên tiến".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Phúc lợi', 0, 1),
  (@NewQId, 'B', N'xã hội tiên tiến', 1, 2),
  (@NewQId, 'C', N'phúc lợi xã hội', 0, 3),
  (@NewQId, 'D', N'văn bản hóa, quy định thành văn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (155, N'AUTO10_EX155_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "xã hội tiên tiến":', N'xã hội tiên tiến', N'"xã hội tiên tiến" trong tiếng Hàn viết là "선진 사회".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'명문화하다', 0, 1),
  (@NewQId, 'B', N'사회 복지', 0, 2),
  (@NewQId, 'C', N'복지', 0, 3),
  (@NewQId, 'D', N'선진 사회', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (156, N'AUTO10_EX156_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화 인류학" trong bài học có nghĩa là gì?', N'문화 인류학', N'"문화 인류학" có nghĩa là "văn hóa nhân loại học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'bảo hiểm xã hội', 0, 1),
  (@NewQId, 'B', N'di sản văn hóa, tài sản văn hóa', 0, 2),
  (@NewQId, 'C', N'văn hóa nhân loại học', 1, 3),
  (@NewQId, 'D', N'pháp luật, quy định của pháp luật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (156, N'AUTO10_EX156_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "văn hóa nhân loại học":', N'văn hóa nhân loại học', N'"văn hóa nhân loại học" trong tiếng Hàn viết là "문화 인류학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화 인류학', 1, 1),
  (@NewQId, 'B', N'법률', 0, 2),
  (@NewQId, 'C', N'사회 보험', 0, 3),
  (@NewQId, 'D', N'문화재', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (157, N'AUTO10_EX157_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학자" trong bài học có nghĩa là gì?', N'철학자', N'"철학자" (철학짜) có nghĩa là "triết gia".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học phương Đông', 0, 1),
  (@NewQId, 'B', N'sinh viên cao học, nghiên cứu sinh', 0, 2),
  (@NewQId, 'C', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 3),
  (@NewQId, 'D', N'triết gia', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (157, N'AUTO10_EX157_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết gia":', N'triết gia', N'"triết gia" trong tiếng Hàn viết là "철학자".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구 수업', 0, 1),
  (@NewQId, 'B', N'연구생', 0, 2),
  (@NewQId, 'C', N'철학자', 1, 3),
  (@NewQId, 'D', N'동양 철학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (158, N'AUTO10_EX158_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "이러하다" trong bài học có nghĩa là gì?', N'이러하다', N'"이러하다" có nghĩa là "Tính từ".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính từ', 1, 1),
  (@NewQId, 'B', N'đời sống văn hóa', 0, 2),
  (@NewQId, 'C', N'triết lí nhân sinh', 0, 3),
  (@NewQId, 'D', N'truyền thống', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (158, N'AUTO10_EX158_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính từ":', N'Tính từ', N'"Tính từ" trong tiếng Hàn viết là "이러하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'이러하다', 1, 1),
  (@NewQId, 'B', N'인생철학', 0, 2),
  (@NewQId, 'C', N'전통', 0, 3),
  (@NewQId, 'D', N'문화생활', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (159, N'AUTO10_EX159_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự ô nhiễm môi trường', 0, 1),
  (@NewQId, 'B', N'môi trường tự nhiên', 0, 2),
  (@NewQId, 'C', N'Môi trường', 1, 3),
  (@NewQId, 'D', N'bảo vệ môi trường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (159, N'AUTO10_EX159_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경 오염', 0, 1),
  (@NewQId, 'B', N'자연환경', 0, 2),
  (@NewQId, 'C', N'환경 보호', 0, 3),
  (@NewQId, 'D', N'환경', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (160, N'AUTO10_EX160_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제 성장" trong bài học có nghĩa là gì?', N'경제 성장', N'"경제 성장" có nghĩa là "sự tăng trưởng kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự tăng trưởng kinh tế', 1, 1),
  (@NewQId, 'B', N'Thống kê, số liệu', 0, 2),
  (@NewQId, 'C', N'Thu nhập', 0, 3),
  (@NewQId, 'D', N'chỉ số kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (160, N'AUTO10_EX160_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự tăng trưởng kinh tế":', N'sự tăng trưởng kinh tế', N'"sự tăng trưởng kinh tế" trong tiếng Hàn viết là "경제 성장".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'통계', 0, 1),
  (@NewQId, 'B', N'경제 지표', 0, 2),
  (@NewQId, 'C', N'경제 성장', 1, 3),
  (@NewQId, 'D', N'소득', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (161, N'AUTO10_EX161_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'môi trường tự nhiên', 0, 1),
  (@NewQId, 'B', N'bảo vệ môi trường', 0, 2),
  (@NewQId, 'C', N'sự ô nhiễm môi trường', 0, 3),
  (@NewQId, 'D', N'Môi trường', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (161, N'AUTO10_EX161_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경 보호', 0, 1),
  (@NewQId, 'B', N'환경', 1, 2),
  (@NewQId, 'C', N'자연환경', 0, 3),
  (@NewQId, 'D', N'환경 오염', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (162, N'AUTO10_EX162_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강 보험" trong bài học có nghĩa là gì?', N'건강 보험', N'"건강 보험" có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'một cách khoẻ khoắn, một cách khoẻ mạnh', 0, 1),
  (@NewQId, 'B', N'trung tâm y tế', 0, 2),
  (@NewQId, 'C', N'bảo hiểm y tế', 1, 3),
  (@NewQId, 'D', N'chẩn đoán sức khoẻ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (162, N'AUTO10_EX162_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "건강 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강 보험', 1, 1),
  (@NewQId, 'B', N'의료 보험', 0, 2),
  (@NewQId, 'C', N'건강히', 0, 3),
  (@NewQId, 'D', N'의료원', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (163, N'AUTO10_EX163_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학" trong bài học có nghĩa là gì?', N'철학', N'"철학" (철학) có nghĩa là "triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phòng nghiên cứu', 0, 1),
  (@NewQId, 'B', N'triết học', 1, 2),
  (@NewQId, 'C', N'tính triết học', 0, 3),
  (@NewQId, 'D', N'nhà nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (163, N'AUTO10_EX163_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết học":', N'triết học', N'"triết học" trong tiếng Hàn viết là "철학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학적', 0, 1),
  (@NewQId, 'B', N'연구진', 0, 2),
  (@NewQId, 'C', N'연구실', 0, 3),
  (@NewQId, 'D', N'철학', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (164, N'AUTO10_EX164_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인공지능" trong bài học có nghĩa là gì?', N'인공지능', N'"인공지능" (in-gong-ji-neung) có nghĩa là "Trí tuệ nhân tạo (AI)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Trí tuệ nhân tạo (AI)', 1, 1),
  (@NewQId, 'B', N'Dữ liệu lớn (Big Data)', 0, 2),
  (@NewQId, 'C', N'kỹ thuật', 0, 3),
  (@NewQId, 'D', N'Đạo đức, luân lý', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (164, N'AUTO10_EX164_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trí tuệ nhân tạo (AI)":', N'Trí tuệ nhân tạo (AI)', N'"Trí tuệ nhân tạo (AI)" trong tiếng Hàn viết là "인공지능".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인공지능', 1, 1),
  (@NewQId, 'B', N'기술', 0, 2),
  (@NewQId, 'C', N'윤리', 0, 3),
  (@NewQId, 'D', N'빅데이터', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (165, N'AUTO10_EX165_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문명사회" trong bài học có nghĩa là gì?', N'문명사회', N'"문명사회" (문명사회/문명사훼) có nghĩa là "xã hội văn minh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính pháp lý', 0, 1),
  (@NewQId, 'B', N'chủ nghĩa xã hội', 0, 2),
  (@NewQId, 'C', N'vấn đề xã hội', 0, 3),
  (@NewQId, 'D', N'xã hội văn minh', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (165, N'AUTO10_EX165_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "xã hội văn minh":', N'xã hội văn minh', N'"xã hội văn minh" trong tiếng Hàn viết là "문명사회".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'법률적', 0, 1),
  (@NewQId, 'B', N'문명사회', 1, 2),
  (@NewQId, 'C', N'사회 문제', 0, 3),
  (@NewQId, 'D', N'사회주의', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (166, N'AUTO10_EX166_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "원시 사회" trong bài học có nghĩa là gì?', N'원시 사회', N'"원시 사회" có nghĩa là "xã hội nguyên thủy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội nguyên thủy', 1, 1),
  (@NewQId, 'B', N'xã hội tiên tiến', 0, 2),
  (@NewQId, 'C', N'văn hóa nhân loại học', 0, 3),
  (@NewQId, 'D', N'Phúc lợi', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (166, N'AUTO10_EX166_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "xã hội nguyên thủy":', N'xã hội nguyên thủy', N'"xã hội nguyên thủy" trong tiếng Hàn viết là "원시 사회".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'선진 사회', 0, 1),
  (@NewQId, 'B', N'복지', 0, 2),
  (@NewQId, 'C', N'원시 사회', 1, 3),
  (@NewQId, 'D', N'문화 인류학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (167, N'AUTO10_EX167_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구 수업" trong bài học có nghĩa là gì?', N'연구 수업', N'"연구 수업" có nghĩa là "lớp học về phương pháp nghiên cứu giảng dạy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học phương Đông', 0, 1),
  (@NewQId, 'B', N'lớp học về phương pháp nghiên cứu giảng dạy', 1, 2),
  (@NewQId, 'C', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 0, 3),
  (@NewQId, 'D', N'sinh viên cao học, nghiên cứu sinh', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (167, N'AUTO10_EX167_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "lớp học về phương pháp nghiên cứu giảng dạy":', N'lớp học về phương pháp nghiên cứu giảng dạy', N'"lớp học về phương pháp nghiên cứu giảng dạy" trong tiếng Hàn viết là "연구 수업".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구생', 0, 1),
  (@NewQId, 'B', N'예술제', 0, 2),
  (@NewQId, 'C', N'동양 철학', 0, 3),
  (@NewQId, 'D', N'연구 수업', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (168, N'AUTO10_EX168_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "대하다" trong bài học có nghĩa là gì?', N'대하다', N'"대하다" có nghĩa là "Động từ (Hán Hàn: 對- · 얼굴을)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (Hán Hàn: 人間 · 인간 사회)', 0, 1),
  (@NewQId, 'B', N'văn hóa sử, ngành lịch sử văn hóa', 0, 2),
  (@NewQId, 'C', N'Động từ (Hán Hàn: 對- · 얼굴을)', 1, 3),
  (@NewQId, 'D', N'의존명사 (갈 데(장소))', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (168, N'AUTO10_EX168_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (Hán Hàn: 對- · 얼굴을)":', N'Động từ (Hán Hàn: 對- · 얼굴을)', N'"Động từ (Hán Hàn: 對- · 얼굴을)" trong tiếng Hàn viết là "대하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'대하다', 1, 1),
  (@NewQId, 'B', N'데', 0, 2),
  (@NewQId, 'C', N'인간', 0, 3),
  (@NewQId, 'D', N'문화사', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (169, N'AUTO10_EX169_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'bảo vệ môi trường', 0, 1),
  (@NewQId, 'B', N'môi trường tự nhiên', 0, 2),
  (@NewQId, 'C', N'sự ô nhiễm môi trường', 0, 3),
  (@NewQId, 'D', N'Môi trường', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (169, N'AUTO10_EX169_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경 오염', 0, 1),
  (@NewQId, 'B', N'자연환경', 0, 2),
  (@NewQId, 'C', N'환경', 1, 3),
  (@NewQId, 'D', N'환경 보호', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (170, N'AUTO10_EX170_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제 성장" trong bài học có nghĩa là gì?', N'경제 성장', N'"경제 성장" có nghĩa là "sự tăng trưởng kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự tăng trưởng kinh tế', 1, 1),
  (@NewQId, 'B', N'chỉ số kinh tế', 0, 2),
  (@NewQId, 'C', N'Thống kê, số liệu', 0, 3),
  (@NewQId, 'D', N'tính kinh tế, mặt kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (170, N'AUTO10_EX170_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự tăng trưởng kinh tế":', N'sự tăng trưởng kinh tế', N'"sự tăng trưởng kinh tế" trong tiếng Hàn viết là "경제 성장".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제 성장', 1, 1),
  (@NewQId, 'B', N'통계', 0, 2),
  (@NewQId, 'C', N'경제적', 0, 3),
  (@NewQId, 'D', N'경제 지표', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (171, N'AUTO10_EX171_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'bảo vệ môi trường', 0, 1),
  (@NewQId, 'B', N'sự ô nhiễm môi trường', 0, 2),
  (@NewQId, 'C', N'Môi trường', 1, 3),
  (@NewQId, 'D', N'môi trường tự nhiên', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (171, N'AUTO10_EX171_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경 보호', 0, 1),
  (@NewQId, 'B', N'환경 오염', 0, 2),
  (@NewQId, 'C', N'자연환경', 0, 3),
  (@NewQId, 'D', N'환경', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (172, N'AUTO10_EX172_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강 보험" trong bài học có nghĩa là gì?', N'건강 보험', N'"건강 보험" có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'bảo hiểm y tế', 1, 1),
  (@NewQId, 'B', N'y tế, sự trị bệnh', 0, 2),
  (@NewQId, 'C', N'cơ thể khoẻ mạnh', 0, 3),
  (@NewQId, 'D', N'sự quản lý sức khoẻ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (172, N'AUTO10_EX172_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "건강 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의료', 0, 1),
  (@NewQId, 'B', N'건강 관리', 0, 2),
  (@NewQId, 'C', N'건강 보험', 1, 3),
  (@NewQId, 'D', N'건강체', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (173, N'AUTO10_EX173_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구생" trong bài học có nghĩa là gì?', N'연구생', N'"연구생" (연ː구생) có nghĩa là "sinh viên cao học, nghiên cứu sinh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học', 0, 1),
  (@NewQId, 'B', N'đại học nghệ thuật', 0, 2),
  (@NewQId, 'C', N'sự dùng cho nghiên cứu', 0, 3),
  (@NewQId, 'D', N'sinh viên cao học, nghiên cứu sinh', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (173, N'AUTO10_EX173_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sinh viên cao học, nghiên cứu sinh":', N'sinh viên cao học, nghiên cứu sinh', N'"sinh viên cao học, nghiên cứu sinh" trong tiếng Hàn viết là "연구생".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술 대학', 0, 1),
  (@NewQId, 'B', N'연구생', 1, 2),
  (@NewQId, 'C', N'철학', 0, 3),
  (@NewQId, 'D', N'연구용', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (174, N'AUTO10_EX174_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인공지능" trong bài học có nghĩa là gì?', N'인공지능', N'"인공지능" (in-gong-ji-neung) có nghĩa là "Trí tuệ nhân tạo (AI)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính khoa học', 0, 1),
  (@NewQId, 'B', N'Đạo đức, luân lý', 0, 2),
  (@NewQId, 'C', N'Trí tuệ nhân tạo (AI)', 1, 3),
  (@NewQId, 'D', N'kỹ thuật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (174, N'AUTO10_EX174_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trí tuệ nhân tạo (AI)":', N'Trí tuệ nhân tạo (AI)', N'"Trí tuệ nhân tạo (AI)" trong tiếng Hàn viết là "인공지능".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인공지능', 1, 1),
  (@NewQId, 'B', N'기술', 0, 2),
  (@NewQId, 'C', N'과학성', 0, 3),
  (@NewQId, 'D', N'윤리', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (175, N'AUTO10_EX175_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화 인류학" trong bài học có nghĩa là gì?', N'문화 인류학', N'"문화 인류학" có nghĩa là "văn hóa nhân loại học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'luật sư, luật gia', 0, 1),
  (@NewQId, 'B', N'văn hóa nhân loại học', 1, 2),
  (@NewQId, 'C', N'phúc lợi xã hội', 0, 3),
  (@NewQId, 'D', N'sự đảm bảo xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (175, N'AUTO10_EX175_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "văn hóa nhân loại học":', N'văn hóa nhân loại học', N'"văn hóa nhân loại học" trong tiếng Hàn viết là "문화 인류학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 복지', 0, 1),
  (@NewQId, 'B', N'사회 보장', 0, 2),
  (@NewQId, 'C', N'법률가', 0, 3),
  (@NewQId, 'D', N'문화 인류학', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (176, N'AUTO10_EX176_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화원" trong bài học có nghĩa là gì?', N'문화원', N'"문화원" (문화원) có nghĩa là "viện văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'viện văn hóa', 1, 1),
  (@NewQId, 'B', N'đa văn hoá', 0, 2),
  (@NewQId, 'C', N'di sản văn hóa, tài sản văn hóa', 0, 3),
  (@NewQId, 'D', N'xã hội nguyên thủy', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (176, N'AUTO10_EX176_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "viện văn hóa":', N'viện văn hóa', N'"viện văn hóa" trong tiếng Hàn viết là "문화원".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화원', 1, 1),
  (@NewQId, 'B', N'문화재', 0, 2),
  (@NewQId, 'C', N'원시 사회', 0, 3),
  (@NewQId, 'D', N'다문화', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (177, N'AUTO10_EX177_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구 수업" trong bài học có nghĩa là gì?', N'연구 수업', N'"연구 수업" có nghĩa là "lớp học về phương pháp nghiên cứu giảng dạy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học phương Đông', 0, 1),
  (@NewQId, 'B', N'phí nghiên cứu', 0, 2),
  (@NewQId, 'C', N'sự nghiên cứu', 0, 3),
  (@NewQId, 'D', N'lớp học về phương pháp nghiên cứu giảng dạy', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (177, N'AUTO10_EX177_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "lớp học về phương pháp nghiên cứu giảng dạy":', N'lớp học về phương pháp nghiên cứu giảng dạy', N'"lớp học về phương pháp nghiên cứu giảng dạy" trong tiếng Hàn viết là "연구 수업".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'동양 철학', 0, 1),
  (@NewQId, 'B', N'연구 수업', 1, 2),
  (@NewQId, 'C', N'연구', 0, 3),
  (@NewQId, 'D', N'연구비', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (178, N'AUTO10_EX178_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "따르다" trong bài học có nghĩa là gì?', N'따르다', N'"따르다" có nghĩa là "Động từ (뒤를 ~)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Động từ (뒤를 ~)', 1, 1),
  (@NewQId, 'B', N'văn hóa', 0, 2),
  (@NewQId, 'C', N'Động từ (Hán Hàn: 依-)', 0, 3),
  (@NewQId, 'D', N'di sản văn hóa vật thể', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (178, N'AUTO10_EX178_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (뒤를 ~)":', N'Động từ (뒤를 ~)', N'"Động từ (뒤를 ~)" trong tiếng Hàn viết là "따르다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화적', 0, 1),
  (@NewQId, 'B', N'유형 문화유산', 0, 2),
  (@NewQId, 'C', N'따르다', 1, 3),
  (@NewQId, 'D', N'의하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (179, N'AUTO10_EX179_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경" trong bài học có nghĩa là gì?', N'환경', N'"환경" (hwan-gyeong) có nghĩa là "Môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự ô nhiễm môi trường', 0, 1),
  (@NewQId, 'B', N'Môi trường', 1, 2),
  (@NewQId, 'C', N'sự thân thiện với môi trường, sự vì môi trường', 0, 3),
  (@NewQId, 'D', N'môi trường sống', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (179, N'AUTO10_EX179_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Môi trường":', N'Môi trường', N'"Môi trường" trong tiếng Hàn viết là "환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'생활 환경', 0, 1),
  (@NewQId, 'B', N'친환경', 0, 2),
  (@NewQId, 'C', N'환경 오염', 0, 3),
  (@NewQId, 'D', N'환경', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (180, N'AUTO10_EX180_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "물가" trong bài học có nghĩa là gì?', N'물가', N'"물가" (mul-kka) có nghĩa là "Giá cả, vật giá".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'chỉ số kinh tế', 0, 1),
  (@NewQId, 'B', N'Thống kê, số liệu', 0, 2),
  (@NewQId, 'C', N'Giá cả, vật giá', 1, 3),
  (@NewQId, 'D', N'sự tăng trưởng kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (180, N'AUTO10_EX180_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Giá cả, vật giá":', N'Giá cả, vật giá', N'"Giá cả, vật giá" trong tiếng Hàn viết là "물가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'물가', 1, 1),
  (@NewQId, 'B', N'경제 성장', 0, 2),
  (@NewQId, 'C', N'경제 지표', 0, 3),
  (@NewQId, 'D', N'통계', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (181, N'AUTO10_EX181_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경 보호" trong bài học có nghĩa là gì?', N'환경 보호', N'"환경 보호" có nghĩa là "bảo vệ môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Môi trường', 0, 1),
  (@NewQId, 'B', N'Trung hòa carbon', 0, 2),
  (@NewQId, 'C', N'môi trường tự nhiên', 0, 3),
  (@NewQId, 'D', N'bảo vệ môi trường', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (181, N'AUTO10_EX181_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo vệ môi trường":', N'bảo vệ môi trường', N'"bảo vệ môi trường" trong tiếng Hàn viết là "환경 보호".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'자연환경', 0, 1),
  (@NewQId, 'B', N'탄소 중립', 0, 2),
  (@NewQId, 'C', N'환경 보호', 1, 3),
  (@NewQId, 'D', N'환경', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (182, N'AUTO10_EX182_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "의료 보험" trong bài học có nghĩa là gì?', N'의료 보험', N'"의료 보험" (의료보험) có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'bảo hiểm y tế', 1, 1),
  (@NewQId, 'B', N'chẩn đoán sức khoẻ', 0, 2),
  (@NewQId, 'C', N'sự khỏe mạnh, sức khỏe', 0, 3),
  (@NewQId, 'D', N'vẻ đẹp khoẻ khoắn, cái đẹp khoẻ khoắn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (182, N'AUTO10_EX182_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "의료 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의료 보험', 1, 1),
  (@NewQId, 'B', N'건강 보험', 0, 2),
  (@NewQId, 'C', N'건강', 0, 3),
  (@NewQId, 'D', N'건강 진단', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (183, N'AUTO10_EX183_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "동양 철학" trong bài học có nghĩa là gì?', N'동양 철학', N'"동양 철학" có nghĩa là "triết học phương Đông".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phòng nghiên cứu', 0, 1),
  (@NewQId, 'B', N'nghệ thuật ngôn từ', 0, 2),
  (@NewQId, 'C', N'triết học phương Đông', 1, 3),
  (@NewQId, 'D', N'triết học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (183, N'AUTO10_EX183_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết học phương Đông":', N'triết học phương Đông', N'"triết học phương Đông" trong tiếng Hàn viết là "동양 철학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구실', 0, 1),
  (@NewQId, 'B', N'언어 예술', 0, 2),
  (@NewQId, 'C', N'철학', 0, 3),
  (@NewQId, 'D', N'동양 철학', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (184, N'AUTO10_EX184_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인공지능" trong bài học có nghĩa là gì?', N'인공지능', N'"인공지능" (in-gong-ji-neung) có nghĩa là "Trí tuệ nhân tạo (AI)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Trí tuệ nhân tạo (AI)', 1, 1),
  (@NewQId, 'B', N'Đạo đức, luân lý', 0, 2),
  (@NewQId, 'C', N'tính khoa học', 0, 3),
  (@NewQId, 'D', N'tính phi khoa học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (184, N'AUTO10_EX184_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trí tuệ nhân tạo (AI)":', N'Trí tuệ nhân tạo (AI)', N'"Trí tuệ nhân tạo (AI)" trong tiếng Hàn viết là "인공지능".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'윤리', 0, 1),
  (@NewQId, 'B', N'비과학적', 0, 2),
  (@NewQId, 'C', N'인공지능', 1, 3),
  (@NewQId, 'D', N'과학성', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (185, N'AUTO10_EX185_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "법률적" trong bài học có nghĩa là gì?', N'법률적', N'"법률적" (범뉼쩍) có nghĩa là "tính pháp lý".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'chủ nghĩa xã hội', 0, 1),
  (@NewQId, 'B', N'văn hóa tinh thần', 0, 2),
  (@NewQId, 'C', N'vấn đề xã hội', 0, 3),
  (@NewQId, 'D', N'tính pháp lý', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (185, N'AUTO10_EX185_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tính pháp lý":', N'tính pháp lý', N'"tính pháp lý" trong tiếng Hàn viết là "법률적".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'정신문화', 0, 1),
  (@NewQId, 'B', N'법률적', 1, 2),
  (@NewQId, 'C', N'사회주의', 0, 3),
  (@NewQId, 'D', N'사회 문제', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (186, N'AUTO10_EX186_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회봉사" trong bài học có nghĩa là gì?', N'사회봉사', N'"사회봉사" (사회봉사/사훼봉사) có nghĩa là "hoạt động từ thiện xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội phúc lợi', 0, 1),
  (@NewQId, 'B', N'trang xã hội', 0, 2),
  (@NewQId, 'C', N'hoạt động từ thiện xã hội', 1, 3),
  (@NewQId, 'D', N'viện văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (186, N'AUTO10_EX186_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "hoạt động từ thiện xã hội":', N'hoạt động từ thiện xã hội', N'"hoạt động từ thiện xã hội" trong tiếng Hàn viết là "사회봉사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회봉사', 1, 1),
  (@NewQId, 'B', N'문화원', 0, 2),
  (@NewQId, 'C', N'복지 사회', 0, 3),
  (@NewQId, 'D', N'사회면', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (187, N'AUTO10_EX187_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구 수업" trong bài học có nghĩa là gì?', N'연구 수업', N'"연구 수업" có nghĩa là "lớp học về phương pháp nghiên cứu giảng dạy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự nghiên cứu', 0, 1),
  (@NewQId, 'B', N'lớp học về phương pháp nghiên cứu giảng dạy', 1, 2),
  (@NewQId, 'C', N'nhà nghiên cứu', 0, 3),
  (@NewQId, 'D', N'phí nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (187, N'AUTO10_EX187_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "lớp học về phương pháp nghiên cứu giảng dạy":', N'lớp học về phương pháp nghiên cứu giảng dạy', N'"lớp học về phương pháp nghiên cứu giảng dạy" trong tiếng Hàn viết là "연구 수업".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구원', 0, 1),
  (@NewQId, 'B', N'연구자', 0, 2),
  (@NewQId, 'C', N'연구비', 0, 3),
  (@NewQId, 'D', N'연구 수업', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (188, N'AUTO10_EX188_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화어" trong bài học có nghĩa là gì?', N'문화어', N'"문화어" (문화어) có nghĩa là "tiếng chuẩn của Bắc Hàn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tiếng chuẩn của Bắc Hàn', 1, 1),
  (@NewQId, 'B', N'rượu truyền thống', 0, 2),
  (@NewQId, 'C', N'địa điểm đào tạo', 0, 3),
  (@NewQId, 'D', N'trường sư phạm tiểu học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (188, N'AUTO10_EX188_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tiếng chuẩn của Bắc Hàn":', N'tiếng chuẩn của Bắc Hàn', N'"tiếng chuẩn của Bắc Hàn" trong tiếng Hàn viết là "문화어".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화어', 1, 1),
  (@NewQId, 'B', N'교육장', 0, 2),
  (@NewQId, 'C', N'교육 대학', 0, 3),
  (@NewQId, 'D', N'전통주', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (189, N'AUTO10_EX189_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "자연환경" trong bài học có nghĩa là gì?', N'자연환경', N'"자연환경" (자연환경) có nghĩa là "môi trường tự nhiên".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Môi trường', 0, 1),
  (@NewQId, 'B', N'sự ô nhiễm môi trường', 0, 2),
  (@NewQId, 'C', N'môi trường sống', 0, 3),
  (@NewQId, 'D', N'môi trường tự nhiên', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (189, N'AUTO10_EX189_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "môi trường tự nhiên":', N'môi trường tự nhiên', N'"môi trường tự nhiên" trong tiếng Hàn viết là "자연환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경', 0, 1),
  (@NewQId, 'B', N'자연환경', 1, 2),
  (@NewQId, 'C', N'생활 환경', 0, 3),
  (@NewQId, 'D', N'환경 오염', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (190, N'AUTO10_EX190_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "물가" trong bài học có nghĩa là gì?', N'물가', N'"물가" (mul-kka) có nghĩa là "Giá cả, vật giá".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giá cả, vật giá', 1, 1),
  (@NewQId, 'B', N'Thu nhập', 0, 2),
  (@NewQId, 'C', N'quan điểm kinh tế', 0, 3),
  (@NewQId, 'D', N'kinh tế quốc tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (190, N'AUTO10_EX190_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Giá cả, vật giá":', N'Giá cả, vật giá', N'"Giá cả, vật giá" trong tiếng Hàn viết là "물가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'소득', 0, 1),
  (@NewQId, 'B', N'국제 경제', 0, 2),
  (@NewQId, 'C', N'물가', 1, 3),
  (@NewQId, 'D', N'경제관', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (191, N'AUTO10_EX191_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경 보호" trong bài học có nghĩa là gì?', N'환경 보호', N'"환경 보호" có nghĩa là "bảo vệ môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Trung hòa carbon', 0, 1),
  (@NewQId, 'B', N'bảo vệ môi trường', 1, 2),
  (@NewQId, 'C', N'Môi trường', 0, 3),
  (@NewQId, 'D', N'môi trường tự nhiên', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (191, N'AUTO10_EX191_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo vệ môi trường":', N'bảo vệ môi trường', N'"bảo vệ môi trường" trong tiếng Hàn viết là "환경 보호".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'자연환경', 0, 1),
  (@NewQId, 'B', N'환경', 0, 2),
  (@NewQId, 'C', N'탄소 중립', 0, 3),
  (@NewQId, 'D', N'환경 보호', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (192, N'AUTO10_EX192_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "의료 보험" trong bài học có nghĩa là gì?', N'의료 보험', N'"의료 보험" (의료보험) có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'cơ thể khoẻ mạnh', 0, 1),
  (@NewQId, 'B', N'khỏe mạnh, khỏe khoắn', 0, 2),
  (@NewQId, 'C', N'bảo hiểm y tế', 1, 3),
  (@NewQId, 'D', N'sự quản lý sức khoẻ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (192, N'AUTO10_EX192_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "의료 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의료 보험', 1, 1),
  (@NewQId, 'B', N'건강 관리', 0, 2),
  (@NewQId, 'C', N'건강체', 0, 3),
  (@NewQId, 'D', N'건강하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (193, N'AUTO10_EX193_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'người lưu giữ di sản văn hóa', 0, 1),
  (@NewQId, 'B', N'được xã hội hóa', 0, 2),
  (@NewQId, 'C', N'đời sống văn hóa', 0, 3),
  (@NewQId, 'D', N'giáo dục gia đình', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (193, N'AUTO10_EX193_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화생활', 0, 1),
  (@NewQId, 'B', N'사회화되다', 0, 2),
  (@NewQId, 'C', N'가정 교육', 1, 3),
  (@NewQId, 'D', N'인간문화재', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (16, N'AUTO10_EX16_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경험" trong bài học có nghĩa là gì?', N'경험', N'"경험" (gyeong-heom) có nghĩa là "Kinh nghiệm, trải nghiệm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Kinh nghiệm, trải nghiệm', 1, 1),
  (@NewQId, 'B', N'hoạt động kinh tế', 0, 2),
  (@NewQId, 'C', N'tỷ lệ tăng trưởng kinh tế', 0, 3),
  (@NewQId, 'D', N'Mang tính phản biện', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (16, N'AUTO10_EX16_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Kinh nghiệm, trải nghiệm":', N'Kinh nghiệm, trải nghiệm', N'"Kinh nghiệm, trải nghiệm" trong tiếng Hàn viết là "경험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제 활동', 0, 1),
  (@NewQId, 'B', N'비판적', 0, 2),
  (@NewQId, 'C', N'경험', 1, 3),
  (@NewQId, 'D', N'경제 성장률', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (194, N'AUTO10_EX194_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục gia đình', 1, 1),
  (@NewQId, 'B', N'môi trường gia đình, hoàn cảnh gia đình', 0, 2),
  (@NewQId, 'C', N'Luận văn, bài báo khoa học', 0, 3),
  (@NewQId, 'D', N'giáo dục thường xuyên', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (194, N'AUTO10_EX194_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가정 교육', 1, 1),
  (@NewQId, 'B', N'논문', 0, 2),
  (@NewQId, 'C', N'평생 교육', 0, 3),
  (@NewQId, 'D', N'가정 환경', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (195, N'AUTO10_EX195_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육가" trong bài học có nghĩa là gì?', N'교육가', N'"교육가" (교ː육까) có nghĩa là "nhà giáo dục".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự tái giáo dục, sự giáo dục lại, sự tái đào tạo', 0, 1),
  (@NewQId, 'B', N'hệ thống giáo dục, khối giáo dục', 0, 2),
  (@NewQId, 'C', N'nhà giáo dục', 1, 3),
  (@NewQId, 'D', N'nhà giáo', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (195, N'AUTO10_EX195_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà giáo dục":', N'nhà giáo dục', N'"nhà giáo dục" trong tiếng Hàn viết là "교육가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'재교육', 0, 1),
  (@NewQId, 'B', N'교육계', 0, 2),
  (@NewQId, 'C', N'교육자', 0, 3),
  (@NewQId, 'D', N'교육가', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (196, N'AUTO10_EX196_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "전통문화" trong bài học có nghĩa là gì?', N'전통문화', N'"전통문화" (전통문화) có nghĩa là "văn hóa truyền thống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa truyền thống', 1, 1),
  (@NewQId, 'B', N'văn hóa mới', 0, 2),
  (@NewQId, 'C', N'vấn đề xã hội', 0, 3),
  (@NewQId, 'D', N'luật sư, luật gia', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (196, N'AUTO10_EX196_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "văn hóa truyền thống":', N'văn hóa truyền thống', N'"văn hóa truyền thống" trong tiếng Hàn viết là "전통문화".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'신문화', 0, 1),
  (@NewQId, 'B', N'법률가', 0, 2),
  (@NewQId, 'C', N'전통문화', 1, 3),
  (@NewQId, 'D', N'사회 문제', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (197, N'AUTO10_EX197_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강 보험" trong bài học có nghĩa là gì?', N'건강 보험', N'"건강 보험" có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự khỏe mạnh, sức khỏe', 0, 1),
  (@NewQId, 'B', N'dụng cụ y tế', 0, 2),
  (@NewQId, 'C', N'vẻ đẹp khoẻ khoắn, cái đẹp khoẻ khoắn', 0, 3),
  (@NewQId, 'D', N'bảo hiểm y tế', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (197, N'AUTO10_EX197_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "건강 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의료기', 0, 1),
  (@NewQId, 'B', N'건강 보험', 1, 2),
  (@NewQId, 'C', N'건강', 0, 3),
  (@NewQId, 'D', N'건강미', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (198, N'AUTO10_EX198_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "지속 가능성" trong bài học có nghĩa là gì?', N'지속 가능성', N'"지속 가능성" (ji-sok ga-neung-sseong) có nghĩa là "Tính bền vững".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'môi trường sống', 0, 1),
  (@NewQId, 'B', N'bảo vệ môi trường', 0, 2),
  (@NewQId, 'C', N'Tính bền vững', 1, 3),
  (@NewQId, 'D', N'Trung hòa carbon', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (198, N'AUTO10_EX198_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính bền vững":', N'Tính bền vững', N'"Tính bền vững" trong tiếng Hàn viết là "지속 가능성".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'지속 가능성', 1, 1),
  (@NewQId, 'B', N'탄소 중립', 0, 2),
  (@NewQId, 'C', N'생활 환경', 0, 3),
  (@NewQId, 'D', N'환경 보호', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (199, N'AUTO10_EX199_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "명문화되다" trong bài học có nghĩa là gì?', N'명문화되다', N'"명문화되다" (명문화되다/명문화뒈다) có nghĩa là "được văn bản hóa, được quy định thành văn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đa văn hoá', 0, 1),
  (@NewQId, 'B', N'được văn bản hóa, được quy định thành văn', 1, 2),
  (@NewQId, 'C', N'chế độ cứu trợ xã hội', 0, 3),
  (@NewQId, 'D', N'di sản văn hóa, tài sản văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (199, N'AUTO10_EX199_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "được văn bản hóa, được quy định thành văn":', N'được văn bản hóa, được quy định thành văn', N'"được văn bản hóa, được quy định thành văn" trong tiếng Hàn viết là "명문화되다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 보장 제도', 0, 1),
  (@NewQId, 'B', N'문화재', 0, 2),
  (@NewQId, 'C', N'다문화', 0, 3),
  (@NewQId, 'D', N'명문화되다', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (200, N'AUTO10_EX200_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학적" trong bài học có nghĩa là gì?', N'철학적', N'"철학적" (철학쩍) có nghĩa là "tính triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính triết học', 1, 1),
  (@NewQId, 'B', N'Hội nghiên cứu', 0, 2),
  (@NewQId, 'C', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 3),
  (@NewQId, 'D', N'triết gia', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (200, N'AUTO10_EX200_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tính triết học":', N'tính triết học', N'"tính triết học" trong tiếng Hàn viết là "철학적".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학적', 1, 1),
  (@NewQId, 'B', N'연구 수업', 0, 2),
  (@NewQId, 'C', N'철학자', 0, 3),
  (@NewQId, 'D', N'연구회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (201, N'AUTO10_EX201_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구실" trong bài học có nghĩa là gì?', N'연구실', N'"연구실" (연ː구실) có nghĩa là "phòng nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học', 0, 1),
  (@NewQId, 'B', N'nghệ thuật ngôn từ', 0, 2),
  (@NewQId, 'C', N'được nghiên cứu', 0, 3),
  (@NewQId, 'D', N'phòng nghiên cứu', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (201, N'AUTO10_EX201_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "phòng nghiên cứu":', N'phòng nghiên cứu', N'"phòng nghiên cứu" trong tiếng Hàn viết là "연구실".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학', 0, 1),
  (@NewQId, 'B', N'연구실', 1, 2),
  (@NewQId, 'C', N'연구되다', 0, 3),
  (@NewQId, 'D', N'언어 예술', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (202, N'AUTO10_EX202_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술품" trong bài học có nghĩa là gì?', N'예술품', N'"예술품" (예ː술품) có nghĩa là "tác phẩm nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tác phẩm nghệ thuật', 1, 1),
  (@NewQId, 'B', N'Động từ (Hán Hàn: 爲- · 가족을)', 0, 2),
  (@NewQId, 'C', N'vô hiệu hóa, làm mất hiệu lực', 0, 3),
  (@NewQId, 'D', N'Danh từ (Hán Hàn: 時代 · 조선 시대)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (202, N'AUTO10_EX202_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tác phẩm nghệ thuật":', N'tác phẩm nghệ thuật', N'"tác phẩm nghệ thuật" trong tiếng Hàn viết là "예술품".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'위하다', 0, 1),
  (@NewQId, 'B', N'시대', 0, 2),
  (@NewQId, 'C', N'예술품', 1, 3),
  (@NewQId, 'D', N'사문화하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (203, N'AUTO10_EX203_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제학자" trong bài học có nghĩa là gì?', N'경제학자', N'"경제학자" (경제학짜) có nghĩa là "nhà kinh tế học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Thống kê, số liệu', 0, 1),
  (@NewQId, 'B', N'nhà kinh tế học', 1, 2),
  (@NewQId, 'C', N'Thu nhập', 0, 3),
  (@NewQId, 'D', N'giới kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (203, N'AUTO10_EX203_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà kinh tế học":', N'nhà kinh tế học', N'"nhà kinh tế học" trong tiếng Hàn viết là "경제학자".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제계', 0, 1),
  (@NewQId, 'B', N'소득', 0, 2),
  (@NewQId, 'C', N'통계', 0, 3),
  (@NewQId, 'D', N'경제학자', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (204, N'AUTO10_EX204_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội thông tin hóa', 0, 1),
  (@NewQId, 'B', N'Luận văn, bài báo khoa học', 0, 2),
  (@NewQId, 'C', N'giáo dục gia đình', 1, 3),
  (@NewQId, 'D', N'môi trường gia đình, hoàn cảnh gia đình', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (204, N'AUTO10_EX204_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가정 교육', 1, 1),
  (@NewQId, 'B', N'가정 환경', 0, 2),
  (@NewQId, 'C', N'정보화 사회', 0, 3),
  (@NewQId, 'D', N'논문', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (205, N'AUTO10_EX205_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육감" trong bài học có nghĩa là gì?', N'교육감', N'"교육감" (교ː육깜) có nghĩa là "cán bộ quản lý giáo dục".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự tái giáo dục, sự giáo dục lại, sự tái đào tạo', 0, 1),
  (@NewQId, 'B', N'quan niệm thực tế, sự biết tính kinh tế', 0, 2),
  (@NewQId, 'C', N'nhà giáo dục', 0, 3),
  (@NewQId, 'D', N'cán bộ quản lý giáo dục', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (205, N'AUTO10_EX205_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cán bộ quản lý giáo dục":', N'cán bộ quản lý giáo dục', N'"cán bộ quản lý giáo dục" trong tiếng Hàn viết là "교육감".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교육가', 0, 1),
  (@NewQId, 'B', N'경제관념', 0, 2),
  (@NewQId, 'C', N'교육감', 1, 3),
  (@NewQId, 'D', N'재교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (206, N'AUTO10_EX206_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회주의" trong bài học có nghĩa là gì?', N'사회주의', N'"사회주의" (사회주의/사훼주이) có nghĩa là "chủ nghĩa xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'chủ nghĩa xã hội', 1, 1),
  (@NewQId, 'B', N'xã hội tiên tiến', 0, 2),
  (@NewQId, 'C', N'Phúc lợi', 0, 3),
  (@NewQId, 'D', N'văn bản hóa, quy định thành văn', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (206, N'AUTO10_EX206_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "chủ nghĩa xã hội":', N'chủ nghĩa xã hội', N'"chủ nghĩa xã hội" trong tiếng Hàn viết là "사회주의".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회주의', 1, 1),
  (@NewQId, 'B', N'복지', 0, 2),
  (@NewQId, 'C', N'명문화하다', 0, 3),
  (@NewQId, 'D', N'선진 사회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (207, N'AUTO10_EX207_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강식" trong bài học có nghĩa là gì?', N'건강식', N'"건강식" (건ː강식) có nghĩa là "thức ăn dinh dưỡng".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'ngành y', 0, 1),
  (@NewQId, 'B', N'trung tâm y tế', 0, 2),
  (@NewQId, 'C', N'thức ăn dinh dưỡng', 1, 3),
  (@NewQId, 'D', N'y bác sĩ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (207, N'AUTO10_EX207_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "thức ăn dinh dưỡng":', N'thức ăn dinh dưỡng', N'"thức ăn dinh dưỡng" trong tiếng Hàn viết là "건강식".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의료계', 0, 1),
  (@NewQId, 'B', N'의료원', 0, 2),
  (@NewQId, 'C', N'의료인', 0, 3),
  (@NewQId, 'D', N'건강식', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (208, N'AUTO10_EX208_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "지속 가능성" trong bài học có nghĩa là gì?', N'지속 가능성', N'"지속 가능성" (ji-sok ga-neung-sseong) có nghĩa là "Tính bền vững".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính bền vững', 1, 1),
  (@NewQId, 'B', N'Hệ sinh thái', 0, 2),
  (@NewQId, 'C', N'môi trường sống', 0, 3),
  (@NewQId, 'D', N'bảo vệ môi trường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (208, N'AUTO10_EX208_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính bền vững":', N'Tính bền vững', N'"Tính bền vững" trong tiếng Hàn viết là "지속 가능성".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'생태계', 0, 1),
  (@NewQId, 'B', N'환경 보호', 0, 2),
  (@NewQId, 'C', N'지속 가능성', 1, 3),
  (@NewQId, 'D', N'생활 환경', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (209, N'AUTO10_EX209_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 복지" trong bài học có nghĩa là gì?', N'사회 복지', N'"사회 복지" có nghĩa là "phúc lợi xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự đảm bảo xã hội', 0, 1),
  (@NewQId, 'B', N'tính pháp lý', 0, 2),
  (@NewQId, 'C', N'dự thảo luật', 0, 3),
  (@NewQId, 'D', N'phúc lợi xã hội', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (209, N'AUTO10_EX209_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "phúc lợi xã hội":', N'phúc lợi xã hội', N'"phúc lợi xã hội" trong tiếng Hàn viết là "사회 복지".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'법률적', 0, 1),
  (@NewQId, 'B', N'사회 복지', 1, 2),
  (@NewQId, 'C', N'사회 보장', 0, 3),
  (@NewQId, 'D', N'법률안', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (210, N'AUTO10_EX210_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술제" trong bài học có nghĩa là gì?', N'예술제', N'"예술제" (예ː술쩨) có nghĩa là "liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đại học nghệ thuật', 0, 1),
  (@NewQId, 'B', N'viện nghiên cứu', 0, 2),
  (@NewQId, 'C', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 1, 3),
  (@NewQId, 'D', N'tính triết học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (210, N'AUTO10_EX210_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật":', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', N'"liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật" trong tiếng Hàn viết là "예술제".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술제', 1, 1),
  (@NewQId, 'B', N'철학적', 0, 2),
  (@NewQId, 'C', N'예술 대학', 0, 3),
  (@NewQId, 'D', N'연구소', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (211, N'AUTO10_EX211_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구하다" trong bài học có nghĩa là gì?', N'연구하다', N'"연구하다" (연ː구하다) có nghĩa là "nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phòng nghiên cứu', 0, 1),
  (@NewQId, 'B', N'nghiên cứu', 1, 2),
  (@NewQId, 'C', N'sinh viên cao học, nghiên cứu sinh', 0, 3),
  (@NewQId, 'D', N'nhà nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (211, N'AUTO10_EX211_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nghiên cứu":', N'nghiên cứu', N'"nghiên cứu" trong tiếng Hàn viết là "연구하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구생', 0, 1),
  (@NewQId, 'B', N'연구진', 0, 2),
  (@NewQId, 'C', N'연구실', 0, 3),
  (@NewQId, 'D', N'연구하다', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (212, N'AUTO10_EX212_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "평생직장" trong bài học có nghĩa là gì?', N'평생직장', N'"평생직장" (평생직짱) có nghĩa là "nơi làm việc cả đời".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nơi làm việc cả đời', 1, 1),
  (@NewQId, 'B', N'nghệ thuật sân khấu', 0, 2),
  (@NewQId, 'C', N'tính truyền thống', 0, 3),
  (@NewQId, 'D', N'văn hóa vật chất', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (212, N'AUTO10_EX212_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nơi làm việc cả đời":', N'nơi làm việc cả đời', N'"nơi làm việc cả đời" trong tiếng Hàn viết là "평생직장".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'평생직장', 1, 1),
  (@NewQId, 'B', N'전통적', 0, 2),
  (@NewQId, 'C', N'물질문화', 0, 3),
  (@NewQId, 'D', N'무대 예술', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (213, N'AUTO10_EX213_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제 성장" trong bài học có nghĩa là gì?', N'경제 성장', N'"경제 성장" có nghĩa là "sự tăng trưởng kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Người tiêu dùng', 0, 1),
  (@NewQId, 'B', N'sự phát triển kinh tế', 0, 2),
  (@NewQId, 'C', N'nhà kinh tế học', 0, 3),
  (@NewQId, 'D', N'sự tăng trưởng kinh tế', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (213, N'AUTO10_EX213_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự tăng trưởng kinh tế":', N'sự tăng trưởng kinh tế', N'"sự tăng trưởng kinh tế" trong tiếng Hàn viết là "경제 성장".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'소비자', 0, 1),
  (@NewQId, 'B', N'경제 성장', 1, 2),
  (@NewQId, 'C', N'경제학자', 0, 3),
  (@NewQId, 'D', N'경제 발전', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (214, N'AUTO10_EX214_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục gia đình', 1, 1),
  (@NewQId, 'B', N'xã hội thông tin hóa', 0, 2),
  (@NewQId, 'C', N'môi trường gia đình, hoàn cảnh gia đình', 0, 3),
  (@NewQId, 'D', N'Luận văn, bài báo khoa học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (214, N'AUTO10_EX214_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'정보화 사회', 0, 1),
  (@NewQId, 'B', N'논문', 0, 2),
  (@NewQId, 'C', N'가정 교육', 1, 3),
  (@NewQId, 'D', N'가정 환경', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (215, N'AUTO10_EX215_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육감" trong bài học có nghĩa là gì?', N'교육감', N'"교육감" (교ː육깜) có nghĩa là "cán bộ quản lý giáo dục".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà giáo dục', 0, 1),
  (@NewQId, 'B', N'cán bộ quản lý giáo dục', 1, 2),
  (@NewQId, 'C', N'Bộ giáo dục', 0, 3),
  (@NewQId, 'D', N'tính kinh tế, mặt kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (215, N'AUTO10_EX215_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cán bộ quản lý giáo dục":', N'cán bộ quản lý giáo dục', N'"cán bộ quản lý giáo dục" trong tiếng Hàn viết là "교육감".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제적', 0, 1),
  (@NewQId, 'B', N'교육부', 0, 2),
  (@NewQId, 'C', N'교육가', 0, 3),
  (@NewQId, 'D', N'교육감', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (216, N'AUTO10_EX216_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화부" trong bài học có nghĩa là gì?', N'문화부', N'"문화부" (문화부) có nghĩa là "ban văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'hoạt động từ thiện xã hội', 0, 1),
  (@NewQId, 'B', N'trang xã hội', 0, 2),
  (@NewQId, 'C', N'ban văn hóa', 1, 3),
  (@NewQId, 'D', N'tính xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (216, N'AUTO10_EX216_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "ban văn hóa":', N'ban văn hóa', N'"ban văn hóa" trong tiếng Hàn viết là "문화부".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화부', 1, 1),
  (@NewQId, 'B', N'사회적', 0, 2),
  (@NewQId, 'C', N'사회봉사', 0, 3),
  (@NewQId, 'D', N'사회면', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (217, N'AUTO10_EX217_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "건강" trong bài học có nghĩa là gì?', N'건강', N'"건강" (건ː강) có nghĩa là "sự khỏe mạnh, sức khỏe".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'dụng cụ y tế', 0, 1),
  (@NewQId, 'B', N'thức ăn dinh dưỡng', 0, 2),
  (@NewQId, 'C', N'vẻ đẹp khoẻ khoắn, cái đẹp khoẻ khoắn', 0, 3),
  (@NewQId, 'D', N'sự khỏe mạnh, sức khỏe', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (217, N'AUTO10_EX217_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự khỏe mạnh, sức khỏe":', N'sự khỏe mạnh, sức khỏe', N'"sự khỏe mạnh, sức khỏe" trong tiếng Hàn viết là "건강".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강미', 0, 1),
  (@NewQId, 'B', N'건강식', 0, 2),
  (@NewQId, 'C', N'건강', 1, 3),
  (@NewQId, 'D', N'의료기', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (218, N'AUTO10_EX218_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경적" trong bài học có nghĩa là gì?', N'환경적', N'"환경적" (환경적) có nghĩa là "môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'môi trường', 1, 1),
  (@NewQId, 'B', N'Tính bền vững', 0, 2),
  (@NewQId, 'C', N'nhân viên vệ sinh công cộng', 0, 3),
  (@NewQId, 'D', N'sự ô nhiễm môi trường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (218, N'AUTO10_EX218_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "môi trường":', N'môi trường', N'"môi trường" trong tiếng Hàn viết là "환경적".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경적', 1, 1),
  (@NewQId, 'B', N'환경미화원', 0, 2),
  (@NewQId, 'C', N'환경 오염', 0, 3),
  (@NewQId, 'D', N'지속 가능성', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (219, N'AUTO10_EX219_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 보험" trong bài học có nghĩa là gì?', N'사회 보험', N'"사회 보험" có nghĩa là "bảo hiểm xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính xã hội', 0, 1),
  (@NewQId, 'B', N'đoàn thể xã hội, tổ chức xã hội', 0, 2),
  (@NewQId, 'C', N'bảo hiểm xã hội', 1, 3),
  (@NewQId, 'D', N'người theo chủ nghĩa xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (219, N'AUTO10_EX219_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm xã hội":', N'bảo hiểm xã hội', N'"bảo hiểm xã hội" trong tiếng Hàn viết là "사회 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회성', 0, 1),
  (@NewQId, 'B', N'사회단체', 0, 2),
  (@NewQId, 'C', N'사회주의자', 0, 3),
  (@NewQId, 'D', N'사회 보험', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (220, N'AUTO10_EX220_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학가" trong bài học có nghĩa là gì?', N'철학가', N'"철학가" (철학까) có nghĩa là "nhà triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà triết học', 1, 1),
  (@NewQId, 'B', N'sự dùng cho nghiên cứu', 0, 2),
  (@NewQId, 'C', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 0, 3),
  (@NewQId, 'D', N'sự nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (220, N'AUTO10_EX220_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà triết học":', N'nhà triết học', N'"nhà triết học" trong tiếng Hàn viết là "철학가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구용', 0, 1),
  (@NewQId, 'B', N'연구', 0, 2),
  (@NewQId, 'C', N'철학가', 1, 3),
  (@NewQId, 'D', N'예술제', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (221, N'AUTO10_EX221_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구자" trong bài học có nghĩa là gì?', N'연구자', N'"연구자" (연ː구자) có nghĩa là "nhà nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính triết học', 0, 1),
  (@NewQId, 'B', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 2),
  (@NewQId, 'C', N'triết gia', 0, 3),
  (@NewQId, 'D', N'nhà nghiên cứu', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (221, N'AUTO10_EX221_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà nghiên cứu":', N'nhà nghiên cứu', N'"nhà nghiên cứu" trong tiếng Hàn viết là "연구자".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구 수업', 0, 1),
  (@NewQId, 'B', N'연구자', 1, 2),
  (@NewQId, 'C', N'철학적', 0, 3),
  (@NewQId, 'D', N'철학자', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (222, N'AUTO10_EX222_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육원" trong bài học có nghĩa là gì?', N'교육원', N'"교육원" (교ː유권) có nghĩa là "Trung tâm đào tạo".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (Hán Hàn: 點 · 을 찍다)', 0, 1),
  (@NewQId, 'B', N'tiền học thêm', 0, 2),
  (@NewQId, 'C', N'Trung tâm đào tạo', 1, 3),
  (@NewQId, 'D', N'Danh từ (을 누리다)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (222, N'AUTO10_EX222_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trung tâm đào tạo":', N'Trung tâm đào tạo', N'"Trung tâm đào tạo" trong tiếng Hàn viết là "교육원".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교육원', 1, 1),
  (@NewQId, 'B', N'삶', 0, 2),
  (@NewQId, 'C', N'점', 0, 3),
  (@NewQId, 'D', N'사교육비', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (223, N'AUTO10_EX223_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제학" trong bài học có nghĩa là gì?', N'경제학', N'"경제학" (경제학) có nghĩa là "kinh tế học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'khu vực kinh tế', 0, 1),
  (@NewQId, 'B', N'kinh tế học', 1, 2),
  (@NewQId, 'C', N'sự tăng trưởng kinh tế', 0, 3),
  (@NewQId, 'D', N'kinh tế kế hoạch', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (223, N'AUTO10_EX223_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "kinh tế học":', N'kinh tế học', N'"kinh tế học" trong tiếng Hàn viết là "경제학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제 성장', 0, 1),
  (@NewQId, 'B', N'계획 경제', 0, 2),
  (@NewQId, 'C', N'경제권', 0, 3),
  (@NewQId, 'D', N'경제학', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (224, N'AUTO10_EX224_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục gia đình', 1, 1),
  (@NewQId, 'B', N'Luận văn, bài báo khoa học', 0, 2),
  (@NewQId, 'C', N'xã hội thông tin hóa', 0, 3),
  (@NewQId, 'D', N'môi trường gia đình, hoàn cảnh gia đình', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (224, N'AUTO10_EX224_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가정 교육', 1, 1),
  (@NewQId, 'B', N'정보화 사회', 0, 2),
  (@NewQId, 'C', N'가정 환경', 0, 3),
  (@NewQId, 'D', N'논문', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (225, N'AUTO10_EX225_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육감" trong bài học có nghĩa là gì?', N'교육감', N'"교육감" (교ː육깜) có nghĩa là "cán bộ quản lý giáo dục".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà giáo dục', 0, 1),
  (@NewQId, 'B', N'sự phát triển kinh tế', 0, 2),
  (@NewQId, 'C', N'cơ quan, nơi làm việc, chỗ làm', 0, 3),
  (@NewQId, 'D', N'cán bộ quản lý giáo dục', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (225, N'AUTO10_EX225_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cán bộ quản lý giáo dục":', N'cán bộ quản lý giáo dục', N'"cán bộ quản lý giáo dục" trong tiếng Hàn viết là "교육감".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교육가', 0, 1),
  (@NewQId, 'B', N'교육감', 1, 2),
  (@NewQId, 'C', N'직장', 0, 3),
  (@NewQId, 'D', N'경제 개발', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (226, N'AUTO10_EX226_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 질서" trong bài học có nghĩa là gì?', N'사회 질서', N'"사회 질서" có nghĩa là "trật tự xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trật tự xã hội', 1, 1),
  (@NewQId, 'B', N'di sản văn hóa, tài sản văn hóa', 0, 2),
  (@NewQId, 'C', N'xã hội phong kiến', 0, 3),
  (@NewQId, 'D', N'ngân sách văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (226, N'AUTO10_EX226_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trật tự xã hội":', N'trật tự xã hội', N'"trật tự xã hội" trong tiếng Hàn viết là "사회 질서".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화재', 0, 1),
  (@NewQId, 'B', N'문화비', 0, 2),
  (@NewQId, 'C', N'사회 질서', 1, 3),
  (@NewQId, 'D', N'봉건 사회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (227, N'AUTO10_EX227_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "의료 보험" trong bài học có nghĩa là gì?', N'의료 보험', N'"의료 보험" (의료보험) có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự quản lý sức khoẻ', 0, 1),
  (@NewQId, 'B', N'bảo hiểm y tế', 1, 2),
  (@NewQId, 'C', N'khỏe mạnh, khỏe khoắn', 0, 3),
  (@NewQId, 'D', N'chi phí điều trị, chi phí chữa trị', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (227, N'AUTO10_EX227_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "의료 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의료비', 0, 1),
  (@NewQId, 'B', N'건강하다', 0, 2),
  (@NewQId, 'C', N'건강 관리', 0, 3),
  (@NewQId, 'D', N'의료 보험', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (228, N'AUTO10_EX228_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경적" trong bài học có nghĩa là gì?', N'환경적', N'"환경적" (환경적) có nghĩa là "môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'môi trường sống', 0, 1),
  (@NewQId, 'B', N'Tính bền vững', 0, 2),
  (@NewQId, 'C', N'môi trường', 1, 3),
  (@NewQId, 'D', N'Hệ sinh thái', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (228, N'AUTO10_EX228_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "môi trường":', N'môi trường', N'"môi trường" trong tiếng Hàn viết là "환경적".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경적', 1, 1),
  (@NewQId, 'B', N'생태계', 0, 2),
  (@NewQId, 'C', N'생활 환경', 0, 3),
  (@NewQId, 'D', N'지속 가능성', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (229, N'AUTO10_EX229_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "법률" trong bài học có nghĩa là gì?', N'법률', N'"법률" (범뉼) có nghĩa là "pháp luật, quy định của pháp luật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa nhân loại học', 0, 1),
  (@NewQId, 'B', N'bảo hiểm xã hội', 0, 2),
  (@NewQId, 'C', N'bộ mặt xã hội', 0, 3),
  (@NewQId, 'D', N'pháp luật, quy định của pháp luật', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (229, N'AUTO10_EX229_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "pháp luật, quy định của pháp luật":', N'pháp luật, quy định của pháp luật', N'"pháp luật, quy định của pháp luật" trong tiếng Hàn viết là "법률".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회상', 0, 1),
  (@NewQId, 'B', N'사회 보험', 0, 2),
  (@NewQId, 'C', N'법률', 1, 3),
  (@NewQId, 'D', N'문화 인류학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (230, N'AUTO10_EX230_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구진" trong bài học có nghĩa là gì?', N'연구진', N'"연구진" (연ː구진) có nghĩa là "nhà nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà nghiên cứu', 1, 1),
  (@NewQId, 'B', N'phòng nghiên cứu', 0, 2),
  (@NewQId, 'C', N'triết học', 0, 3),
  (@NewQId, 'D', N'nghệ thuật ngôn từ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (230, N'AUTO10_EX230_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà nghiên cứu":', N'nhà nghiên cứu', N'"nhà nghiên cứu" trong tiếng Hàn viết là "연구진".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구진', 1, 1),
  (@NewQId, 'B', N'철학', 0, 2),
  (@NewQId, 'C', N'언어 예술', 0, 3),
  (@NewQId, 'D', N'연구실', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (231, N'AUTO10_EX231_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구자" trong bài học có nghĩa là gì?', N'연구자', N'"연구자" (연ː구자) có nghĩa là "nhà nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự dùng cho nghiên cứu', 0, 1),
  (@NewQId, 'B', N'viện nghiên cứu', 0, 2),
  (@NewQId, 'C', N'nhà nghiên cứu', 1, 3),
  (@NewQId, 'D', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (231, N'AUTO10_EX231_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà nghiên cứu":', N'nhà nghiên cứu', N'"nhà nghiên cứu" trong tiếng Hàn viết là "연구자".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구용', 0, 1),
  (@NewQId, 'B', N'연구원', 0, 2),
  (@NewQId, 'C', N'예술제', 0, 3),
  (@NewQId, 'D', N'연구자', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (232, N'AUTO10_EX232_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "따르다" trong bài học có nghĩa là gì?', N'따르다', N'"따르다" có nghĩa là "Động từ (뒤를 ~)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Động từ (뒤를 ~)', 1, 1),
  (@NewQId, 'B', N'văn hóa', 0, 2),
  (@NewQId, 'C', N'giới nghệ sỹ', 0, 3),
  (@NewQId, 'D', N'Động từ (Hán Hàn: 依-)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (232, N'AUTO10_EX232_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (뒤를 ~)":', N'Động từ (뒤를 ~)', N'"Động từ (뒤를 ~)" trong tiếng Hàn viết là "따르다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화적', 0, 1),
  (@NewQId, 'B', N'의하다', 0, 2),
  (@NewQId, 'C', N'따르다', 1, 3),
  (@NewQId, 'D', N'예술계', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (233, N'AUTO10_EX233_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "국제 경제" trong bài học có nghĩa là gì?', N'국제 경제', N'"국제 경제" có nghĩa là "kinh tế quốc tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tỷ lệ', 0, 1),
  (@NewQId, 'B', N'Xu hướng, xu thế', 0, 2),
  (@NewQId, 'C', N'Thu nhập', 0, 3),
  (@NewQId, 'D', N'kinh tế quốc tế', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (233, N'AUTO10_EX233_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "kinh tế quốc tế":', N'kinh tế quốc tế', N'"kinh tế quốc tế" trong tiếng Hàn viết là "국제 경제".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'추세', 0, 1),
  (@NewQId, 'B', N'국제 경제', 1, 2),
  (@NewQId, 'C', N'비율', 0, 3),
  (@NewQId, 'D', N'소득', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (234, N'AUTO10_EX234_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội thông tin hóa', 0, 1),
  (@NewQId, 'B', N'môi trường gia đình, hoàn cảnh gia đình', 0, 2),
  (@NewQId, 'C', N'giáo dục gia đình', 1, 3),
  (@NewQId, 'D', N'Luận văn, bài báo khoa học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (234, N'AUTO10_EX234_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가정 교육', 1, 1),
  (@NewQId, 'B', N'논문', 0, 2),
  (@NewQId, 'C', N'정보화 사회', 0, 3),
  (@NewQId, 'D', N'가정 환경', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (235, N'AUTO10_EX235_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제관념" trong bài học có nghĩa là gì?', N'경제관념', N'"경제관념" (경제관념) có nghĩa là "quan niệm thực tế, sự biết tính kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà giáo dục', 0, 1),
  (@NewQId, 'B', N'quan niệm thực tế, sự biết tính kinh tế', 1, 2),
  (@NewQId, 'C', N'cơ quan, nơi làm việc, chỗ làm', 0, 3),
  (@NewQId, 'D', N'cán bộ quản lý giáo dục', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (235, N'AUTO10_EX235_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "quan niệm thực tế, sự biết tính kinh tế":', N'quan niệm thực tế, sự biết tính kinh tế', N'"quan niệm thực tế, sự biết tính kinh tế" trong tiếng Hàn viết là "경제관념".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'직장', 0, 1),
  (@NewQId, 'B', N'교육감', 0, 2),
  (@NewQId, 'C', N'교육가', 0, 3),
  (@NewQId, 'D', N'경제관념', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (236, N'AUTO10_EX236_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 보장 제도" trong bài học có nghĩa là gì?', N'사회 보장 제도', N'"사회 보장 제도" có nghĩa là "chế độ cứu trợ xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'chế độ cứu trợ xã hội', 1, 1),
  (@NewQId, 'B', N'xã hội văn minh', 0, 2),
  (@NewQId, 'C', N'quốc gia xã hội chủ nghĩa', 0, 3),
  (@NewQId, 'D', N'giai tầng xã hội, tầng lớp xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (236, N'AUTO10_EX236_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "chế độ cứu trợ xã hội":', N'chế độ cứu trợ xã hội', N'"chế độ cứu trợ xã hội" trong tiếng Hàn viết là "사회 보장 제도".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 보장 제도', 1, 1),
  (@NewQId, 'B', N'사회주의 국가', 0, 2),
  (@NewQId, 'C', N'사회 계층', 0, 3),
  (@NewQId, 'D', N'문명사회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (237, N'AUTO10_EX237_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "의료 보험" trong bài học có nghĩa là gì?', N'의료 보험', N'"의료 보험" (의료보험) có nghĩa là "bảo hiểm y tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự quản lý sức khoẻ', 0, 1),
  (@NewQId, 'B', N'sự khỏe mạnh, sức khỏe', 0, 2),
  (@NewQId, 'C', N'vẻ đẹp khoẻ khoắn, cái đẹp khoẻ khoắn', 0, 3),
  (@NewQId, 'D', N'bảo hiểm y tế', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (237, N'AUTO10_EX237_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo hiểm y tế":', N'bảo hiểm y tế', N'"bảo hiểm y tế" trong tiếng Hàn viết là "의료 보험".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'건강 관리', 0, 1),
  (@NewQId, 'B', N'의료 보험', 1, 2),
  (@NewQId, 'C', N'건강', 0, 3),
  (@NewQId, 'D', N'건강 보험', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (238, N'AUTO10_EX238_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경 오염" trong bài học có nghĩa là gì?', N'환경 오염', N'"환경 오염" có nghĩa là "sự ô nhiễm môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự ô nhiễm môi trường', 1, 1),
  (@NewQId, 'B', N'nhân viên vệ sinh công cộng', 0, 2),
  (@NewQId, 'C', N'môi trường', 0, 3),
  (@NewQId, 'D', N'bảo vệ môi trường', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (238, N'AUTO10_EX238_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự ô nhiễm môi trường":', N'sự ô nhiễm môi trường', N'"sự ô nhiễm môi trường" trong tiếng Hàn viết là "환경 오염".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경미화원', 0, 1),
  (@NewQId, 'B', N'환경 보호', 0, 2),
  (@NewQId, 'C', N'환경 오염', 1, 3),
  (@NewQId, 'D', N'환경적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (239, N'AUTO10_EX239_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회사업" trong bài học có nghĩa là gì?', N'사회사업', N'"사회사업" (사회사업/사훼사업) có nghĩa là "công tác xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'chính nghĩa xã hội', 0, 1),
  (@NewQId, 'B', N'công tác xã hội', 1, 2),
  (@NewQId, 'C', N'xã hội nguyên thủy', 0, 3),
  (@NewQId, 'D', N'Chế độ, hệ thống quy định', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (239, N'AUTO10_EX239_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "công tác xã hội":', N'công tác xã hội', N'"công tác xã hội" trong tiếng Hàn viết là "사회사업".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'제도', 0, 1),
  (@NewQId, 'B', N'원시 사회', 0, 2),
  (@NewQId, 'C', N'사회 정의', 0, 3),
  (@NewQId, 'D', N'사회사업', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (240, N'AUTO10_EX240_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학자" trong bài học có nghĩa là gì?', N'철학자', N'"철학자" (철학짜) có nghĩa là "triết gia".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Hội nghiên cứu', 0, 1),
  (@NewQId, 'B', N'trà truyền thống', 0, 2),
  (@NewQId, 'C', N'triết gia', 1, 3),
  (@NewQId, 'D', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (240, N'AUTO10_EX240_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết gia":', N'triết gia', N'"triết gia" trong tiếng Hàn viết là "철학자".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학자', 1, 1),
  (@NewQId, 'B', N'연구 수업', 0, 2),
  (@NewQId, 'C', N'연구회', 0, 3),
  (@NewQId, 'D', N'전통차', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (241, N'AUTO10_EX241_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구원" trong bài học có nghĩa là gì?', N'연구원', N'"연구원" (연ː구원) có nghĩa là "nhà nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học', 0, 1),
  (@NewQId, 'B', N'nghệ thuật ngôn từ', 0, 2),
  (@NewQId, 'C', N'phòng nghiên cứu', 0, 3),
  (@NewQId, 'D', N'nhà nghiên cứu', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (241, N'AUTO10_EX241_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà nghiên cứu":', N'nhà nghiên cứu', N'"nhà nghiên cứu" trong tiếng Hàn viết là "연구원".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구실', 0, 1),
  (@NewQId, 'B', N'철학', 0, 2),
  (@NewQId, 'C', N'연구원', 1, 3),
  (@NewQId, 'D', N'연구자', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (242, N'AUTO10_EX242_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화어" trong bài học có nghĩa là gì?', N'문화어', N'"문화어" (문화어) có nghĩa là "tiếng chuẩn của Bắc Hàn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tiếng chuẩn của Bắc Hàn', 1, 1),
  (@NewQId, 'B', N'trường sư phạm tiểu học', 0, 2),
  (@NewQId, 'C', N'địa điểm đào tạo', 0, 3),
  (@NewQId, 'D', N'rượu truyền thống', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (242, N'AUTO10_EX242_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tiếng chuẩn của Bắc Hàn":', N'tiếng chuẩn của Bắc Hàn', N'"tiếng chuẩn của Bắc Hàn" trong tiếng Hàn viết là "문화어".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화어', 1, 1),
  (@NewQId, 'B', N'교육장', 0, 2),
  (@NewQId, 'C', N'전통주', 0, 3),
  (@NewQId, 'D', N'교육 대학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (243, N'AUTO10_EX243_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "증가하다" trong bài học có nghĩa là gì?', N'증가하다', N'"증가하다" (jeung-ga-ha-da) có nghĩa là "Tăng lên".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự hợp tác kinh tế', 0, 1),
  (@NewQId, 'B', N'Tỷ lệ', 0, 2),
  (@NewQId, 'C', N'Tăng lên', 1, 3),
  (@NewQId, 'D', N'kinh tế quốc tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (243, N'AUTO10_EX243_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tăng lên":', N'Tăng lên', N'"Tăng lên" trong tiếng Hàn viết là "증가하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제 협력', 0, 1),
  (@NewQId, 'B', N'비율', 0, 2),
  (@NewQId, 'C', N'국제 경제', 0, 3),
  (@NewQId, 'D', N'증가하다', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (244, N'AUTO10_EX244_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục gia đình', 1, 1),
  (@NewQId, 'B', N'xã hội thông tin hóa', 0, 2),
  (@NewQId, 'C', N'di sản văn hóa vật thể', 0, 3),
  (@NewQId, 'D', N'môi trường gia đình, hoàn cảnh gia đình', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (244, N'AUTO10_EX244_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'정보화 사회', 0, 1),
  (@NewQId, 'B', N'가정 환경', 0, 2),
  (@NewQId, 'C', N'가정 교육', 1, 3),
  (@NewQId, 'D', N'유형 문화유산', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (245, N'AUTO10_EX245_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육청" trong bài học có nghĩa là gì?', N'교육청', N'"교육청" (교ː육청) có nghĩa là "Sở giáo dục".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'quan niệm thực tế, sự biết tính kinh tế', 0, 1),
  (@NewQId, 'B', N'hệ thống giáo dục, khối giáo dục', 0, 2),
  (@NewQId, 'C', N'cơ quan, nơi làm việc, chỗ làm', 0, 3),
  (@NewQId, 'D', N'Sở giáo dục', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (245, N'AUTO10_EX245_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Sở giáo dục":', N'Sở giáo dục', N'"Sở giáo dục" trong tiếng Hàn viết là "교육청".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교육계', 0, 1),
  (@NewQId, 'B', N'교육청', 1, 2),
  (@NewQId, 'C', N'경제관념', 0, 3),
  (@NewQId, 'D', N'직장', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (246, N'AUTO10_EX246_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 문제" trong bài học có nghĩa là gì?', N'사회 문제', N'"사회 문제" có nghĩa là "vấn đề xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa tinh thần', 0, 1),
  (@NewQId, 'B', N'sự biến động xã hội', 0, 2),
  (@NewQId, 'C', N'vấn đề xã hội', 1, 3),
  (@NewQId, 'D', N'đời sống xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (246, N'AUTO10_EX246_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "vấn đề xã hội":', N'vấn đề xã hội', N'"vấn đề xã hội" trong tiếng Hàn viết là "사회 문제".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 문제', 1, 1),
  (@NewQId, 'B', N'사회생활', 0, 2),
  (@NewQId, 'C', N'정신문화', 0, 3),
  (@NewQId, 'D', N'사회 변동', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (247, N'AUTO10_EX247_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화생활" trong bài học có nghĩa là gì?', N'문화생활', N'"문화생활" (문화생활) có nghĩa là "đời sống văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'được xã hội hóa', 0, 1),
  (@NewQId, 'B', N'đời sống văn hóa', 1, 2),
  (@NewQId, 'C', N'người lưu giữ di sản văn hóa', 0, 3),
  (@NewQId, 'D', N'giáo dục gia đình', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (247, N'AUTO10_EX247_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đời sống văn hóa":', N'đời sống văn hóa', N'"đời sống văn hóa" trong tiếng Hàn viết là "문화생활".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'인간문화재', 0, 1),
  (@NewQId, 'B', N'가정 교육', 0, 2),
  (@NewQId, 'C', N'사회화되다', 0, 3),
  (@NewQId, 'D', N'문화생활', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (17, N'AUTO10_EX17_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "증가하다" trong bài học có nghĩa là gì?', N'증가하다', N'"증가하다" (jeung-ga-ha-da) có nghĩa là "Tăng lên".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Môi trường', 0, 1),
  (@NewQId, 'B', N'Tái chế', 0, 2),
  (@NewQId, 'C', N'thân thiện với môi trường', 0, 3),
  (@NewQId, 'D', N'Tăng lên', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (17, N'AUTO10_EX17_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tăng lên":', N'Tăng lên', N'"Tăng lên" trong tiếng Hàn viết là "증가하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'재활용', 0, 1),
  (@NewQId, 'B', N'증가하다', 1, 2),
  (@NewQId, 'C', N'환경', 0, 3),
  (@NewQId, 'D', N'친환경적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (248, N'AUTO10_EX248_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화생활" trong bài học có nghĩa là gì?', N'문화생활', N'"문화생활" (문화생활) có nghĩa là "đời sống văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đời sống văn hóa', 1, 1),
  (@NewQId, 'B', N'xã hội hóa', 0, 2),
  (@NewQId, 'C', N'giáo dục gia đình', 0, 3),
  (@NewQId, 'D', N'người lưu giữ di sản văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (248, N'AUTO10_EX248_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đời sống văn hóa":', N'đời sống văn hóa', N'"đời sống văn hóa" trong tiếng Hàn viết là "문화생활".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화생활', 1, 1),
  (@NewQId, 'B', N'가정 교육', 0, 2),
  (@NewQId, 'C', N'인간문화재', 0, 3),
  (@NewQId, 'D', N'사회화하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (249, N'AUTO10_EX249_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "친환경" trong bài học có nghĩa là gì?', N'친환경', N'"친환경" (친환경) có nghĩa là "sự thân thiện với môi trường, sự vì môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Biến đổi khí hậu', 0, 1),
  (@NewQId, 'B', N'Hệ sinh thái', 0, 2),
  (@NewQId, 'C', N'Môi trường', 0, 3),
  (@NewQId, 'D', N'sự thân thiện với môi trường, sự vì môi trường', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (249, N'AUTO10_EX249_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự thân thiện với môi trường, sự vì môi trường":', N'sự thân thiện với môi trường, sự vì môi trường', N'"sự thân thiện với môi trường, sự vì môi trường" trong tiếng Hàn viết là "친환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'기후 변화', 0, 1),
  (@NewQId, 'B', N'친환경', 1, 2),
  (@NewQId, 'C', N'환경', 0, 3),
  (@NewQId, 'D', N'생태계', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (250, N'AUTO10_EX250_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 현상" trong bài học có nghĩa là gì?', N'사회 현상', N'"사회 현상" có nghĩa là "hiện tượng xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'hiện tượng xã hội', 1, 1),
  (@NewQId, 'B', N'xã hội tiên tiến', 0, 2),
  (@NewQId, 'C', N'sự hoàn lại cho xã hội', 0, 3),
  (@NewQId, 'D', N'Phúc lợi', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (250, N'AUTO10_EX250_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "hiện tượng xã hội":', N'hiện tượng xã hội', N'"hiện tượng xã hội" trong tiếng Hàn viết là "사회 현상".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'선진 사회', 0, 1),
  (@NewQId, 'B', N'복지', 0, 2),
  (@NewQId, 'C', N'사회 현상', 1, 3),
  (@NewQId, 'D', N'사회 환원', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (251, N'AUTO10_EX251_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "윤리" trong bài học có nghĩa là gì?', N'윤리', N'"윤리" (yul-li) có nghĩa là "Đạo đức, luân lý".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Kỹ thuật số', 0, 1),
  (@NewQId, 'B', N'Đạo đức, luân lý', 1, 2),
  (@NewQId, 'C', N'khoa học', 0, 3),
  (@NewQId, 'D', N'sách khoa học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (251, N'AUTO10_EX251_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Đạo đức, luân lý":', N'Đạo đức, luân lý', N'"Đạo đức, luân lý" trong tiếng Hàn viết là "윤리".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'과학책', 0, 1),
  (@NewQId, 'B', N'과학', 0, 2),
  (@NewQId, 'C', N'디지털', 0, 3),
  (@NewQId, 'D', N'윤리', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (252, N'AUTO10_EX252_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화인" trong bài học có nghĩa là gì?', N'문화인', N'"문화인" (문화인) có nghĩa là "người có văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'vẻ đẹp truyền thống', 0, 1),
  (@NewQId, 'B', N'di sản văn hoá địa phương', 0, 2),
  (@NewQId, 'C', N'người có văn hóa', 1, 3),
  (@NewQId, 'D', N'tính chính sách', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (252, N'AUTO10_EX252_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "người có văn hóa":', N'người có văn hóa', N'"người có văn hóa" trong tiếng Hàn viết là "문화인".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화인', 1, 1),
  (@NewQId, 'B', N'정책적', 0, 2),
  (@NewQId, 'C', N'전통미', 0, 3),
  (@NewQId, 'D', N'지방 문화재', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (253, N'AUTO10_EX253_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학가" trong bài học có nghĩa là gì?', N'철학가', N'"철학가" (철학까) có nghĩa là "nhà triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đại học nghệ thuật', 0, 1),
  (@NewQId, 'B', N'việc đánh giá giáo dục', 0, 2),
  (@NewQId, 'C', N'sự dùng cho nghiên cứu', 0, 3),
  (@NewQId, 'D', N'nhà triết học', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (253, N'AUTO10_EX253_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà triết học":', N'nhà triết học', N'"nhà triết học" trong tiếng Hàn viết là "철학가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구용', 0, 1),
  (@NewQId, 'B', N'교육 평가', 0, 2),
  (@NewQId, 'C', N'철학가', 1, 3),
  (@NewQId, 'D', N'예술 대학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (254, N'AUTO10_EX254_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술제" trong bài học có nghĩa là gì?', N'예술제', N'"예술제" (예ː술쩨) có nghĩa là "liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 1, 1),
  (@NewQId, 'B', N'viện nghiên cứu', 0, 2),
  (@NewQId, 'C', N'giáo dục trung học', 0, 3),
  (@NewQId, 'D', N'triết gia', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (254, N'AUTO10_EX254_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật":', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', N'"liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật" trong tiếng Hàn viết là "예술제".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술제', 1, 1),
  (@NewQId, 'B', N'중등 교육', 0, 2),
  (@NewQId, 'C', N'철학자', 0, 3),
  (@NewQId, 'D', N'연구소', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (255, N'AUTO10_EX255_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구" trong bài học có nghĩa là gì?', N'연구', N'"연구" (연ː구) có nghĩa là "sự nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sinh viên cao học, nghiên cứu sinh', 0, 1),
  (@NewQId, 'B', N'phòng nghiên cứu', 0, 2),
  (@NewQId, 'C', N'sự nghiên cứu', 1, 3),
  (@NewQId, 'D', N'nhà nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (255, N'AUTO10_EX255_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự nghiên cứu":', N'sự nghiên cứu', N'"sự nghiên cứu" trong tiếng Hàn viết là "연구".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구생', 0, 1),
  (@NewQId, 'B', N'연구실', 0, 2),
  (@NewQId, 'C', N'연구진', 0, 3),
  (@NewQId, 'D', N'연구', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (256, N'AUTO10_EX256_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "전문화" trong bài học có nghĩa là gì?', N'전문화', N'"전문화" (전문화) có nghĩa là "sự chuyên môn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự chuyên môn hóa', 1, 1),
  (@NewQId, 'B', N'의존명사 (percent; 백 퍼센트)', 0, 2),
  (@NewQId, 'C', N'quỹ văn hóa', 0, 3),
  (@NewQId, 'D', N'đoàn nghệ thuật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (256, N'AUTO10_EX256_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự chuyên môn hóa":', N'sự chuyên môn hóa', N'"sự chuyên môn hóa" trong tiếng Hàn viết là "전문화".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'퍼센트', 0, 1),
  (@NewQId, 'B', N'예술단', 0, 2),
  (@NewQId, 'C', N'전문화', 1, 3),
  (@NewQId, 'D', N'문화 재단', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (257, N'AUTO10_EX257_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회봉사" trong bài học có nghĩa là gì?', N'사회봉사', N'"사회봉사" (사회봉사/사훼봉사) có nghĩa là "hoạt động từ thiện xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'trang xã hội', 0, 1),
  (@NewQId, 'B', N'viện văn hóa', 0, 2),
  (@NewQId, 'C', N'xã hội phúc lợi', 0, 3),
  (@NewQId, 'D', N'hoạt động từ thiện xã hội', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (257, N'AUTO10_EX257_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "hoạt động từ thiện xã hội":', N'hoạt động từ thiện xã hội', N'"hoạt động từ thiện xã hội" trong tiếng Hàn viết là "사회봉사".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화원', 0, 1),
  (@NewQId, 'B', N'사회봉사', 1, 2),
  (@NewQId, 'C', N'사회면', 0, 3),
  (@NewQId, 'D', N'복지 사회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (258, N'AUTO10_EX258_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화생활" trong bài học có nghĩa là gì?', N'문화생활', N'"문화생활" (문화생활) có nghĩa là "đời sống văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục gia đình', 0, 1),
  (@NewQId, 'B', N'người lưu giữ di sản văn hóa', 0, 2),
  (@NewQId, 'C', N'đời sống văn hóa', 1, 3),
  (@NewQId, 'D', N'hoạt động kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (258, N'AUTO10_EX258_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đời sống văn hóa":', N'đời sống văn hóa', N'"đời sống văn hóa" trong tiếng Hàn viết là "문화생활".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화생활', 1, 1),
  (@NewQId, 'B', N'경제 활동', 0, 2),
  (@NewQId, 'C', N'가정 교육', 0, 3),
  (@NewQId, 'D', N'인간문화재', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (259, N'AUTO10_EX259_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "자연환경" trong bài học có nghĩa là gì?', N'자연환경', N'"자연환경" (자연환경) có nghĩa là "môi trường tự nhiên".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Trung hòa carbon', 0, 1),
  (@NewQId, 'B', N'môi trường tự nhiên', 1, 2),
  (@NewQId, 'C', N'sự thân thiện với môi trường, sự vì môi trường', 0, 3),
  (@NewQId, 'D', N'Biến đổi khí hậu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (259, N'AUTO10_EX259_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "môi trường tự nhiên":', N'môi trường tự nhiên', N'"môi trường tự nhiên" trong tiếng Hàn viết là "자연환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'친환경', 0, 1),
  (@NewQId, 'B', N'기후 변화', 0, 2),
  (@NewQId, 'C', N'탄소 중립', 0, 3),
  (@NewQId, 'D', N'자연환경', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (260, N'AUTO10_EX260_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화유산" trong bài học có nghĩa là gì?', N'문화유산', N'"문화유산" (문화유산) có nghĩa là "di sản văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'di sản văn hóa', 1, 1),
  (@NewQId, 'B', N'ý thức xã hội', 0, 2),
  (@NewQId, 'C', N'vật phẩm văn hóa', 0, 3),
  (@NewQId, 'D', N'quan niệm thông thường về xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (260, N'AUTO10_EX260_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "di sản văn hóa":', N'di sản văn hóa', N'"di sản văn hóa" trong tiếng Hàn viết là "문화유산".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화유산', 1, 1),
  (@NewQId, 'B', N'문화용품', 0, 2),
  (@NewQId, 'C', N'사회 통념', 0, 3),
  (@NewQId, 'D', N'사회의식', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (261, N'AUTO10_EX261_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "책임" trong bài học có nghĩa là gì?', N'책임', N'"책임" (chae-gim) có nghĩa là "Trách nhiệm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'người làm khoa học', 0, 1),
  (@NewQId, 'B', N'khoa học tự nhiên', 0, 2),
  (@NewQId, 'C', N'nhà khoa học', 0, 3),
  (@NewQId, 'D', N'Trách nhiệm', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (261, N'AUTO10_EX261_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trách nhiệm":', N'Trách nhiệm', N'"Trách nhiệm" trong tiếng Hàn viết là "책임".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'과학도', 0, 1),
  (@NewQId, 'B', N'책임', 1, 2),
  (@NewQId, 'C', N'과학자', 0, 3),
  (@NewQId, 'D', N'자연 과학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (262, N'AUTO10_EX262_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화 상품권" trong bài học có nghĩa là gì?', N'문화 상품권', N'"문화 상품권" có nghĩa là "phiếu quà tặng văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phiếu quà tặng văn hóa', 1, 1),
  (@NewQId, 'B', N'phong trào xã hội', 0, 2),
  (@NewQId, 'C', N'đoàn thể xã hội, tổ chức xã hội', 0, 3),
  (@NewQId, 'D', N'xã hội thượng lưu, giới thượng lưu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (262, N'AUTO10_EX262_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "phiếu quà tặng văn hóa":', N'phiếu quà tặng văn hóa', N'"phiếu quà tặng văn hóa" trong tiếng Hàn viết là "문화 상품권".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 운동', 0, 1),
  (@NewQId, 'B', N'상류 사회', 0, 2),
  (@NewQId, 'C', N'문화 상품권', 1, 3),
  (@NewQId, 'D', N'사회단체', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (263, N'AUTO10_EX263_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "초등 교육" trong bài học có nghĩa là gì?', N'초등 교육', N'"초등 교육" có nghĩa là "giáo dục tiểu học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'được nghiên cứu', 0, 1),
  (@NewQId, 'B', N'giáo dục tiểu học', 1, 2),
  (@NewQId, 'C', N'chương trình giảng dạy', 0, 3),
  (@NewQId, 'D', N'nhà triết học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (263, N'AUTO10_EX263_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục tiểu học":', N'giáo dục tiểu học', N'"giáo dục tiểu học" trong tiếng Hàn viết là "초등 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학가', 0, 1),
  (@NewQId, 'B', N'교육 과정', 0, 2),
  (@NewQId, 'C', N'연구되다', 0, 3),
  (@NewQId, 'D', N'초등 교육', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (264, N'AUTO10_EX264_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구" trong bài học có nghĩa là gì?', N'연구', N'"연구" (연ː구) có nghĩa là "sự nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục trung học', 0, 1),
  (@NewQId, 'B', N'đại học nghệ thuật', 0, 2),
  (@NewQId, 'C', N'sự nghiên cứu', 1, 3),
  (@NewQId, 'D', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (264, N'AUTO10_EX264_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự nghiên cứu":', N'sự nghiên cứu', N'"sự nghiên cứu" trong tiếng Hàn viết là "연구".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구', 1, 1),
  (@NewQId, 'B', N'예술제', 0, 2),
  (@NewQId, 'C', N'중등 교육', 0, 3),
  (@NewQId, 'D', N'예술 대학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (265, N'AUTO10_EX265_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "고등 교육" trong bài học có nghĩa là gì?', N'고등 교육', N'"고등 교육" có nghĩa là "giáo dục đại học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phí nghiên cứu', 0, 1),
  (@NewQId, 'B', N'giáo dục đặc thù', 0, 2),
  (@NewQId, 'C', N'trà truyền thống', 0, 3),
  (@NewQId, 'D', N'giáo dục đại học', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (265, N'AUTO10_EX265_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục đại học":', N'giáo dục đại học', N'"giáo dục đại học" trong tiếng Hàn viết là "고등 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전통차', 0, 1),
  (@NewQId, 'B', N'특수 교육', 0, 2),
  (@NewQId, 'C', N'고등 교육', 1, 3),
  (@NewQId, 'D', N'연구비', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (266, N'AUTO10_EX266_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술인" trong bài học có nghĩa là gì?', N'예술인', N'"예술인" (예ː수린) có nghĩa là "người nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'người nghệ thuật', 1, 1),
  (@NewQId, 'B', N'Động từ (Hán Hàn: 通- · 바람이)', 0, 2),
  (@NewQId, 'C', N'Danh từ (Hán Hàn: 政府 · 한국 정부)', 0, 3),
  (@NewQId, 'D', N'의존명사', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (266, N'AUTO10_EX266_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "người nghệ thuật":', N'người nghệ thuật', N'"người nghệ thuật" trong tiếng Hàn viết là "예술인".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술인', 1, 1),
  (@NewQId, 'B', N'정부', 0, 2),
  (@NewQId, 'C', N'뿐', 0, 3),
  (@NewQId, 'D', N'통하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (267, N'AUTO10_EX267_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 변동" trong bài học có nghĩa là gì?', N'사회 변동', N'"사회 변동" có nghĩa là "sự biến động xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa truyền thống', 0, 1),
  (@NewQId, 'B', N'xã hội cộng đồng', 0, 2),
  (@NewQId, 'C', N'sự biến động xã hội', 1, 3),
  (@NewQId, 'D', N'tệ nạn xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (267, N'AUTO10_EX267_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự biến động xã hội":', N'sự biến động xã hội', N'"sự biến động xã hội" trong tiếng Hàn viết là "사회 변동".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전통문화', 0, 1),
  (@NewQId, 'B', N'공동 사회', 0, 2),
  (@NewQId, 'C', N'사회악', 0, 3),
  (@NewQId, 'D', N'사회 변동', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (268, N'AUTO10_EX268_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화생활" trong bài học có nghĩa là gì?', N'문화생활', N'"문화생활" (문화생활) có nghĩa là "đời sống văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đời sống văn hóa', 1, 1),
  (@NewQId, 'B', N'giáo dục gia đình', 0, 2),
  (@NewQId, 'C', N'trung tâm văn hóa', 0, 3),
  (@NewQId, 'D', N'người lưu giữ di sản văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (268, N'AUTO10_EX268_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đời sống văn hóa":', N'đời sống văn hóa', N'"đời sống văn hóa" trong tiếng Hàn viết là "문화생활".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'가정 교육', 0, 1),
  (@NewQId, 'B', N'인간문화재', 0, 2),
  (@NewQId, 'C', N'문화생활', 1, 3),
  (@NewQId, 'D', N'문화 센터', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (269, N'AUTO10_EX269_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "자연환경" trong bài học có nghĩa là gì?', N'자연환경', N'"자연환경" (자연환경) có nghĩa là "môi trường tự nhiên".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tái chế', 0, 1),
  (@NewQId, 'B', N'nhân viên vệ sinh công cộng', 0, 2),
  (@NewQId, 'C', N'môi trường', 0, 3),
  (@NewQId, 'D', N'môi trường tự nhiên', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (269, N'AUTO10_EX269_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "môi trường tự nhiên":', N'môi trường tự nhiên', N'"môi trường tự nhiên" trong tiếng Hàn viết là "자연환경".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경미화원', 0, 1),
  (@NewQId, 'B', N'자연환경', 1, 2),
  (@NewQId, 'C', N'재활용', 0, 3),
  (@NewQId, 'D', N'환경적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (270, N'AUTO10_EX270_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회주의 국가" trong bài học có nghĩa là gì?', N'사회주의 국가', N'"사회주의 국가" có nghĩa là "quốc gia xã hội chủ nghĩa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính pháp lý', 0, 1),
  (@NewQId, 'B', N'xã hội văn minh', 0, 2),
  (@NewQId, 'C', N'quốc gia xã hội chủ nghĩa', 1, 3),
  (@NewQId, 'D', N'xã hội học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (270, N'AUTO10_EX270_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "quốc gia xã hội chủ nghĩa":', N'quốc gia xã hội chủ nghĩa', N'"quốc gia xã hội chủ nghĩa" trong tiếng Hàn viết là "사회주의 국가".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회주의 국가', 1, 1),
  (@NewQId, 'B', N'사회학', 0, 2),
  (@NewQId, 'C', N'법률적', 0, 3),
  (@NewQId, 'D', N'문명사회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (271, N'AUTO10_EX271_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "과학관" trong bài học có nghĩa là gì?', N'과학관', N'"과학관" (과학꽌) có nghĩa là "khu trưng bày khoa học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Kỹ thuật số', 0, 1),
  (@NewQId, 'B', N'khu trưng bày khoa học', 1, 2),
  (@NewQId, 'C', N'Thông tin cá nhân', 0, 3),
  (@NewQId, 'D', N'khoa học xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (271, N'AUTO10_EX271_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "khu trưng bày khoa học":', N'khu trưng bày khoa học', N'"khu trưng bày khoa học" trong tiếng Hàn viết là "과학관".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'개인정보', 0, 1),
  (@NewQId, 'B', N'사회 과학', 0, 2),
  (@NewQId, 'C', N'디지털', 0, 3),
  (@NewQId, 'D', N'과학관', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (272, N'AUTO10_EX272_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화권" trong bài học có nghĩa là gì?', N'문화권', N'"문화권" (문화꿘) có nghĩa là "vùng văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'vùng văn hóa', 1, 1),
  (@NewQId, 'B', N'tính truyền thống', 0, 2),
  (@NewQId, 'C', N'người theo chủ nghĩa xã hội', 0, 3),
  (@NewQId, 'D', N'văn hóa vật chất', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (272, N'AUTO10_EX272_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "vùng văn hóa":', N'vùng văn hóa', N'"vùng văn hóa" trong tiếng Hàn viết là "문화권".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화권', 1, 1),
  (@NewQId, 'B', N'사회주의자', 0, 2),
  (@NewQId, 'C', N'물질문화', 0, 3),
  (@NewQId, 'D', N'전통적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (273, N'AUTO10_EX273_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구하다" trong bài học có nghĩa là gì?', N'연구하다', N'"연구하다" (연ː구하다) có nghĩa là "nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục công', 0, 1),
  (@NewQId, 'B', N'sinh viên cao học, nghiên cứu sinh', 0, 2),
  (@NewQId, 'C', N'nhà nghiên cứu', 0, 3),
  (@NewQId, 'D', N'nghiên cứu', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (273, N'AUTO10_EX273_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nghiên cứu":', N'nghiên cứu', N'"nghiên cứu" trong tiếng Hàn viết là "연구하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'공교육', 0, 1),
  (@NewQId, 'B', N'연구하다', 1, 2),
  (@NewQId, 'C', N'연구진', 0, 3),
  (@NewQId, 'D', N'연구생', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (274, N'AUTO10_EX274_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "언어 예술" trong bài học có nghĩa là gì?', N'언어 예술', N'"언어 예술" có nghĩa là "nghệ thuật ngôn từ".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nghệ thuật ngôn từ', 1, 1),
  (@NewQId, 'B', N'giáo dục tiểu học', 0, 2),
  (@NewQId, 'C', N'thực tập giảng dạy', 0, 3),
  (@NewQId, 'D', N'triết lí nhân sinh', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (274, N'AUTO10_EX274_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nghệ thuật ngôn từ":', N'nghệ thuật ngôn từ', N'"nghệ thuật ngôn từ" trong tiếng Hàn viết là "언어 예술".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'초등 교육', 0, 1),
  (@NewQId, 'B', N'인생철학', 0, 2),
  (@NewQId, 'C', N'언어 예술', 1, 3),
  (@NewQId, 'D', N'교육 실습', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (275, N'AUTO10_EX275_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구자" trong bài học có nghĩa là gì?', N'연구자', N'"연구자" (연ː구자) có nghĩa là "nhà nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục mầm non', 0, 1),
  (@NewQId, 'B', N'nhà nghiên cứu', 1, 2),
  (@NewQId, 'C', N'trà truyền thống', 0, 3),
  (@NewQId, 'D', N'giáo dục đại học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (275, N'AUTO10_EX275_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà nghiên cứu":', N'nhà nghiên cứu', N'"nhà nghiên cứu" trong tiếng Hàn viết là "연구자".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'고등 교육', 0, 1),
  (@NewQId, 'B', N'전통차', 0, 2),
  (@NewQId, 'C', N'유아 교육', 0, 3),
  (@NewQId, 'D', N'연구자', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (276, N'AUTO10_EX276_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "대통령" trong bài học có nghĩa là gì?', N'대통령', N'"대통령" có nghĩa là "Danh từ (Hán Hàn: 大統領 · 을 뽑다)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'được chuyên môn hóa', 0, 1),
  (@NewQId, 'B', N'đội ngũ y bác sỹ', 0, 2),
  (@NewQId, 'C', N'Danh từ (Hán Hàn: 大統領 · 을 뽑다)', 1, 3),
  (@NewQId, 'D', N'Danh từ (Hán Hàn: 過程 · 을 겪다)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (276, N'AUTO10_EX276_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Danh từ (Hán Hàn: 大統領 · 을 뽑다)":', N'Danh từ (Hán Hàn: 大統領 · 을 뽑다)', N'"Danh từ (Hán Hàn: 大統領 · 을 뽑다)" trong tiếng Hàn viết là "대통령".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'대통령', 1, 1),
  (@NewQId, 'B', N'과정', 0, 2),
  (@NewQId, 'C', N'전문화되다', 0, 3),
  (@NewQId, 'D', N'의료진', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (277, N'AUTO10_EX277_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "명문화하다" trong bài học có nghĩa là gì?', N'명문화하다', N'"명문화하다" (명문화하다) có nghĩa là "văn bản hóa, quy định thành văn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự bị mất hiệu lực, sự bị mất tác dụng, sự biến thành văn bản chết', 0, 1),
  (@NewQId, 'B', N'hoạt động từ thiện xã hội', 0, 2),
  (@NewQId, 'C', N'cơ sở văn hóa', 0, 3),
  (@NewQId, 'D', N'văn bản hóa, quy định thành văn', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (277, N'AUTO10_EX277_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "văn bản hóa, quy định thành văn":', N'văn bản hóa, quy định thành văn', N'"văn bản hóa, quy định thành văn" trong tiếng Hàn viết là "명문화하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화 시설', 0, 1),
  (@NewQId, 'B', N'사회봉사', 0, 2),
  (@NewQId, 'C', N'명문화하다', 1, 3),
  (@NewQId, 'D', N'사문화', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (278, N'AUTO10_EX278_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화생활" trong bài học có nghĩa là gì?', N'문화생활', N'"문화생활" (문화생활) có nghĩa là "đời sống văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đời sống văn hóa', 1, 1),
  (@NewQId, 'B', N'người lưu giữ di sản văn hóa', 0, 2),
  (@NewQId, 'C', N'giáo dục gia đình', 0, 3),
  (@NewQId, 'D', N'trung tâm văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (278, N'AUTO10_EX278_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đời sống văn hóa":', N'đời sống văn hóa', N'"đời sống văn hóa" trong tiếng Hàn viết là "문화생활".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화생활', 1, 1),
  (@NewQId, 'B', N'가정 교육', 0, 2),
  (@NewQId, 'C', N'문화 센터', 0, 3),
  (@NewQId, 'D', N'인간문화재', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (279, N'AUTO10_EX279_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "환경 보호" trong bài học có nghĩa là gì?', N'환경 보호', N'"환경 보호" có nghĩa là "bảo vệ môi trường".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Biến đổi khí hậu', 0, 1),
  (@NewQId, 'B', N'Trung hòa carbon', 0, 2),
  (@NewQId, 'C', N'bảo vệ môi trường', 1, 3),
  (@NewQId, 'D', N'môi trường tự nhiên', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (279, N'AUTO10_EX279_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "bảo vệ môi trường":', N'bảo vệ môi trường', N'"bảo vệ môi trường" trong tiếng Hàn viết là "환경 보호".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'기후 변화', 0, 1),
  (@NewQId, 'B', N'탄소 중립', 0, 2),
  (@NewQId, 'C', N'자연환경', 0, 3),
  (@NewQId, 'D', N'환경 보호', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (280, N'AUTO10_EX280_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 현상" trong bài học có nghĩa là gì?', N'사회 현상', N'"사회 현상" có nghĩa là "hiện tượng xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'hiện tượng xã hội', 1, 1),
  (@NewQId, 'B', N'Phúc lợi', 0, 2),
  (@NewQId, 'C', N'di sản văn hoá địa phương', 0, 3),
  (@NewQId, 'D', N'xã hội tiên tiến', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (280, N'AUTO10_EX280_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "hiện tượng xã hội":', N'hiện tượng xã hội', N'"hiện tượng xã hội" trong tiếng Hàn viết là "사회 현상".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'복지', 0, 1),
  (@NewQId, 'B', N'선진 사회', 0, 2),
  (@NewQId, 'C', N'사회 현상', 1, 3),
  (@NewQId, 'D', N'지방 문화재', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (281, N'AUTO10_EX281_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인공지능" trong bài học có nghĩa là gì?', N'인공지능', N'"인공지능" (in-gong-ji-neung) có nghĩa là "Trí tuệ nhân tạo (AI)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'khoa học hóa', 0, 1),
  (@NewQId, 'B', N'Trách nhiệm', 0, 2),
  (@NewQId, 'C', N'Sự tự động hóa', 0, 3),
  (@NewQId, 'D', N'Trí tuệ nhân tạo (AI)', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (281, N'AUTO10_EX281_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trí tuệ nhân tạo (AI)":', N'Trí tuệ nhân tạo (AI)', N'"Trí tuệ nhân tạo (AI)" trong tiếng Hàn viết là "인공지능".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'책임', 0, 1),
  (@NewQId, 'B', N'인공지능', 1, 2),
  (@NewQId, 'C', N'과학화하다', 0, 3),
  (@NewQId, 'D', N'자동화', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (282, N'AUTO10_EX282_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화계" trong bài học có nghĩa là gì?', N'문화계', N'"문화계" (문화계/문화게) có nghĩa là "giới văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội công nghiệp', 0, 1),
  (@NewQId, 'B', N'di sản văn hóa phi vật thể', 0, 2),
  (@NewQId, 'C', N'giới văn hóa', 1, 3),
  (@NewQId, 'D', N'phúc lợi xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (282, N'AUTO10_EX282_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giới văn hóa":', N'giới văn hóa', N'"giới văn hóa" trong tiếng Hàn viết là "문화계".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화계', 1, 1),
  (@NewQId, 'B', N'사회 복지', 0, 2),
  (@NewQId, 'C', N'산업 사회', 0, 3),
  (@NewQId, 'D', N'무형 문화재', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (283, N'AUTO10_EX283_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구원" trong bài học có nghĩa là gì?', N'연구원', N'"연구원" (연ː구원) có nghĩa là "nhà nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục trung học', 0, 1),
  (@NewQId, 'B', N'nhà nghiên cứu', 1, 2),
  (@NewQId, 'C', N'viện nghiên cứu', 0, 3),
  (@NewQId, 'D', N'giáo dục học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (283, N'AUTO10_EX283_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà nghiên cứu":', N'nhà nghiên cứu', N'"nhà nghiên cứu" trong tiếng Hàn viết là "연구원".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구소', 0, 1),
  (@NewQId, 'B', N'교육학', 0, 2),
  (@NewQId, 'C', N'중등 교육', 0, 3),
  (@NewQId, 'D', N'연구원', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (284, N'AUTO10_EX284_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "고등 교육" trong bài học có nghĩa là gì?', N'고등 교육', N'"고등 교육" có nghĩa là "giáo dục đại học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục đại học', 1, 1),
  (@NewQId, 'B', N'Hội nghiên cứu', 0, 2),
  (@NewQId, 'C', N'giáo dục đặc thù', 0, 3),
  (@NewQId, 'D', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (284, N'AUTO10_EX284_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục đại học":', N'giáo dục đại học', N'"giáo dục đại học" trong tiếng Hàn viết là "고등 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'고등 교육', 1, 1),
  (@NewQId, 'B', N'특수 교육', 0, 2),
  (@NewQId, 'C', N'연구 수업', 0, 3),
  (@NewQId, 'D', N'연구회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (285, N'AUTO10_EX285_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인생철학" trong bài học có nghĩa là gì?', N'인생철학', N'"인생철학" (인생철학) có nghĩa là "triết lí nhân sinh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nhà nghiên cứu', 0, 1),
  (@NewQId, 'B', N'giáo dục mầm non', 0, 2),
  (@NewQId, 'C', N'nghiên cứu', 0, 3),
  (@NewQId, 'D', N'triết lí nhân sinh', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (285, N'AUTO10_EX285_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết lí nhân sinh":', N'triết lí nhân sinh', N'"triết lí nhân sinh" trong tiếng Hàn viết là "인생철학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구자', 0, 1),
  (@NewQId, 'B', N'인생철학', 1, 2),
  (@NewQId, 'C', N'연구하다', 0, 3),
  (@NewQId, 'D', N'유아 교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (286, N'AUTO10_EX286_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "위하다" trong bài học có nghĩa là gì?', N'위하다', N'"위하다" có nghĩa là "Động từ (Hán Hàn: 爲- · 가족을)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Động từ (Hán Hàn: 爲- · 가족을)', 1, 1),
  (@NewQId, 'B', N'Phó từ (죄 없이)', 0, 2),
  (@NewQId, 'C', N'Danh từ (Hán Hàn: 時代 · 조선 시대)', 0, 3),
  (@NewQId, 'D', N'Danh từ (Hán Hàn: 地域 · 서울 지역)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (286, N'AUTO10_EX286_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (Hán Hàn: 爲- · 가족을)":', N'Động từ (Hán Hàn: 爲- · 가족을)', N'"Động từ (Hán Hàn: 爲- · 가족을)" trong tiếng Hàn viết là "위하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'없이', 0, 1),
  (@NewQId, 'B', N'지역', 0, 2),
  (@NewQId, 'C', N'위하다', 1, 3),
  (@NewQId, 'D', N'시대', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (287, N'AUTO10_EX287_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "원시 사회" trong bài học có nghĩa là gì?', N'원시 사회', N'"원시 사회" có nghĩa là "xã hội nguyên thủy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa nhân loại học', 0, 1),
  (@NewQId, 'B', N'xã hội nguyên thủy', 1, 2),
  (@NewQId, 'C', N'pháp luật, quy định của pháp luật', 0, 3),
  (@NewQId, 'D', N'giai tầng xã hội, tầng lớp xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (287, N'AUTO10_EX287_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "xã hội nguyên thủy":', N'xã hội nguyên thủy', N'"xã hội nguyên thủy" trong tiếng Hàn viết là "원시 사회".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회 계층', 0, 1),
  (@NewQId, 'B', N'법률', 0, 2),
  (@NewQId, 'C', N'문화 인류학', 0, 3),
  (@NewQId, 'D', N'원시 사회', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (288, N'AUTO10_EX288_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화생활" trong bài học có nghĩa là gì?', N'문화생활', N'"문화생활" (문화생활) có nghĩa là "đời sống văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục gia đình', 0, 1),
  (@NewQId, 'B', N'trung tâm văn hóa', 0, 2),
  (@NewQId, 'C', N'đời sống văn hóa', 1, 3),
  (@NewQId, 'D', N'người lưu giữ di sản văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (288, N'AUTO10_EX288_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đời sống văn hóa":', N'đời sống văn hóa', N'"đời sống văn hóa" trong tiếng Hàn viết là "문화생활".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화생활', 1, 1),
  (@NewQId, 'B', N'인간문화재', 0, 2),
  (@NewQId, 'C', N'가정 교육', 0, 3),
  (@NewQId, 'D', N'문화 센터', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (289, N'AUTO10_EX289_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "탄소 중립" trong bài học có nghĩa là gì?', N'탄소 중립', N'"탄소 중립" (tan-so jung-nip) có nghĩa là "Trung hòa carbon".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'môi trường', 0, 1),
  (@NewQId, 'B', N'nhân viên vệ sinh công cộng', 0, 2),
  (@NewQId, 'C', N'bảo vệ môi trường', 0, 3),
  (@NewQId, 'D', N'Trung hòa carbon', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (289, N'AUTO10_EX289_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trung hòa carbon":', N'Trung hòa carbon', N'"Trung hòa carbon" trong tiếng Hàn viết là "탄소 중립".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'환경 보호', 0, 1),
  (@NewQId, 'B', N'환경미화원', 0, 2),
  (@NewQId, 'C', N'탄소 중립', 1, 3),
  (@NewQId, 'D', N'환경적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (290, N'AUTO10_EX290_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화인" trong bài học có nghĩa là gì?', N'문화인', N'"문화인" (문화인) có nghĩa là "người có văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'người có văn hóa', 1, 1),
  (@NewQId, 'B', N'vẻ đẹp truyền thống', 0, 2),
  (@NewQId, 'C', N'quan niệm thông thường về xã hội', 0, 3),
  (@NewQId, 'D', N'vật phẩm văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (290, N'AUTO10_EX290_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "người có văn hóa":', N'người có văn hóa', N'"người có văn hóa" trong tiếng Hàn viết là "문화인".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화인', 1, 1),
  (@NewQId, 'B', N'사회 통념', 0, 2),
  (@NewQId, 'C', N'문화용품', 0, 3),
  (@NewQId, 'D', N'전통미', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (291, N'AUTO10_EX291_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회화되다" trong bài học có nghĩa là gì?', N'사회화되다', N'"사회화되다" (사회화되다/사훼화뒈다) có nghĩa là "được xã hội hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nghệ thuật tiên phong, nghệ thuật thử nghiệm', 0, 1),
  (@NewQId, 'B', N'người lưu giữ di sản văn hóa', 0, 2),
  (@NewQId, 'C', N'được xã hội hóa', 1, 3),
  (@NewQId, 'D', N'đời sống văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (291, N'AUTO10_EX291_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "được xã hội hóa":', N'được xã hội hóa', N'"được xã hội hóa" trong tiếng Hàn viết là "사회화되다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전위 예술', 0, 1),
  (@NewQId, 'B', N'인간문화재', 0, 2),
  (@NewQId, 'C', N'문화생활', 0, 3),
  (@NewQId, 'D', N'사회화되다', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (18, N'AUTO10_EX18_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "감소하다" trong bài học có nghĩa là gì?', N'감소하다', N'"감소하다" (gam-so-ha-da) có nghĩa là "Giảm xuống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Đạo đức, luân lý', 0, 1),
  (@NewQId, 'B', N'tính phi khoa học', 0, 2),
  (@NewQId, 'C', N'Giảm xuống', 1, 3),
  (@NewQId, 'D', N'tính khoa học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (18, N'AUTO10_EX18_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Giảm xuống":', N'Giảm xuống', N'"Giảm xuống" trong tiếng Hàn viết là "감소하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'감소하다', 1, 1),
  (@NewQId, 'B', N'과학성', 0, 2),
  (@NewQId, 'C', N'윤리', 0, 3),
  (@NewQId, 'D', N'비과학적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (292, N'AUTO10_EX292_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구용" trong bài học có nghĩa là gì?', N'연구용', N'"연구용" (연ː구용) có nghĩa là "sự dùng cho nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự dùng cho nghiên cứu', 1, 1),
  (@NewQId, 'B', N'giáo dục học', 0, 2),
  (@NewQId, 'C', N'tính triết học', 0, 3),
  (@NewQId, 'D', N'nhà nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (292, N'AUTO10_EX292_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự dùng cho nghiên cứu":', N'sự dùng cho nghiên cứu', N'"sự dùng cho nghiên cứu" trong tiếng Hàn viết là "연구용".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교육학', 0, 1),
  (@NewQId, 'B', N'연구원', 0, 2),
  (@NewQId, 'C', N'연구용', 1, 3),
  (@NewQId, 'D', N'철학적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (293, N'AUTO10_EX293_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 변동" trong bài học có nghĩa là gì?', N'사회 변동', N'"사회 변동" có nghĩa là "sự biến động xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa sử, ngành lịch sử văn hóa', 0, 1),
  (@NewQId, 'B', N'con người  trong xã hội, thành viên trong xã hội', 0, 2),
  (@NewQId, 'C', N'bị vô hiệu hóa, bị mất hiệu lực', 0, 3),
  (@NewQId, 'D', N'sự biến động xã hội', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (293, N'AUTO10_EX293_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự biến động xã hội":', N'sự biến động xã hội', N'"sự biến động xã hội" trong tiếng Hàn viết là "사회 변동".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회인', 0, 1),
  (@NewQId, 'B', N'사회 변동', 1, 2),
  (@NewQId, 'C', N'문화사', 0, 3),
  (@NewQId, 'D', N'사문화되다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (294, N'AUTO10_EX294_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제난" trong bài học có nghĩa là gì?', N'경제난', N'"경제난" (경제난) có nghĩa là "vấn nạn kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tăng lên', 0, 1),
  (@NewQId, 'B', N'Giá cả, vật giá', 0, 2),
  (@NewQId, 'C', N'vấn nạn kinh tế', 1, 3),
  (@NewQId, 'D', N'sự hợp tác kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (294, N'AUTO10_EX294_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "vấn nạn kinh tế":', N'vấn nạn kinh tế', N'"vấn nạn kinh tế" trong tiếng Hàn viết là "경제난".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제난', 1, 1),
  (@NewQId, 'B', N'경제 협력', 0, 2),
  (@NewQId, 'C', N'증가하다', 0, 3),
  (@NewQId, 'D', N'물가', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (295, N'AUTO10_EX295_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육 철학" trong bài học có nghĩa là gì?', N'교육 철학', N'"교육 철학" có nghĩa là "triết học sư phạm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục tiểu học', 0, 1),
  (@NewQId, 'B', N'triết học sư phạm', 1, 2),
  (@NewQId, 'C', N'nghệ thuật ngôn từ', 0, 3),
  (@NewQId, 'D', N'thực tập giảng dạy', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (295, N'AUTO10_EX295_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết học sư phạm":', N'triết học sư phạm', N'"triết học sư phạm" trong tiếng Hàn viết là "교육 철학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'언어 예술', 0, 1),
  (@NewQId, 'B', N'교육 실습', 0, 2),
  (@NewQId, 'C', N'초등 교육', 0, 3),
  (@NewQId, 'D', N'교육 철학', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (296, N'AUTO10_EX296_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학" trong bài học có nghĩa là gì?', N'철학', N'"철학" (철학) có nghĩa là "triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học', 1, 1),
  (@NewQId, 'B', N'rượu truyền thống', 0, 2),
  (@NewQId, 'C', N'Hội nghiên cứu', 0, 3),
  (@NewQId, 'D', N'chi phí giáo dục công', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (296, N'AUTO10_EX296_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết học":', N'triết học', N'"triết học" trong tiếng Hàn viết là "철학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학', 1, 1),
  (@NewQId, 'B', N'연구회', 0, 2),
  (@NewQId, 'C', N'공교육비', 0, 3),
  (@NewQId, 'D', N'전통술', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (297, N'AUTO10_EX297_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술 대학" trong bài học có nghĩa là gì?', N'예술 대학', N'"예술 대학" có nghĩa là "đại học nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'việc đánh giá giáo dục', 0, 1),
  (@NewQId, 'B', N'giáo dục đặc thù', 0, 2),
  (@NewQId, 'C', N'triết học phương Đông', 0, 3),
  (@NewQId, 'D', N'đại học nghệ thuật', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (297, N'AUTO10_EX297_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đại học nghệ thuật":', N'đại học nghệ thuật', N'"đại học nghệ thuật" trong tiếng Hàn viết là "예술 대학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교육 평가', 0, 1),
  (@NewQId, 'B', N'예술 대학', 1, 2),
  (@NewQId, 'C', N'동양 철학', 0, 3),
  (@NewQId, 'D', N'특수 교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (298, N'AUTO10_EX298_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화 시설" trong bài học có nghĩa là gì?', N'문화 시설', N'"문화 시설" có nghĩa là "cơ sở văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'cơ sở văn hóa', 1, 1),
  (@NewQId, 'B', N'tính xã hội', 0, 2),
  (@NewQId, 'C', N'sự bị mất hiệu lực, sự bị mất tác dụng, sự biến thành văn bản chết', 0, 3),
  (@NewQId, 'D', N'giới văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (298, N'AUTO10_EX298_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "cơ sở văn hóa":', N'cơ sở văn hóa', N'"cơ sở văn hóa" trong tiếng Hàn viết là "문화 시설".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회성', 0, 1),
  (@NewQId, 'B', N'문화계', 0, 2),
  (@NewQId, 'C', N'문화 시설', 1, 3),
  (@NewQId, 'D', N'사문화', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (299, N'AUTO10_EX299_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육원" trong bài học có nghĩa là gì?', N'교육원', N'"교육원" (교ː유권) có nghĩa là "Trung tâm đào tạo".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (Hán Hàn: 點 · 을 찍다)', 0, 1),
  (@NewQId, 'B', N'Trung tâm đào tạo', 1, 2),
  (@NewQId, 'C', N'vẻ đẹp nghệ thuật', 0, 3),
  (@NewQId, 'D', N'Danh từ (을 누리다)', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (299, N'AUTO10_EX299_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Trung tâm đào tạo":', N'Trung tâm đào tạo', N'"Trung tâm đào tạo" trong tiếng Hàn viết là "교육원".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'삶', 0, 1),
  (@NewQId, 'B', N'예술미', 0, 2),
  (@NewQId, 'C', N'점', 0, 3),
  (@NewQId, 'D', N'교육원', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (300, N'AUTO10_EX300_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "전문화" trong bài học có nghĩa là gì?', N'전문화', N'"전문화" (전문화) có nghĩa là "sự chuyên môn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'의존명사 (percent; 백 퍼센트)', 0, 1),
  (@NewQId, 'B', N'quỹ văn hóa', 0, 2),
  (@NewQId, 'C', N'sự chuyên môn hóa', 1, 3),
  (@NewQId, 'D', N'đoàn nghệ thuật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (300, N'AUTO10_EX300_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự chuyên môn hóa":', N'sự chuyên môn hóa', N'"sự chuyên môn hóa" trong tiếng Hàn viết là "전문화".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전문화', 1, 1),
  (@NewQId, 'B', N'예술단', 0, 2),
  (@NewQId, 'C', N'퍼센트', 0, 3),
  (@NewQId, 'D', N'문화 재단', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (301, N'AUTO10_EX301_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "가정 교육" trong bài học có nghĩa là gì?', N'가정 교육', N'"가정 교육" có nghĩa là "giáo dục gia đình".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'công tác xã hội', 0, 1),
  (@NewQId, 'B', N'chính nghĩa xã hội', 0, 2),
  (@NewQId, 'C', N'xã hội hóa', 0, 3),
  (@NewQId, 'D', N'giáo dục gia đình', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (301, N'AUTO10_EX301_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục gia đình":', N'giáo dục gia đình', N'"giáo dục gia đình" trong tiếng Hàn viết là "가정 교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회화하다', 0, 1),
  (@NewQId, 'B', N'사회 정의', 0, 2),
  (@NewQId, 'C', N'가정 교육', 1, 3),
  (@NewQId, 'D', N'사회사업', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (302, N'AUTO10_EX302_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구용" trong bài học có nghĩa là gì?', N'연구용', N'"연구용" (연ː구용) có nghĩa là "sự dùng cho nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự dùng cho nghiên cứu', 1, 1),
  (@NewQId, 'B', N'trường sư phạm tiểu học', 0, 2),
  (@NewQId, 'C', N'chi phí giáo dục công', 0, 3),
  (@NewQId, 'D', N'chính sách thắt lưng buộc bụng, chính sách thắt chặt tài chính, chính sách cắt giảm', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (302, N'AUTO10_EX302_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự dùng cho nghiên cứu":', N'sự dùng cho nghiên cứu', N'"sự dùng cho nghiên cứu" trong tiếng Hàn viết là "연구용".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구용', 1, 1),
  (@NewQId, 'B', N'공교육비', 0, 2),
  (@NewQId, 'C', N'긴축 정책', 0, 3),
  (@NewQId, 'D', N'교육 대학', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (303, N'AUTO10_EX303_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화비" trong bài học có nghĩa là gì?', N'문화비', N'"문화비" (문화비) có nghĩa là "ngân sách văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa tinh thần', 0, 1),
  (@NewQId, 'B', N'chính sách', 0, 2),
  (@NewQId, 'C', N'ngân sách văn hóa', 1, 3),
  (@NewQId, 'D', N'xã hội hiện đại', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (303, N'AUTO10_EX303_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "ngân sách văn hóa":', N'ngân sách văn hóa', N'"ngân sách văn hóa" trong tiếng Hàn viết là "문화비".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'정신문화', 0, 1),
  (@NewQId, 'B', N'정책', 0, 2),
  (@NewQId, 'C', N'현대 사회', 0, 3),
  (@NewQId, 'D', N'문화비', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (304, N'AUTO10_EX304_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제관" trong bài học có nghĩa là gì?', N'경제관', N'"경제관" (경제관) có nghĩa là "quan điểm kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'quan điểm kinh tế', 1, 1),
  (@NewQId, 'B', N'Giá cả, vật giá', 0, 2),
  (@NewQId, 'C', N'kinh tế kế hoạch', 0, 3),
  (@NewQId, 'D', N'vấn nạn kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (304, N'AUTO10_EX304_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "quan điểm kinh tế":', N'quan điểm kinh tế', N'"quan điểm kinh tế" trong tiếng Hàn viết là "경제관".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'물가', 0, 1),
  (@NewQId, 'B', N'경제난', 0, 2),
  (@NewQId, 'C', N'경제관', 1, 3),
  (@NewQId, 'D', N'계획 경제', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (305, N'AUTO10_EX305_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "철학" trong bài học có nghĩa là gì?', N'철학', N'"철학" (철학) có nghĩa là "triết học".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'nghệ thuật ngôn từ', 0, 1),
  (@NewQId, 'B', N'giáo dục tiểu học', 0, 2),
  (@NewQId, 'C', N'thực tập giảng dạy', 0, 3),
  (@NewQId, 'D', N'triết học', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (305, N'AUTO10_EX305_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "triết học":', N'triết học', N'"triết học" trong tiếng Hàn viết là "철학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'초등 교육', 0, 1),
  (@NewQId, 'B', N'철학', 1, 2),
  (@NewQId, 'C', N'언어 예술', 0, 3),
  (@NewQId, 'D', N'교육 실습', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (306, N'AUTO10_EX306_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술 대학" trong bài học có nghĩa là gì?', N'예술 대학', N'"예술 대학" có nghĩa là "đại học nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giáo dục đặc thù', 0, 1),
  (@NewQId, 'B', N'giáo dục mầm non', 0, 2),
  (@NewQId, 'C', N'đại học nghệ thuật', 1, 3),
  (@NewQId, 'D', N'phí nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (306, N'AUTO10_EX306_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đại học nghệ thuật":', N'đại học nghệ thuật', N'"đại học nghệ thuật" trong tiếng Hàn viết là "예술 대학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술 대학', 1, 1),
  (@NewQId, 'B', N'연구비', 0, 2),
  (@NewQId, 'C', N'특수 교육', 0, 3),
  (@NewQId, 'D', N'유아 교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (307, N'AUTO10_EX307_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구소" trong bài học có nghĩa là gì?', N'연구소', N'"연구소" (연ː구소) có nghĩa là "viện nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết học phương Đông', 0, 1),
  (@NewQId, 'B', N'viện nghiên cứu', 1, 2),
  (@NewQId, 'C', N'giáo dục trung học', 0, 3),
  (@NewQId, 'D', N'việc đánh giá giáo dục', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (307, N'AUTO10_EX307_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "viện nghiên cứu":', N'viện nghiên cứu', N'"viện nghiên cứu" trong tiếng Hàn viết là "연구소".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'중등 교육', 0, 1),
  (@NewQId, 'B', N'교육 평가', 0, 2),
  (@NewQId, 'C', N'동양 철학', 0, 3),
  (@NewQId, 'D', N'연구소', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (308, N'AUTO10_EX308_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사문화하다" trong bài học có nghĩa là gì?', N'사문화하다', N'"사문화하다" (사ː문화하다) có nghĩa là "vô hiệu hóa, làm mất hiệu lực".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'vô hiệu hóa, làm mất hiệu lực', 1, 1),
  (@NewQId, 'B', N'phiếu quà tặng văn hóa', 0, 2),
  (@NewQId, 'C', N'văn hóa nhân loại học', 0, 3),
  (@NewQId, 'D', N'bộ mặt xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (308, N'AUTO10_EX308_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "vô hiệu hóa, làm mất hiệu lực":', N'vô hiệu hóa, làm mất hiệu lực', N'"vô hiệu hóa, làm mất hiệu lực" trong tiếng Hàn viết là "사문화하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사문화하다', 1, 1),
  (@NewQId, 'B', N'문화 인류학', 0, 2),
  (@NewQId, 'C', N'사회상', 0, 3),
  (@NewQId, 'D', N'문화 상품권', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (309, N'AUTO10_EX309_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "통하다" trong bài học có nghĩa là gì?', N'통하다', N'"통하다" có nghĩa là "Động từ (Hán Hàn: 通- · 바람이)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (Hán Hàn: 政府 · 한국 정부)', 0, 1),
  (@NewQId, 'B', N'의존명사', 0, 2),
  (@NewQId, 'C', N'văn hóa ngoại lai', 0, 3),
  (@NewQId, 'D', N'Động từ (Hán Hàn: 通- · 바람이)', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (309, N'AUTO10_EX309_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (Hán Hàn: 通- · 바람이)":', N'Động từ (Hán Hàn: 通- · 바람이)', N'"Động từ (Hán Hàn: 通- · 바람이)" trong tiếng Hàn viết là "통하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'정부', 0, 1),
  (@NewQId, 'B', N'통하다', 1, 2),
  (@NewQId, 'C', N'외래문화', 0, 3),
  (@NewQId, 'D', N'뿐', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (310, N'AUTO10_EX310_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "이러하다" trong bài học có nghĩa là gì?', N'이러하다', N'"이러하다" có nghĩa là "Tính từ".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Tính từ', 1, 1),
  (@NewQId, 'B', N'Danh từ (Hán Hàn: 過程 · 을 겪다)', 0, 2),
  (@NewQId, 'C', N'người nghệ thuật', 0, 3),
  (@NewQId, 'D', N'văn hóa đại chúng', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (310, N'AUTO10_EX310_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Tính từ":', N'Tính từ', N'"Tính từ" trong tiếng Hàn viết là "이러하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'과정', 0, 1),
  (@NewQId, 'B', N'대중문화', 0, 2),
  (@NewQId, 'C', N'이러하다', 1, 3),
  (@NewQId, 'D', N'예술인', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (311, N'AUTO10_EX311_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "교육하다" trong bài học có nghĩa là gì?', N'교육하다', N'"교육하다" (교ː유카다) có nghĩa là "giáo dục, dạy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'luật giáo dục', 0, 1),
  (@NewQId, 'B', N'giáo dục, dạy', 1, 2),
  (@NewQId, 'C', N'nhiệt huyết giáo dục', 0, 3),
  (@NewQId, 'D', N'giáo dục giới tính', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (311, N'AUTO10_EX311_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "giáo dục, dạy":', N'giáo dục, dạy', N'"giáo dục, dạy" trong tiếng Hàn viết là "교육하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'성교육', 0, 1),
  (@NewQId, 'B', N'교육열', 0, 2),
  (@NewQId, 'C', N'교육법', 0, 3),
  (@NewQId, 'D', N'교육하다', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (312, N'AUTO10_EX312_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "전통주" trong bài học có nghĩa là gì?', N'전통주', N'"전통주" (전통주) có nghĩa là "rượu truyền thống".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'triết lí nhân sinh', 0, 1),
  (@NewQId, 'B', N'được nghiên cứu', 0, 2),
  (@NewQId, 'C', N'rượu truyền thống', 1, 3),
  (@NewQId, 'D', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (312, N'AUTO10_EX312_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "rượu truyền thống":', N'rượu truyền thống', N'"rượu truyền thống" trong tiếng Hàn viết là "전통주".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전통주', 1, 1),
  (@NewQId, 'B', N'예술제', 0, 2),
  (@NewQId, 'C', N'인생철학', 0, 3),
  (@NewQId, 'D', N'연구되다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (313, N'AUTO10_EX313_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회 문제" trong bài học có nghĩa là gì?', N'사회 문제', N'"사회 문제" có nghĩa là "vấn đề xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'xã hội cộng đồng', 0, 1),
  (@NewQId, 'B', N'tính chính sách', 0, 2),
  (@NewQId, 'C', N'tệ nạn xã hội', 0, 3),
  (@NewQId, 'D', N'vấn đề xã hội', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (313, N'AUTO10_EX313_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "vấn đề xã hội":', N'vấn đề xã hội', N'"vấn đề xã hội" trong tiếng Hàn viết là "사회 문제".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회악', 0, 1),
  (@NewQId, 'B', N'정책적', 0, 2),
  (@NewQId, 'C', N'사회 문제', 1, 3),
  (@NewQId, 'D', N'공동 사회', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (314, N'AUTO10_EX314_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제관" trong bài học có nghĩa là gì?', N'경제관', N'"경제관" (경제관) có nghĩa là "quan điểm kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'quan điểm kinh tế', 1, 1),
  (@NewQId, 'B', N'vấn nạn kinh tế', 0, 2),
  (@NewQId, 'C', N'Tăng lên', 0, 3),
  (@NewQId, 'D', N'sự hợp tác kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (314, N'AUTO10_EX314_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "quan điểm kinh tế":', N'quan điểm kinh tế', N'"quan điểm kinh tế" trong tiếng Hàn viết là "경제관".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제관', 1, 1),
  (@NewQId, 'B', N'증가하다', 0, 2),
  (@NewQId, 'C', N'경제 협력', 0, 3),
  (@NewQId, 'D', N'경제난', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (315, N'AUTO10_EX315_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구진" trong bài học có nghĩa là gì?', N'연구진', N'"연구진" (연ː구진) có nghĩa là "nhà nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Giải quyết', 0, 1),
  (@NewQId, 'B', N'triết học sư phạm', 0, 2),
  (@NewQId, 'C', N'nhà nghiên cứu', 1, 3),
  (@NewQId, 'D', N'phòng nghiên cứu', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (315, N'AUTO10_EX315_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nhà nghiên cứu":', N'nhà nghiên cứu', N'"nhà nghiên cứu" trong tiếng Hàn viết là "연구진".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'해결하다', 0, 1),
  (@NewQId, 'B', N'교육 철학', 0, 2),
  (@NewQId, 'C', N'연구실', 0, 3),
  (@NewQId, 'D', N'연구진', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (316, N'AUTO10_EX316_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구생" trong bài học có nghĩa là gì?', N'연구생', N'"연구생" (연ː구생) có nghĩa là "sinh viên cao học, nghiên cứu sinh".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sinh viên cao học, nghiên cứu sinh', 1, 1),
  (@NewQId, 'B', N'trà truyền thống', 0, 2),
  (@NewQId, 'C', N'sách khoa học', 0, 3),
  (@NewQId, 'D', N'nhà triết học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (316, N'AUTO10_EX316_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sinh viên cao học, nghiên cứu sinh":', N'sinh viên cao học, nghiên cứu sinh', N'"sinh viên cao học, nghiên cứu sinh" trong tiếng Hàn viết là "연구생".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전통차', 0, 1),
  (@NewQId, 'B', N'철학가', 0, 2),
  (@NewQId, 'C', N'연구생', 1, 3),
  (@NewQId, 'D', N'과학책', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (317, N'AUTO10_EX317_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술제" trong bài học có nghĩa là gì?', N'예술제', N'"예술제" (예ː술쩨) có nghĩa là "liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'viện nghiên cứu', 0, 1),
  (@NewQId, 'B', N'triết gia', 0, 2),
  (@NewQId, 'C', N'giáo dục trung học', 0, 3),
  (@NewQId, 'D', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (317, N'AUTO10_EX317_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật":', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', N'"liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật" trong tiếng Hàn viết là "예술제".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'철학자', 0, 1),
  (@NewQId, 'B', N'예술제', 1, 2),
  (@NewQId, 'C', N'연구소', 0, 3),
  (@NewQId, 'D', N'중등 교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (318, N'AUTO10_EX318_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "원시 사회" trong bài học có nghĩa là gì?', N'원시 사회', N'"원시 사회" có nghĩa là "xã hội nguyên thủy".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phúc lợi xã hội', 0, 1),
  (@NewQId, 'B', N'bảo hiểm xã hội', 0, 2),
  (@NewQId, 'C', N'xã hội nguyên thủy', 1, 3),
  (@NewQId, 'D', N'sự đảm bảo xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (318, N'AUTO10_EX318_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "xã hội nguyên thủy":', N'xã hội nguyên thủy', N'"xã hội nguyên thủy" trong tiếng Hàn viết là "원시 사회".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'원시 사회', 1, 1),
  (@NewQId, 'B', N'사회 보장', 0, 2),
  (@NewQId, 'C', N'사회 복지', 0, 3),
  (@NewQId, 'D', N'사회 보험', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (319, N'AUTO10_EX319_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사교육" trong bài học có nghĩa là gì?', N'사교육', N'"사교육" (사교육) có nghĩa là "sự dạy tư, sự dạy thêm".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Động từ (Hán Hàn: 爲- · 가족을)', 0, 1),
  (@NewQId, 'B', N'sự dạy tư, sự dạy thêm', 1, 2),
  (@NewQId, 'C', N'tính nghệ thuật', 0, 3),
  (@NewQId, 'D', N'tác phẩm nghệ thuật', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (319, N'AUTO10_EX319_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự dạy tư, sự dạy thêm":', N'sự dạy tư, sự dạy thêm', N'"sự dạy tư, sự dạy thêm" trong tiếng Hàn viết là "사교육".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술성', 0, 1),
  (@NewQId, 'B', N'예술품', 0, 2),
  (@NewQId, 'C', N'위하다', 0, 3),
  (@NewQId, 'D', N'사교육', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (320, N'AUTO10_EX320_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "대하다" trong bài học có nghĩa là gì?', N'대하다', N'"대하다" có nghĩa là "Động từ (Hán Hàn: 對- · 얼굴을)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Động từ (Hán Hàn: 對- · 얼굴을)', 1, 1),
  (@NewQId, 'B', N'người đi làm', 0, 2),
  (@NewQId, 'C', N'Danh từ (Hán Hàn: 人間 · 인간 사회)', 0, 3),
  (@NewQId, 'D', N'의존명사 (갈 데(장소))', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (320, N'AUTO10_EX320_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (Hán Hàn: 對- · 얼굴을)":', N'Động từ (Hán Hàn: 對- · 얼굴을)', N'"Động từ (Hán Hàn: 對- · 얼굴을)" trong tiếng Hàn viết là "대하다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'대하다', 1, 1),
  (@NewQId, 'B', N'인간', 0, 2),
  (@NewQId, 'C', N'데', 0, 3),
  (@NewQId, 'D', N'직장인', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (321, N'AUTO10_EX321_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "기술직" trong bài học có nghĩa là gì?', N'기술직', N'"기술직" (기술직) có nghĩa là "nghề kỹ thuật, việc kỹ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đời sống xã hội', 0, 1),
  (@NewQId, 'B', N'hoạt động kinh tế', 0, 2),
  (@NewQId, 'C', N'khả năng kỹ thuật, năng lực kỹ thuật', 0, 3),
  (@NewQId, 'D', N'nghề kỹ thuật, việc kỹ thuật', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (321, N'AUTO10_EX321_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "nghề kỹ thuật, việc kỹ thuật":', N'nghề kỹ thuật, việc kỹ thuật', N'"nghề kỹ thuật, việc kỹ thuật" trong tiếng Hàn viết là "기술직".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회생활', 0, 1),
  (@NewQId, 'B', N'기술직', 1, 2),
  (@NewQId, 'C', N'기술력', 0, 3),
  (@NewQId, 'D', N'경제 활동', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (322, N'AUTO10_EX322_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "인문 과학" trong bài học có nghĩa là gì?', N'인문 과학', N'"인문 과학" có nghĩa là "khoa học nhân văn".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'khoa học nhân văn', 1, 1),
  (@NewQId, 'B', N'nhà nghiên cứu', 0, 2),
  (@NewQId, 'C', N'Mang tính phản biện', 0, 3),
  (@NewQId, 'D', N'tính triết học', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (322, N'AUTO10_EX322_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "khoa học nhân văn":', N'khoa học nhân văn', N'"khoa học nhân văn" trong tiếng Hàn viết là "인문 과학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구자', 0, 1),
  (@NewQId, 'B', N'철학적', 0, 2),
  (@NewQId, 'C', N'인문 과학', 1, 3),
  (@NewQId, 'D', N'비판적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (323, N'AUTO10_EX323_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회주의" trong bài học có nghĩa là gì?', N'사회주의', N'"사회주의" (사회주의/사훼주이) có nghĩa là "chủ nghĩa xã hội".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'di sản văn hóa', 0, 1),
  (@NewQId, 'B', N'chủ nghĩa xã hội', 1, 2),
  (@NewQId, 'C', N'quan niệm thông thường về xã hội', 0, 3),
  (@NewQId, 'D', N'trang xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (323, N'AUTO10_EX323_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "chủ nghĩa xã hội":', N'chủ nghĩa xã hội', N'"chủ nghĩa xã hội" trong tiếng Hàn viết là "사회주의".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회면', 0, 1),
  (@NewQId, 'B', N'사회 통념', 0, 2),
  (@NewQId, 'C', N'문화유산', 0, 3),
  (@NewQId, 'D', N'사회주의', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (324, N'AUTO10_EX324_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제력" trong bài học có nghĩa là gì?', N'경제력', N'"경제력" (경제력) có nghĩa là "năng lực kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'kinh tế học', 0, 1),
  (@NewQId, 'B', N'chính sách bế quan tỏa cảng, chính sách đóng cửa nền kinh tế', 0, 2),
  (@NewQId, 'C', N'năng lực kinh tế', 1, 3),
  (@NewQId, 'D', N'tính kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (324, N'AUTO10_EX324_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "năng lực kinh tế":', N'năng lực kinh tế', N'"năng lực kinh tế" trong tiếng Hàn viết là "경제력".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제력', 1, 1),
  (@NewQId, 'B', N'경제성', 0, 2),
  (@NewQId, 'C', N'경제학', 0, 3),
  (@NewQId, 'D', N'쇄국 정책', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (325, N'AUTO10_EX325_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "예술 대학" trong bài học có nghĩa là gì?', N'예술 대학', N'"예술 대학" có nghĩa là "đại học nghệ thuật".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'sự giáo dục sớm', 0, 1),
  (@NewQId, 'B', N'giáo dục đặc thù', 0, 2),
  (@NewQId, 'C', N'mục tiêu giáo dục', 0, 3),
  (@NewQId, 'D', N'đại học nghệ thuật', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (325, N'AUTO10_EX325_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "đại học nghệ thuật":', N'đại học nghệ thuật', N'"đại học nghệ thuật" trong tiếng Hàn viết là "예술 대학".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'교육 목표', 0, 1),
  (@NewQId, 'B', N'특수 교육', 0, 2),
  (@NewQId, 'C', N'예술 대학', 1, 3),
  (@NewQId, 'D', N'조기 교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (326, N'AUTO10_EX326_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구소" trong bài học có nghĩa là gì?', N'연구소', N'"연구소" (연ː구소) có nghĩa là "viện nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'viện nghiên cứu', 1, 1),
  (@NewQId, 'B', N'giáo dục trung học', 0, 2),
  (@NewQId, 'C', N'việc đánh giá giáo dục', 0, 3),
  (@NewQId, 'D', N'triết học phương Đông', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (326, N'AUTO10_EX326_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "viện nghiên cứu":', N'viện nghiên cứu', N'"viện nghiên cứu" trong tiếng Hàn viết là "연구소".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구소', 1, 1),
  (@NewQId, 'B', N'교육 평가', 0, 2),
  (@NewQId, 'C', N'동양 철학', 0, 3),
  (@NewQId, 'D', N'중등 교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (327, N'AUTO10_EX327_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구" trong bài học có nghĩa là gì?', N'연구', N'"연구" (연ː구) có nghĩa là "sự nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'liên hoan nghệ thuật, lễ hội nghệ thuật, buổi công diễn nghệ thuật', 0, 1),
  (@NewQId, 'B', N'lớp học về phương pháp nghiên cứu giảng dạy', 0, 2),
  (@NewQId, 'C', N'sự nghiên cứu', 1, 3),
  (@NewQId, 'D', N'triết gia', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (327, N'AUTO10_EX327_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "sự nghiên cứu":', N'sự nghiên cứu', N'"sự nghiên cứu" trong tiếng Hàn viết là "연구".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술제', 0, 1),
  (@NewQId, 'B', N'연구 수업', 0, 2),
  (@NewQId, 'C', N'철학자', 0, 3),
  (@NewQId, 'D', N'연구', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (328, N'AUTO10_EX328_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "외래문화" trong bài học có nghĩa là gì?', N'외래문화', N'"외래문화" (외ː래문화/웨ː래문화) có nghĩa là "văn hóa ngoại lai".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'văn hóa ngoại lai', 1, 1),
  (@NewQId, 'B', N'xã hội cộng đồng', 0, 2),
  (@NewQId, 'C', N'tính chính sách', 0, 3),
  (@NewQId, 'D', N'tệ nạn xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (328, N'AUTO10_EX328_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "văn hóa ngoại lai":', N'văn hóa ngoại lai', N'"văn hóa ngoại lai" trong tiếng Hàn viết là "외래문화".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'공동 사회', 0, 1),
  (@NewQId, 'B', N'사회악', 0, 2),
  (@NewQId, 'C', N'외래문화', 1, 3),
  (@NewQId, 'D', N'정책적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (329, N'AUTO10_EX329_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "점" trong bài học có nghĩa là gì?', N'점', N'"점" có nghĩa là "Danh từ (Hán Hàn: 點 · 을 찍다)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'Danh từ (을 누리다)', 0, 1),
  (@NewQId, 'B', N'vẻ đẹp nghệ thuật', 0, 2),
  (@NewQId, 'C', N'ngành y', 0, 3),
  (@NewQId, 'D', N'Danh từ (Hán Hàn: 點 · 을 찍다)', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (329, N'AUTO10_EX329_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Danh từ (Hán Hàn: 點 · 을 찍다)":', N'Danh từ (Hán Hàn: 點 · 을 찍다)', N'"Danh từ (Hán Hàn: 點 · 을 찍다)" trong tiếng Hàn viết là "점".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'예술미', 0, 1),
  (@NewQId, 'B', N'점', 1, 2),
  (@NewQId, 'C', N'삶', 0, 3),
  (@NewQId, 'D', N'의료계', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (330, N'AUTO10_EX330_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "따르다" trong bài học có nghĩa là gì?', N'따르다', N'"따르다" có nghĩa là "Động từ (뒤를 ~)".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'giới nghệ sỹ', 0, 1),
  (@NewQId, 'B', N'Động từ (Hán Hàn: 依-)', 0, 2),
  (@NewQId, 'C', N'Động từ (뒤를 ~)', 1, 3),
  (@NewQId, 'D', N'văn hóa', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (330, N'AUTO10_EX330_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "Động từ (뒤를 ~)":', N'Động từ (뒤를 ~)', N'"Động từ (뒤를 ~)" trong tiếng Hàn viết là "따르다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'따르다', 1, 1),
  (@NewQId, 'B', N'문화적', 0, 2),
  (@NewQId, 'C', N'예술계', 0, 3),
  (@NewQId, 'D', N'의하다', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (331, N'AUTO10_EX331_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "문화 센터" trong bài học có nghĩa là gì?', N'문화 센터', N'"문화 센터" có nghĩa là "trung tâm văn hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'đời sống văn hóa', 0, 1),
  (@NewQId, 'B', N'trung tâm văn hóa', 1, 2),
  (@NewQId, 'C', N'công tác xã hội', 0, 3),
  (@NewQId, 'D', N'chính nghĩa xã hội', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (331, N'AUTO10_EX331_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "trung tâm văn hóa":', N'trung tâm văn hóa', N'"trung tâm văn hóa" trong tiếng Hàn viết là "문화 센터".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'사회사업', 0, 1),
  (@NewQId, 'B', N'사회 정의', 0, 2),
  (@NewQId, 'C', N'문화생활', 0, 3),
  (@NewQId, 'D', N'문화 센터', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (332, N'AUTO10_EX332_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "연구실" trong bài học có nghĩa là gì?', N'연구실', N'"연구실" (연ː구실) có nghĩa là "phòng nghiên cứu".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'phòng nghiên cứu', 1, 1),
  (@NewQId, 'B', N'giáo dục tiểu học', 0, 2),
  (@NewQId, 'C', N'thực tập giảng dạy', 0, 3),
  (@NewQId, 'D', N'nghệ thuật ngôn từ', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (332, N'AUTO10_EX332_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "phòng nghiên cứu":', N'phòng nghiên cứu', N'"phòng nghiên cứu" trong tiếng Hàn viết là "연구실".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'연구실', 1, 1),
  (@NewQId, 'B', N'교육 실습', 0, 2),
  (@NewQId, 'C', N'언어 예술', 0, 3),
  (@NewQId, 'D', N'초등 교육', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (333, N'AUTO10_EX333_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "법률적" trong bài học có nghĩa là gì?', N'법률적', N'"법률적" (범뉼쩍) có nghĩa là "tính pháp lý".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'ban văn hóa', 0, 1),
  (@NewQId, 'B', N'tính xã hội', 0, 2),
  (@NewQId, 'C', N'xã hội phong kiến', 0, 3),
  (@NewQId, 'D', N'tính pháp lý', 1, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (333, N'AUTO10_EX333_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tính pháp lý":', N'tính pháp lý', N'"tính pháp lý" trong tiếng Hàn viết là "법률적".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'문화부', 0, 1),
  (@NewQId, 'B', N'법률적', 1, 2),
  (@NewQId, 'C', N'봉건 사회', 0, 3),
  (@NewQId, 'D', N'사회적', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (334, N'AUTO10_EX334_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "경제성" trong bài học có nghĩa là gì?', N'경제성', N'"경제성" (경제썽) có nghĩa là "tính kinh tế".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'tính kinh tế', 1, 1),
  (@NewQId, 'B', N'năng lực kinh tế', 0, 2),
  (@NewQId, 'C', N'chính sách bế quan tỏa cảng, chính sách đóng cửa nền kinh tế', 0, 3),
  (@NewQId, 'D', N'tỷ lệ tăng trưởng kinh tế', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (334, N'AUTO10_EX334_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "tính kinh tế":', N'tính kinh tế', N'"tính kinh tế" trong tiếng Hàn viết là "경제성".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'경제력', 0, 1),
  (@NewQId, 'B', N'경제 성장률', 0, 2),
  (@NewQId, 'C', N'경제성', 1, 3),
  (@NewQId, 'D', N'쇄국 정책', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (335, N'AUTO10_EX335_Q9_0', 'multiple_choice', N'Từ tiếng Hàn "사회화되다" trong bài học có nghĩa là gì?', N'사회화되다', N'"사회화되다" (사회화되다/사훼화뒈다) có nghĩa là "được xã hội hóa".', 10, 9, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'kỹ thuật mới', 0, 1),
  (@NewQId, 'B', N'được xã hội hóa', 1, 2),
  (@NewQId, 'C', N'kỹ sư, kỹ thuật viên', 0, 3),
  (@NewQId, 'D', N'nghệ thuật tiên phong, nghệ thuật thử nghiệm', 0, 4);

INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)
VALUES (335, N'AUTO10_EX335_Q10_1', 'multiple_choice', N'Chọn từ tiếng Hàn đúng với nghĩa "được xã hội hóa":', N'được xã hội hóa', N'"được xã hội hóa" trong tiếng Hàn viết là "사회화되다".', 10, 10, 'Published');
SET @NewQId = SCOPE_IDENTITY();
INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder)
VALUES
  (@NewQId, 'A', N'전위 예술', 0, 1),
  (@NewQId, 'B', N'기술자', 0, 2),
  (@NewQId, 'C', N'신기술', 0, 3),
  (@NewQId, 'D', N'사회화되다', 1, 4);
COMMIT TRANSACTION;