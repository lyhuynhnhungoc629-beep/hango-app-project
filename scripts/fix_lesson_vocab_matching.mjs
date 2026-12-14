import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'

const SERVER = process.env.SQL_SERVER_HOST || '.\\SQLEXPRESS'
const DB = process.env.SQL_SERVER_DB || 'HangoDatasetDB'

function querySqlRows(sqlText, cols) {
  const out = execFileSync(
    'sqlcmd',
    ['-S', SERVER, '-d', DB, '-E', '-C', '-h', '-1', '-W', '-s', '|', '-Q', `SET NOCOUNT ON; ${sqlText}`],
    { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 },
  )
  return out
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && line.includes('|'))
    .map((line) => {
      const parts = line.split('|')
      const obj = {}
      cols.forEach((c, idx) => {
        obj[c] = parts[idx] ?? ''
      })
      return obj
    })
}

// Hồ sơ chủ đề chuẩn cho từng loại bài học
const THEMES = {
  GREETING_DAILY: {
    topics: ['Giao tiếp cơ bản', 'Đời sống hằng ngày', 'Giao tiếp Tatoeba (CC BY 2.0 FR)'],
    keywords: [
      'chào', 'hẹn', 'tên', 'bạn', 'gặp', 'nói', 'nghe', 'hỏi', 'cảm ơn', 'xin lỗi',
      'hôm nay', 'ngày', 'cuộc sống', 'sinh hoạt', 'điện thoại', 'gọi', 'nhắn', 'thói quen',
      '인사', '약속', '만나', '이름', '친구', '전화', '말', '이야기', '생활', '하루', '생각', '기분',
    ],
  },
  TIME_DATE: {
    topics: ['Đời sống hằng ngày', 'Sơ cấp (KRDICT)', 'Từ vựng cốt lõi NIKL & TOPIK'],
    keywords: [
      'thời gian', 'giờ', 'phút', 'ngày', 'tháng', 'năm', 'tuần', 'hôm nay', 'ngày mai',
      'hôm qua', 'sáng', 'trưa', 'chiều', 'tối', 'đêm', 'thứ', 'cuối tuần', 'lịch', 'sớm', 'muộn',
      '시간', '오늘', '내일', '어제', '아침', '점심', '저녁', '주말', '요일', '날', '달', '년', '시', '분',
    ],
  },
  FAMILY_HOME: {
    topics: ['FAMILY'],
    keywords: [
      'gia đình', 'bố', 'mẹ', 'cha', 'ông', 'bà', 'anh', 'chị', 'em', 'con', 'nhà', 'phòng',
      'người thân', 'kết hôn', 'sống', 'ở', 'trọ', 'căn hộ',
      '가족', '부모', '어머니', '아버지', '동생', '형', '누나', '언니', '오빠', '할아버지', '할머니', '집', '방', '결혼',
    ],
  },
  FOOD_SHOPPING: {
    topics: ['SHOPPING_FOOD'],
    keywords: [
      'mua', 'bán', 'giá', 'tiền', 'giảm giá', 'hóa đơn', 'cửa hàng', 'chợ', 'siêu thị',
      'ăn', 'uống', 'món', 'nhà hàng', 'quán', 'gọi món', 'ngon', 'cay', 'ngọt', 'nước', 'cơm', 'trà', 'cà phê',
      'áo', 'quần', 'giày', 'mặc', 'đẹp', 'màu', 'cỡ',
      '음식', '식당', '가격', '할인', '계산', '주문', '영수증', '가게', '시장', '사다', '팔다', '먹다', '마시다', '맛', '옷', '비싸', '싸다',
    ],
  },
  TRAVEL_WEATHER: {
    topics: ['TRAVEL_WEATHER'],
    keywords: [
      'du lịch', 'chuyến đi', 'vé', 'đặt vé', 'sân bay', 'máy bay', 'tàu', 'xe buýt', 'xe',
      'giao thông', 'đường', 'đi', 'đến', 'bản đồ', 'khách sạn', 'biển', 'núi', 'đảo',
      'thời tiết', 'mùa', 'xuân', 'hạ', 'thu', 'đông', 'nắng', 'mưa', 'tuyết', 'gió', 'nóng', 'lạnh', 'ấm', 'mát',
      'thể thao', 'giải trí', 'ảnh',
      '여행', '교통', '지하철', '버스', '공항', '비행기', '기차', '예매', '표', '길', '지도', '호텔',
      '날씨', '계절', '봄', '여름', '가을', '겨울', '비', '눈', '바람', '덥다', '춥다', '따뜻', '맑', '운동',
    ],
  },
  SERVICE_WORK: {
    topics: ['Công việc', 'ECONOMY', 'SHOPPING_FOOD'],
    keywords: [
      'công việc', 'việc làm', 'làm việc', 'công ty', 'văn phòng', 'nhân viên', 'nghề', 'lương',
      'ngân hàng', 'tiền', 'tài khoản', 'bưu điện', 'gửi', 'dịch vụ', 'tuyển dụng', 'lao động', 'kinh doanh',
      '회사', '직장', '직업', '일', '업무', '근무', '직원', '월급', '취직', '노동', '은행', '우체국', '돈', '보내', '서비스',
    ],
  },
  ECONOMY: {
    topics: ['ECONOMY', 'Biểu đồ Câu 53'],
    keywords: [
      'kinh tế', 'tiêu dùng', 'người tiêu dùng', 'vật giá', 'giá cả', 'thống kê', 'số liệu',
      'xu hướng', 'tỷ lệ', 'thu nhập', 'tăng', 'giảm', 'biểu đồ', 'thương mại', 'thị trường', 'chi tiêu', 'tài chính',
      '경제', '소비', '물가', '통계', '추세', '비율', '소득', '증가', '감소', '그래프', '무역', '시장', '금융', '투자',
    ],
  },
  ENVIRONMENT: {
    topics: ['ENVIRONMENT'],
    keywords: [
      'môi trường', 'bền vững', 'khí hậu', 'tái chế', 'carbon', 'sinh thái', 'ô nhiễm',
      'rác', 'năng lượng', 'thiên nhiên', 'bảo vệ', 'xanh', 'đô thị', 'tài nguyên',
      '환경', '지속', '기후', '재활용', '탄소', '생태', '오염', '자연', '보호', '도시', '에너지', '자원', '쓰레기',
    ],
  },
  TECH_AI: {
    topics: ['TECH_AI'],
    keywords: [
      'công nghệ', 'trí tuệ nhân tạo', 'ai', 'thuật toán', 'dữ liệu', 'tự động', 'kỹ thuật số',
      'mạng', 'internet', 'máy tính', 'điện thoại', 'thông tin', 'khoa học', 'đạo đức', 'bảo mật', 'truyền thông số',
      '기술', '인공지능', '알고리즘', '자동화', '빅데이터', '디지털', '인터넷', '컴퓨터', '스마트', '정보', '과학', '윤리', '책임',
    ],
  },
  HEALTH_LIFE: {
    topics: ['Đời sống hằng ngày', 'Trung cấp (KRDICT)'],
    keywords: [
      'sức khỏe', 'bệnh', 'bệnh viện', 'thuốc', 'bác sĩ', 'khám', 'đau', 'nghỉ ngơi', 'tập thể dục',
      'tinh thần', 'căng thẳng', 'lối sống', 'y tế', 'cơ thể', 'ăn uống', 'ngủ',
      '건강', '병원', '약', '의사', '아프', '치료', '휴식', '운동', '스트레스', '생활', '몸', '마음', '잠',
    ],
  },
  EDUCATION_ACADEMIC: {
    topics: ['Học tập', 'Học thuật Cao cấp', 'Nghị luận Câu 54', 'Cao cấp (KRDICT)'],
    keywords: [
      'học', 'giáo dục', 'trường', 'sinh viên', 'học sinh', 'giáo viên', 'bài', 'thi', 'sách', 'đọc', 'viết',
      'nghiên cứu', 'luận văn', 'học thuật', 'văn học', 'triết học', 'ngôn ngữ', 'từ vựng', 'ngữ pháp', 'thành ngữ', 'tục ngữ', 'phương pháp',
      '교육', '학교', '학생', '선생', '공부', '수업', '시험', '책', '읽', '쓰', '논문', '연구', '학술', '문학', '철학', '언어', '속담', '사자성어',
    ],
  },
  SOCIETY_LAW_MEDIA: {
    topics: ['LAW_SOCIETY', 'Văn hóa', 'Cao cấp (KRDICT)', 'Trung cấp (KRDICT)'],
    keywords: [
      'xã hội', 'pháp luật', 'luật', 'chính sách', 'chính trị', 'phúc lợi', 'chế độ', 'quyền',
      'quốc tế', 'toàn cầu', 'văn hóa', 'truyền thống', 'hiện đại', 'báo chí', 'tin tức', 'truyền thông',
      'lập luận', 'quan điểm', 'phản biện', 'công dân', 'nhà nước',
      '사회', '법률', '법', '정책', '정치', '복지', '제도', '권리', '국제', '세계', '문화', '전통', '뉴스', '신문', '언론', '방송', '주장', '비판',
    ],
  },
}

function classifyLessonTheme(title) {
  const t = title.toLowerCase()
  if (t.includes('ôn tập') || t.includes('kiểm tra') || t.includes('chiến thuật')) return 'REVIEW'
  if (t.includes('trí tuệ nhân tạo') || t.includes('công nghệ') || t.includes('mạng xã hội') || t.includes(' ai')) return 'TECH_AI'
  if (t.includes('môi trường') || t.includes('tái chế') || t.includes('bền vững') || t.includes('đô thị hóa')) return 'ENVIRONMENT'
  if (t.includes('kinh tế') || t.includes('tiêu dùng') || t.includes('chi tiêu') || t.includes('biểu đồ') || t.includes('thương mại')) return 'ECONOMY'
  if (t.includes('gia đình') || t.includes('người thân') || t.includes('nhà cửa') || t.includes('phòng trọ')) return 'FAMILY_HOME'
  if (t.includes('mua sắm') || t.includes('giá cả') || t.includes('đặt món') || t.includes('nhà hàng') || t.includes('kimbap') || t.includes('trang phục')) return 'FOOD_SHOPPING'
  if (t.includes('du lịch') || t.includes('giao thông') || t.includes('hỏi đường') || t.includes('đặt vé') || t.includes('jeju') || t.includes('thời tiết') || t.includes('bốn mùa') || t.includes('thể thao')) return 'TRAVEL_WEATHER'
  if (t.includes('thời gian') || t.includes('thứ ngày tháng')) return 'TIME_DATE'
  if (t.includes('bưu điện') || t.includes('ngân hàng') || t.includes('dịch vụ') || t.includes('lao động') || t.includes('việc làm') || t.includes('công sở')) return 'SERVICE_WORK'
  if (t.includes('sức khỏe') || t.includes('y tế') || t.includes('lối sống')) return 'HEALTH_LIFE'
  if (t.includes('giáo dục') || t.includes('học tập') || t.includes('văn học') || t.includes('triết học') || t.includes('hán-hàn') || t.includes('thành ngữ') || t.includes('viết') || t.includes('đọc hiểu') || t.includes('nghe hiểu') || t.includes('ngữ pháp')) return 'EDUCATION_ACADEMIC'
  if (t.includes('pháp luật') || t.includes('chính sách') || t.includes('xã hội') || t.includes('truyền thông') || t.includes('báo chí') || t.includes('tin tức') || t.includes('văn hóa') || t.includes('toàn cầu') || t.includes('lập luận') || t.includes('quan điểm')) return 'SOCIETY_LAW_MEDIA'
  return 'GREETING_DAILY'
}

function scoreVocabForLesson(v, themeKey, levelId, lessonNumber, usedCounts) {
  let score = 0
  const topic = (v.TopicName || '').trim()
  const topik = (v.TopikLevel || '').trim()
  const hay = `${v.KoreanWord || ''} ${v.VietnameseMeaning || ''} ${v.ExampleSentenceVi || ''}`.toLowerCase()

  // 1. Không đưa từ Hangeul Buổi 1-9 vào Stage 2-7
  if (topik === 'Nhập môn' || topic.startsWith('Buổi ')) {
    return -9999
  }

  // 2. Độ phù hợp cấp độ TOPIK
  if (levelId <= 3) {
    if (topik === 'TOPIK I') score += 45
    else if (topik === 'TOPIK II') score -= 35
  } else {
    if (topik === 'TOPIK II') score += 45
    else if (topik === 'TOPIK I') score -= 20
  }

  // 3. Tránh từ quá hàn lâm/lạ ở Sơ cấp (VD: 가족력, 가족 제도, 핵가족화)
  if (levelId <= 3 && (v.KoreanWord.length >= 6 || hay.includes('bệnh sử') || hay.includes('hạt nhân hóa') || hay.includes('chế độ'))) {
    score -= 25
  }

  // 4. Khớp chủ đề
  if (themeKey !== 'REVIEW') {
    const profile = THEMES[themeKey]
    if (profile.topics.includes(topic)) {
      score += 65
    }
    let kwHits = 0
    for (const kw of profile.keywords) {
      if (hay.includes(kw)) {
        kwHits++
        if (kwHits <= 3) score += 28
      }
    }
  } else {
    // Bài Ôn tập: ưu tiên từ cốt lõi đúng cấp độ
    if (topic === 'Từ vựng cốt lõi NIKL & TOPIK' || topic === 'Sơ cấp (KRDICT)' || topic === 'Trung cấp (KRDICT)' || topic === 'Cao cấp (KRDICT)') {
      score += 30
    }
  }

  // 5. Giảm điểm nhẹ nếu từ đã dùng nhiều ở các bài khác để các bài đa dạng từ vựng
  const used = usedCounts.get(v.VocabId) || 0
  score -= used * 6

  // 6. Xoay vòng ổn định theo LessonNumber để các bài cùng chủ đề (VD: Buổi 5, 15, 25) không lặp y hệt 8 từ
  const jitter = ((v.VocabId * 31 + lessonNumber * 17) % 19) * 0.5
  return score + jitter
}

async function main() {
  // 1. Lấy danh sách buổi học (Chặng 2 -> 7), kho từ vựng, và các cặp gốc (DisplayOrder < 100)
  const lessons = querySqlRows(
    `SELECT l.LessonId, l.LevelId, l.LessonNumber, REPLACE(REPLACE(ISNULL(l.Title,''), '|', ' '), CHAR(10), ' ') AS Title
     FROM dbo.Lessons l
     WHERE l.LevelId BETWEEN 2 AND 7 AND l.Status = 'Published'
     ORDER BY l.LevelId, l.LessonNumber;`,
    ['LessonId', 'LevelId', 'LessonNumber', 'Title'],
  ).map((r) => ({
    LessonId: Number(r.LessonId),
    LevelId: Number(r.LevelId),
    LessonNumber: Number(r.LessonNumber),
    Title: r.Title,
  }))

  const vocabs = querySqlRows(
    `SELECT VocabId,
            REPLACE(ISNULL(KoreanWord,''), '|', ' ') AS KoreanWord,
            REPLACE(REPLACE(ISNULL(VietnameseMeaning,''), '|', ' '), CHAR(10), ' ') AS VietnameseMeaning,
            REPLACE(ISNULL(TopicName,''), '|', ' ') AS TopicName,
            ISNULL(TopikLevel,'') AS TopikLevel,
            REPLACE(REPLACE(ISNULL(ExampleSentenceVi,''), '|', ' '), CHAR(10), ' ') AS ExampleSentenceVi
     FROM dbo.Vocabulary
     WHERE Status = 'Published';`,
    ['VocabId', 'KoreanWord', 'VietnameseMeaning', 'TopicName', 'TopikLevel', 'ExampleSentenceVi'],
  ).map((r) => ({ ...r, VocabId: Number(r.VocabId) }))

  const curatedPairs = querySqlRows(
    `SELECT LessonId, VocabId FROM dbo.LessonVocabulary WHERE DisplayOrder < 100;`,
    ['LessonId', 'VocabId'],
  )

  const existingPairs = new Set(curatedPairs.map((r) => `${r.LessonId}:${r.VocabId}`))
  const usedCounts = new Map()
  const inserts = []

  for (const lesson of lessons) {
    const themeKey = classifyLessonTheme(lesson.Title)
    const scored = vocabs
      .filter((v) => !existingPairs.has(`${lesson.LessonId}:${v.VocabId}`))
      .map((v) => ({
        v,
        score: scoreVocabForLesson(v, themeKey, lesson.LevelId, lesson.LessonNumber, usedCounts),
      }))
      .filter((x) => x.score > -1000)
      .sort((a, b) => b.score - a.score)

    const picked = scored.slice(0, 8)
    picked.forEach((item, idx) => {
      usedCounts.set(item.v.VocabId, (usedCounts.get(item.v.VocabId) || 0) + 1)
      inserts.push({
        lessonId: lesson.LessonId,
        vocabId: item.v.VocabId,
        displayOrder: 100 + idx + 1,
      })
    })
  }

  // 2. Sinh file SQL và thực thi đồng bộ qua sqlcmd
  const sqlLines = [
    'USE [HangoDatasetDB];',
    'SET NOCOUNT ON;',
    'SET XACT_ABORT ON;',
    'BEGIN TRANSACTION;',
    'DELETE FROM dbo.LessonVocabulary WHERE DisplayOrder >= 100;',
  ]

  const BATCH_SIZE = 200
  for (let i = 0; i < inserts.length; i += BATCH_SIZE) {
    const chunk = inserts.slice(i, i + BATCH_SIZE)
    const valuesSql = chunk
      .map((r) => `(${r.lessonId}, ${r.vocabId}, ${r.displayOrder}, 1)`)
      .join(',\n')
    sqlLines.push(
      `INSERT INTO dbo.LessonVocabulary (LessonId, VocabId, DisplayOrder, IsCoreTerm)\nVALUES ${valuesSql};`,
    )
  }

  sqlLines.push('COMMIT TRANSACTION;')

  const outSqlPath = path.join(process.cwd(), 'scripts', 'sql', 'fix_lesson_vocab_matching_generated.sql')
  fs.writeFileSync(outSqlPath, sqlLines.join('\n\n'), 'utf8')

  execFileSync('sqlcmd', ['-S', SERVER, '-d', DB, '-E', '-C', '-i', outSqlPath], {
    encoding: 'utf8',
    stdio: 'inherit',
  })

  console.log(`Inserted ${inserts.length} topic-matched vocabulary links across ${lessons.length} lessons (Levels 2-7).`)
}

main().catch((err) => {
  console.error('Error:', err)
  process.exit(1)
})
