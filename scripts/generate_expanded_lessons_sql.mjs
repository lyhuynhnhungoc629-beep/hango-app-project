/**
 * Tạo file SQL scripts/sql/expand_lessons_all_stages.sql
 * Mở rộng số lượng buổi học cho các chặng 2–7 theo cấu trúc tương đương Nhai TOPIK:
 *   - Chặng 1 (Hangeul): 9 buổi (giữ nguyên)
 *   - Chặng 2 (Sơ cấp 1): 65 buổi
 *   - Chặng 3 (Sơ cấp 2): 60 buổi
 *   - Chặng 4 (Trung cấp 1): 55 buổi
 *   - Chặng 5 (Trung cấp 2): 55 buổi
 *   - Chặng 6 (Cao cấp 1): 45 buổi
 *   - Chặng 7 (Cao cấp 2): 45 buổi
 * Kèm đầy đủ LessonActivities, LessonSections, Exercises, Questions, QuestionOptions & LessonCompletionRules.
 */

import fs from 'fs'
import path from 'path'

const STAGE_TARGETS = [
  {
    stageOrder: 2,
    codePrefix: 'ST2',
    targetLessons: 65,
    topik: 'TOPIK I',
    themes: [
      'Chào hỏi và giới thiệu bản thân',
      'Số đếm thuần Hàn và Hán-Hàn',
      'Đồ vật trong lớp học & sinh hoạt',
      'Thời gian, thứ ngày tháng',
      'Gia đình và người thân',
      'Mua sắm và hỏi giá cả',
      'Đặt món tại nhà hàng',
      'Phương tiện giao thông & hỏi đường',
      'Thời tiết và bốn mùa',
      'Sở thích và hoạt động cuối tuần',
    ],
    sampleQuiz: [
      {
        ko: '안녕하세요',
        prompt: 'Câu chào "안녕하세요" được dùng trong tình huống nào?',
        opts: ['Chào hỏi lịch sự thông thường', 'Tạm biệt khi ra về', 'Xin lỗi người khác', 'Cảm ơn trang trọng'],
        correct: 0,
        exp: '안녕하세요 là câu chào lịch sự phổ biến nhất trong tiếng Hàn.',
      },
      {
        ko: '감사합니다',
        prompt: '"감사합니다" có nghĩa tiếng Việt là gì?',
        opts: ['Xin lỗi', 'Cảm ơn', 'Tạm biệt', 'Không có gì'],
        correct: 1,
        exp: '감사합니다 nghĩa là Xin cảm ơn (trang trọng).',
      },
      {
        ko: '얼마예요?',
        prompt: 'Khi đi mua sắm, câu "이거 얼마예요?" dùng để hỏi gì?',
        opts: ['Cái này ở đâu?', 'Cái này là gì?', 'Cái này bao nhiêu tiền?', 'Mấy giờ rồi?'],
        correct: 2,
        exp: '얼마예요? dùng để hỏi giá tiền.',
      },
      {
        ko: '-아/어서',
        prompt: 'Điền đuôi câu nguyên nhân đúng: "비가 (오다) ___ 집에 있어요."',
        opts: ['와서', '오고', '오면', '오지만'],
        correct: 0,
        exp: '오다 + -아서 -> 와서 (Vì trời mưa nên...).',
      },
    ],
  },
  {
    stageOrder: 3,
    codePrefix: 'ST3',
    targetLessons: 60,
    topik: 'TOPIK I',
    themes: [
      'Cuộc hẹn và kế hoạch tương lai',
      'Sức khỏe và đi khám bệnh',
      'Bưu điện, ngân hàng & dịch vụ',
      'Trang phục và mô tả ngoại hình',
      'Nhà cửa và tìm phòng trọ',
      'Du lịch Hàn Quốc & đặt vé',
      'Giao tiếp qua điện thoại',
      'Thói quen và kinh nghiệm bản thân',
      'Lễ hội và văn hóa đời sống',
      'Tổng hợp từ vựng & ngữ pháp TOPIK I',
    ],
    sampleQuiz: [
      {
        ko: '약속',
        prompt: 'Từ Hán-Hàn "약속 (約束)" có nghĩa là gì?',
        opts: ['Cuộc hẹn, lời hứa', 'Bệnh viện', 'Nhà ga', 'Kỳ nghỉ'],
        correct: 0,
        exp: '약속 (Ước thúc) nghĩa là cuộc hẹn hoặc lời hứa.',
      },
      {
        ko: '-(으)ㄹ 거예요',
        prompt: 'Câu "내일 친구를 만날 거예요" diễn tả điều gì?',
        opts: ['Hành động đã qua', 'Dự định sẽ làm vào ngày mai', 'Sự cấm đoán', 'Lời khuyên'],
        correct: 1,
        exp: '-(으)ㄹ 거예요 diễn tả dự định hoặc kế hoạch trong tương lai.',
      },
      {
        ko: '교통',
        prompt: 'Từ "대중교통" chỉ điều gì?',
        opts: ['Giao thông công cộng', 'Siêu thị lớn', 'Bưu điện trung tâm', 'Phòng khám'],
        correct: 0,
        exp: '대중교통 là phương tiện giao thông công cộng.',
      },
      {
        ko: '준비하다',
        prompt: '"시험을 준비하고 있어요" nghĩa là gì?',
        opts: ['Tôi đã thi xong rồi', 'Tôi đang chuẩn bị cho kỳ thi', 'Tôi không đi thi', 'Tôi thích môn này'],
        correct: 1,
        exp: '준비하다 nghĩa là chuẩn bị.',
      },
    ],
  },
  {
    stageOrder: 4,
    codePrefix: 'ST4',
    targetLessons: 55,
    topik: 'TOPIK II',
    themes: [
      'Môi trường công sở & đồng nghiệp',
      'Kinh tế tiêu dùng & thói quen chi tiêu',
      'Bảo vệ môi trường & tái chế',
      'Sức khỏe tinh thần & lối sống',
      'Giáo dục và phương pháp học tập',
      'Công nghệ số & mạng xã hội',
      'Văn hóa truyền thống & hiện đại',
      'Tin tức thời sự ngắn',
      'Kỹ năng viết câu 51–52 TOPIK II',
      'Ôn tập đọc hiểu trung cấp',
    ],
    sampleQuiz: [
      {
        ko: '경제',
        prompt: 'Từ Hán-Hàn "경제 (經濟)" có nghĩa là gì?',
        opts: ['Kinh tế', 'Chính trị', 'Giáo dục', 'Văn hóa'],
        correct: 0,
        exp: '경제 (經濟) là Kinh tế.',
      },
      {
        ko: '환경',
        prompt: '"환경 보호" có nghĩa là gì?',
        opts: ['Phát triển công nghệ', 'Bảo vệ môi trường', 'Tăng trưởng dân số', 'Giao lưu văn hóa'],
        correct: 1,
        exp: '환경 보호 nghĩa là bảo vệ môi trường.',
      },
      {
        ko: '-(으)므로',
        prompt: 'Cấu trúc "-(으)므로" thường dùng trong văn phong nào?',
        opts: ['Văn nói thân mật', 'Văn viết trang trọng / thông báo', 'Câu cảm thán', 'Khẩu ngữ vùng miền'],
        correct: 1,
        exp: '-(으)므로 dùng trong văn viết trang trọng, học thuật hoặc thông báo.',
      },
      {
        ko: '-는 반면에',
        prompt: 'Cấu trúc "-는 반면에" có chức năng gì trong câu?',
        opts: ['Liệt kê nguyên nhân', 'Đối chiếu hai mặt trái ngược', 'Giả định điều kiện', 'Trích dẫn gián tiếp'],
        correct: 1,
        exp: '-는 반면에 nghĩa là "Ngược lại / trong khi đó", dùng để đối chiếu.',
      },
    ],
  },
  {
    stageOrder: 5,
    codePrefix: 'ST5',
    targetLessons: 55,
    topik: 'TOPIK II',
    themes: [
      'Phân tích biểu đồ & số liệu (Câu 53)',
      'Xu hướng xã hội & gia đình 1 người',
      'Thị trường lao động & việc làm',
      'Truyền thông đại chúng & báo chí',
      'Khoa học đời sống & y tế',
      'Thể thao, giải trí & du lịch bền vững',
      'So sánh quan điểm & lập luận',
      'Đọc hiểu chuyên sâu xã hội',
      'Thực hành viết câu 53 chuẩn 200–300 chữ',
      'Thi thử cụm kỹ năng TOPIK 4',
    ],
    sampleQuiz: [
      {
        ko: '증가하다',
        prompt: 'Trong bài biểu đồ câu 53, "꾸준히 증가하다" nghĩa là gì?',
        opts: ['Giảm mạnh', 'Tăng đều đặn', 'Giữ nguyên không đổi', 'Biến động thất thường'],
        correct: 1,
        exp: '증가하다 (Tăng gia) = tăng lên; 꾸준히 = đều đặn.',
      },
      {
        ko: '감소하다',
        prompt: 'Từ trái nghĩa với "증가하다" (tăng lên) là gì?',
        opts: ['감소하다', '유지하다', '발생하다', '해결하다'],
        correct: 0,
        exp: '감소하다 (Giảm thiểu) = giảm xuống.',
      },
      {
        ko: '영향',
        prompt: '"큰 영향을 미치다" có nghĩa là gì?',
        opts: ['Gây ảnh hưởng lớn', 'Tìm ra giải pháp', 'Bắt đầu nghiên cứu', 'Hoàn thành nhiệm vụ'],
        correct: 0,
        exp: '영향을 미치다 là gây ảnh hưởng / tác động.',
      },
      {
        ko: '-기 마련이다',
        prompt: '"누구나 실수를 하기 마련이다" diễn tả sắc thái gì?',
        opts: ['Quy luật tự nhiên, ắt hẳn sẽ', 'Lời cấm đoán', 'Mong muốn cá nhân', 'Sự hối tiếc'],
        correct: 0,
        exp: '-기 마련이다 diễn tả kết quả tất yếu / quy luật tự nhiên.',
      },
    ],
  },
  {
    stageOrder: 6,
    codePrefix: 'ST6',
    targetLessons: 45,
    topik: 'TOPIK II',
    themes: [
      'Nghị luận xã hội & cấu trúc Mở-Thân-Kết (Câu 54)',
      'Tư duy phản biện & tiếp nhận thông tin',
      'Đô thị hóa & phát triển bền vững',
      'Chính sách công & phúc lợi xã hội',
      'Đạo đức công nghệ & Trí tuệ nhân tạo',
      'Toàn cầu hóa & bản sắc văn hóa',
      'Ngữ pháp học thuật cao cấp',
      'Từ vựng Hán-Hàn chuyên sâu',
      'Viết luận 600–700 chữ chuẩn TOPIK 5',
      'Tổng hợp đề thi TOPIK II cấp 5',
    ],
    sampleQuiz: [
      {
        ko: '비판적',
        prompt: 'Từ Hán-Hàn "비판적 (批判的)" có nghĩa là gì?',
        opts: ['Mang tính phê phán / phản biện', 'Mang tính cảm tính', 'Mang tính truyền thống', 'Mang tính tạm thời'],
        correct: 0,
        exp: '비판적 là mang tính phản biện / phê phán.',
      },
      {
        ko: '지속 가능하다',
        prompt: '"지속 가능한 발전" là cụm từ học thuật chỉ điều gì?',
        opts: ['Phát triển bền vững', 'Phát triển nóng', 'Khủng hoảng kinh tế', 'Đổi mới giáo dục'],
        correct: 0,
        exp: '지속 (Trì tục) + 가능하다 = bền vững.',
      },
      {
        ko: '해결하다',
        prompt: '"근본적인 문제를 해결하다" nghĩa là gì?',
        opts: ['Giải quyết vấn đề tận gốc', 'Làm phát sinh vấn đề', 'Tránh né trách nhiệm', 'Trình bày ý kiến'],
        correct: 0,
        exp: '해결하다 (Giải quyết) = giải quyết.',
      },
      {
        ko: '사회적 책임',
        prompt: '"기업의 사회적 책임" nghĩa là gì?',
        opts: ['Trách nhiệm xã hội của doanh nghiệp', 'Lợi nhuận ngắn hạn', 'Quy mô thị trường', 'Chiến lược quảng cáo'],
        correct: 0,
        exp: '사회적 책임 = trách nhiệm xã hội.',
      },
    ],
  },
  {
    stageOrder: 7,
    codePrefix: 'ST7',
    targetLessons: 45,
    topik: 'TOPIK II',
    themes: [
      'Tiếng Hàn học thuật & nghiên cứu chuyên sâu',
      'Văn học, triết học & nhân văn',
      'Chính trị, pháp luật & quan hệ quốc tế',
      'Kinh tế vĩ mô & thương mại toàn cầu',
      'Thành ngữ tục ngữ (속담 · 사자성어) cấp 6',
      'Đọc hiểu tốc độ cao bài báo chuyên ngành',
      'Nghe hiểu bài giảng & tọa đàm chuyên sâu',
      'Lập luận phản biện nâng cao (Câu 54 đạt điểm tối đa)',
      'Chiến thuật đạt TOPIK 6 (≥ 230/300 điểm)',
      'Thi thử tổng hợp chuẩn TOPIK 6',
    ],
    sampleQuiz: [
      {
        ko: '사자성어',
        prompt: 'Thuật ngữ "사자성어 (四字成語)" dùng để chỉ loại từ vựng nào?',
        opts: ['Thành ngữ Hán-Hàn 4 chữ', 'Từ láy mô phỏng âm thanh', 'Từ mượn tiếng Anh', 'Từ viết tắt giới trẻ'],
        correct: 0,
        exp: '사자성어 là thành ngữ 4 chữ gốc Hán, rất hay gặp ở TOPIK 6.',
      },
      {
        ko: '논증',
        prompt: 'Trong bài viết nghị luận TOPIK 6, "논증 (論證)" nghĩa là gì?',
        opts: ['Lập luận chứng minh', 'Miêu tả phong cảnh', 'Kể chuyện cá nhân', 'Tóm tắt hội thoại'],
        correct: 0,
        exp: '논증 (Luận chứng) = lập luận và đưa dẫn chứng.',
      },
      {
        ko: '상호 작용',
        prompt: '"상호 작용 (相互作用)" có nghĩa là gì?',
        opts: ['Sự tương tác lẫn nhau', 'Sự đối đầu', 'Sự tách biệt', 'Sự suy thoái'],
        correct: 0,
        exp: '상호 작용 là sự tương tác qua lại.',
      },
      {
        ko: '심화하다',
        prompt: '"양극화가 심화하다" nghĩa là gì?',
        opts: ['Sự phân cực ngày càng trầm trọng/sâu sắc hơn', 'Khoảng cách giàu nghèo biến mất', 'Kinh tế ổn định trở lại', 'Dân số tăng nhanh'],
        correct: 0,
        exp: '심화하다 (Thâm hóa) = trở nên sâu sắc / trầm trọng hơn.',
      },
    ],
  },
]

function sqlStr(val) {
  return `N'${String(val).replace(/'/g, "''")}'`
}

function main() {
  const lines = [
    '-- =============================================================================',
    '-- MỞ RỘNG SỐ BUỔI HỌC CHO LỘ TRÌNH 7 CHẶNG (TƯƠNG ĐƯƠNG NHAI TOPIK)',
    '-- Database: HangoDatasetDB (.\\SQLEXPRESS)',
    '-- Idempotent: Chỉ thêm các buổi còn thiếu để đạt mục tiêu:',
    '--   Chặng 1: 9 buổi | Chặng 2: 65 buổi | Chặng 3: 60 buổi',
    '--   Chặng 4: 55 buổi | Chặng 5: 55 buổi | Chặng 6: 45 buổi | Chặng 7: 45 buổi',
    '-- =============================================================================',
    'USE [HangoDatasetDB];',
    'GO',
    'SET NOCOUNT ON;',
    '',
  ]

  for (const st of STAGE_TARGETS) {
    lines.push(`-- ==================== CHẶNG ${st.stageOrder} (Mục tiêu: ${st.targetLessons} buổi) ====================`)
    lines.push(`DECLARE @LvlId_${st.stageOrder} INT = (SELECT TOP 1 LevelId FROM dbo.LearningLevels WHERE DisplayOrder = ${st.stageOrder});`)
    lines.push(`IF @LvlId_${st.stageOrder} IS NOT NULL`)
    lines.push(`BEGIN`)
    lines.push(`    DECLARE @TopicId_${st.stageOrder} INT = (SELECT TOP 1 TopicId FROM dbo.LearningTopics WHERE LevelId = @LvlId_${st.stageOrder} ORDER BY DisplayOrder ASC);`)
    lines.push(`    IF @TopicId_${st.stageOrder} IS NULL`)
    lines.push(`    BEGIN`)
    lines.push(`        INSERT INTO dbo.LearningTopics (LevelId, TopicCode, Title, Description, DisplayOrder, Status)`)
    lines.push(`        VALUES (@LvlId_${st.stageOrder}, '${st.codePrefix}_TOPIC_MAIN', N'Lộ trình ${st.topik} Chặng ${st.stageOrder}', N'Hệ thống bài học chuẩn ${st.topik}', 1, 'Published');`)
    lines.push(`        SET @TopicId_${st.stageOrder} = SCOPE_IDENTITY();`)
    lines.push(`    END`)
    lines.push('')

    for (let n = 1; n <= st.targetLessons; n++) {
      const lessonCode = `${st.codePrefix}_L${String(n).padStart(2, '0')}`
      const isFinalExam = n === st.targetLessons
      const isClusterReview = !isFinalExam && n % 10 === 0
      const theme = st.themes[(n - 1) % st.themes.length]
      const title = isFinalExam
        ? `Buổi ${n}: Thi thử tổng hợp cuối chặng (${st.topik})`
        : isClusterReview
          ? `Buổi ${n}: Ôn tập & Kiểm tra cụm bài ${n - 9}–${n - 1}`
          : `Buổi ${n}: ${theme}`
      const subtitle = isFinalExam
        ? `Làm bài thi tổng hợp chuẩn ${st.topik} để hoàn thành chặng`
        : isClusterReview
          ? `Củng cố toàn bộ từ vựng và ngữ pháp cụm 10 buổi`
          : `Học từ vựng, ngữ pháp trọng tâm và luyện tập phản xạ`

      const exCode = `EX_${lessonCode}`

      lines.push(`    IF NOT EXISTS (SELECT 1 FROM dbo.Lessons WHERE LevelId = @LvlId_${st.stageOrder} AND LessonNumber = ${n})`)
      lines.push(`    BEGIN`)
      lines.push(`        INSERT INTO dbo.Lessons (TopicId, LevelId, LessonCode, LessonNumber, Title, Subtitle, LearningObjective, EstimatedMinutes, DisplayOrder, Status)`)
      lines.push(`        VALUES (@TopicId_${st.stageOrder}, @LvlId_${st.stageOrder}, '${lessonCode}', ${n}, ${sqlStr(title)}, ${sqlStr(subtitle)}, ${sqlStr(subtitle)}, ${isFinalExam ? 50 : 35}, ${n}, 'Published');`)
      lines.push(`        DECLARE @LId_${lessonCode} INT = SCOPE_IDENTITY();`)
      lines.push('')
      lines.push(`        INSERT INTO dbo.LessonCompletionRules (LessonId, RequireAllMandatoryActivities, RequireFinalQuizPass, MinQuizPassPercent, AllowUnlimitedRetakes, UnlockNextLessonOnComplete)`)
      lines.push(`        VALUES (@LId_${lessonCode}, 1, 1, 80, 1, 1);`)
      lines.push('')
      lines.push(`        INSERT INTO dbo.LessonSections (LessonId, SectionCode, SectionType, Title, ContentHtmlOrMd, DisplayOrder, Status)`)
      lines.push(`        VALUES (@LId_${lessonCode}, 'SEC_${lessonCode}_1', 'theory', ${sqlStr(`Kiến thức trọng tâm: ${theme}`)}, ${sqlStr(`Nội dung bài học ${title}. Học viên nắm vững từ vựng cốt lõi, mẫu câu ứng dụng và thực hành đầy đủ các chế độ Đọc - Nghe - Gõ tiếng Hàn.`)}, 1, 'Published');`)
      lines.push('')
      lines.push(`        INSERT INTO dbo.Exercises (LessonId, ExerciseCode, ExerciseType, Title, Description, PassingScorePercent, TimeLimitSeconds, DisplayOrder, Status)`)
      lines.push(`        VALUES (@LId_${lessonCode}, '${exCode}', 'final_test', ${sqlStr(`Bài kiểm tra cuối ${title}`)}, N'Đạt tối thiểu 80% để mở khóa buổi học tiếp theo.', 80, 600, 1, 'Published');`)
      lines.push(`        DECLARE @ExId_${lessonCode} INT = SCOPE_IDENTITY();`)
      lines.push('')

      // 4 câu hỏi mẫu cho bài kiểm tra cuối buổi
      st.sampleQuiz.forEach((q, qIdx) => {
        const qCode = `Q_${lessonCode}_${qIdx + 1}`
        lines.push(`        INSERT INTO dbo.Questions (ExerciseId, QuestionCode, QuestionType, PromptText, KoreanHighlight, ExplanationVi, Points, DisplayOrder, Status)`)
        lines.push(`        VALUES (@ExId_${lessonCode}, '${qCode}', 'multiple_choice', ${sqlStr(q.prompt)}, ${sqlStr(q.ko)}, ${sqlStr(q.exp)}, 25, ${qIdx + 1}, 'Published');`)
        lines.push(`        DECLARE @QId_${qCode} INT = SCOPE_IDENTITY();`)
        const labels = ['A', 'B', 'C', 'D']
        q.opts.forEach((opt, oIdx) => {
          lines.push(`        INSERT INTO dbo.QuestionOptions (QuestionId, OptionLabel, OptionText, IsCorrect, DisplayOrder) VALUES (@QId_${qCode}, '${labels[oIdx]}', ${sqlStr(opt)}, ${oIdx === q.correct ? 1 : 0}, ${oIdx + 1});`)
        })
      })

      lines.push('')
      lines.push(`        INSERT INTO dbo.LessonActivities (LessonId, ActivityCode, ActivityType, Title, Description, IsRequired, ExerciseId, DisplayOrder, XpReward, Status) VALUES`)
      lines.push(`        (@LId_${lessonCode}, 'ACT_${lessonCode}_1', 'warmup_quiz', N'Kiểm tra đầu buổi', N'Ôn tập nhanh kiến thức buổi trước', 1, NULL, 1, 10, 'Published'),`)
      lines.push(`        (@LId_${lessonCode}, 'ACT_${lessonCode}_2', 'theory', N'Học', N'Học từ vựng & ngữ pháp trọng tâm', 1, NULL, 2, 15, 'Published'),`)
      lines.push(`        (@LId_${lessonCode}, 'ACT_${lessonCode}_3', 'flashcard', N'Flashcard', N'Ghi nhớ qua thẻ lật 2 mặt', 1, NULL, 3, 15, 'Published'),`)
      lines.push(`        (@LId_${lessonCode}, 'ACT_${lessonCode}_4', 'practice_quiz', N'Trắc nghiệm', N'Luyện Đọc - Nghe - Gõ tiếng Hàn', 1, NULL, 4, 20, 'Published'),`)
      lines.push(`        (@LId_${lessonCode}, 'ACT_${lessonCode}_5', 'writing_sheet', N'File viết', N'Luyện viết trên giấy ô vuông 원고지', 0, NULL, 5, 15, 'Published'),`)
      lines.push(`        (@LId_${lessonCode}, 'ACT_${lessonCode}_6', 'final_test', N'Bài kiểm tra', N'Đạt >= 80% để mở khóa buổi tiếp theo', 1, @ExId_${lessonCode}, 6, 30, 'Published');`)
      lines.push(`    END`)
    }

    lines.push(`END`)
    lines.push(`GO`)
    lines.push('')
  }

  lines.push(`PRINT N'✅ Đã mở rộng đầy đủ số buổi học cho cả 7 chặng (Chặng 2: 65 buổi, Chặng 3: 60 buổi, Chặng 4-5: 55 buổi, Chặng 6-7: 45 buổi)!';`)
  lines.push('GO')

  const outPath = path.join(process.cwd(), 'scripts', 'sql', 'expand_lessons_all_stages.sql')
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8')
  console.log(`✅ Đã tạo file SQL mở rộng lộ trình: ${outPath}`)
}

main()
