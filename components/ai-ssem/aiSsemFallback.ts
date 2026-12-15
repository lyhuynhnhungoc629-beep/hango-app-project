import type { AiReplyPayload, ChatMode, StudyContext } from './aiSsemTypes'
import type { AiLanguageCode } from '@/lib/ai/languages'

interface QuickPracticeItem {
  ko: string
  roman: string
  meaning: string
  tip: string
  question: string
}

const QUICK_PRACTICE_POOL: QuickPracticeItem[] = [
  // Nhóm 1: Nguyên âm & ghép chữ cơ bản (Chặng 1)
  { ko: '우유', roman: 'u-yu', meaning: 'Sữa', tip: 'ㅜ (u) có 1 nét xuống, ㅠ (yu) có 2 nét xuống.', question: 'Đố nhanh: Từ "우유" đọc là gì và có nghĩa tiếng Việt là gì? (Gợi ý: kết hợp ㅜ và ㅠ)' },
  { ko: '오이', roman: 'o-i', meaning: 'Dưa chuột', tip: 'ㅗ (ô) có 1 nét hướng lên, ㅣ (i) là 1 nét sổ thẳng.', question: 'Đố nhanh: Từ "오이" (ㅗ + ㅣ) đọc thế nào và có nghĩa là gì?' },
  { ko: '오리', roman: 'o-ri', meaning: 'Con vịt', tip: 'ㄹ đọc nhẹ giữa r và l khi đứng giữa hai nguyên âm.', question: 'Đố nhanh: Từ "오리" đọc là gì và chỉ con vật nào?' },
  { ko: '요리', roman: 'yo-ri', meaning: 'Món ăn / Nấu ăn', tip: 'ㅛ (yo) có 2 nét hướng lên, dễ phân biệt với ㅗ (o) có 1 nét.', question: 'Đố nhanh: "요리" (ㅛ + ㅣ) nghĩa là gì?' },
  { ko: '아이', roman: 'a-i', meaning: 'Em bé / Đứa trẻ', tip: 'ㅇ ở đầu âm tiết là âm câm, chỉ đọc nguyên âm ㅏ (a) và ㅣ (i).', question: 'Đố nhanh: Từ "아이" đọc là gì và có nghĩa là gì?' },
  { ko: '여우', roman: 'yeo-u', meaning: 'Con cáo', tip: 'ㅕ (yeo) có 2 nét ngắn hướng vào trái, ㅜ (u) có 1 nét hướng xuống.', question: 'Đố nhanh: Từ "여우" chỉ loài vật nào?' },
  { ko: '나무', roman: 'na-mu', meaning: 'Cái cây', tip: 'ㄴ = n, ㅁ = m. Ghép nhanh: 나 (na) + 무 (mu).', question: 'Đố nhanh: Từ "나무" đọc thế nào và nghĩa là gì?' },
  { ko: '바다', roman: 'ba-da', meaning: 'Biển', tip: 'ㅂ ở đầu từ đọc nhẹ giữa b và p, ㄷ đọc giữa d và t.', question: 'Đố nhanh: Từ "바다" có nghĩa tiếng Việt là gì?' },
  // Nhóm 2: Phụ âm cuối (Batchim) & Quy tắc nối âm
  { ko: '한국어', roman: 'han-gu-geo', meaning: 'Tiếng Hàn Quốc', tip: 'Quy tắc nối âm: 국 + 어 đọc nối thành "구거" (han-gu-geo).', question: 'Đố nhanh: "한국어" đọc nối âm chuẩn là gì và nghĩa là gì?' },
  { ko: '학생', roman: 'hak-saeng', meaning: 'Học sinh / Sinh viên', tip: 'Batchim ㄱ ở cuối âm tiết đọc khép hơi, không bật hơi.', question: 'Đố nhanh: Từ "학생" có nghĩa là gì?' },
  { ko: '선생님', roman: 'seon-saeng-nim', meaning: 'Giáo viên / Thầy cô', tip: 'Hậu tố 님 thể hiện sự kính trọng cao trong tiếng Hàn.', question: 'Đố nhanh: "선생님" nghĩa là gì? Đố bạn hậu tố "님" mang sắc thái gì?' },
  { ko: '도서관', roman: 'do-seo-gwan', meaning: 'Thư viện', tip: 'Âm tiết 관 gồm nguyên âm đôi ㅘ (wa) + batchim ㄴ (n).', question: 'Đố nhanh: Nơi học sinh thường đến đọc sách "도서관" nghĩa là gì?' },
  { ko: '음식', roman: 'eum-sik', meaning: 'Đồ ăn / Thức ăn', tip: 'Batchim ㅁ khép môi (m), batchim ㄱ khép cuống lưỡi (k).', question: 'Đố nhanh: Từ "음식" đọc là gì và có nghĩa là gì?' },
  { ko: '약속', roman: 'yak-sok', meaning: 'Cuộc hẹn / Lời hứa', tip: 'Cả hai âm tiết đều kết thúc bằng batchim ㄱ (k).', question: 'Đố nhanh: "약속" có nghĩa tiếng Việt là gì?' },
  { ko: '가족', roman: 'ga-jok', meaning: 'Gia đình', tip: 'Từ Hán-Hàn (Gia tộc → Gia đình), rất hay gặp trong TOPIK I.', question: 'Đố nhanh: Từ "가족" nghĩa là gì?' },
  // Nhóm 3: Giao tiếp & Từ vựng TOPIK I
  { ko: '안녕하세요', roman: 'an-nyeong-ha-se-yo', meaning: 'Xin chào (lịch sự)', tip: 'Câu chào tiêu chuẩn dùng hằng ngày với người mới gặp hoặc lớn tuổi hơn.', question: 'Đố nhanh: Muốn chào lịch sự "Xin chào" bằng tiếng Hàn, bạn gõ thế nào?' },
  { ko: '감사합니다', roman: 'gam-sa-ham-ni-da', meaning: 'Cảm ơn (trang trọng)', tip: 'Biến âm mũi: 합 + 니 đọc thành "함니" (ham-ni-da).', question: 'Đố nhanh: "감사합니다" có quy tắc biến âm ở đâu và nghĩa là gì?' },
  { ko: '날씨', roman: 'nal-ssi', meaning: 'Thời tiết', tip: 'Phụ âm căng ㅆ đọc mạnh và căng hơn ㅅ thường.', question: 'Đố nhanh: Từ "날씨" trong câu "오늘 날씨가 좋아요" nghĩa là gì?' },
  { ko: '지하철', roman: 'ji-ha-cheol', meaning: 'Tàu điện ngầm', tip: '지하 (dưới đất) + 철 (đường sắt) = tàu điện ngầm.', question: 'Đố nhanh: Phương tiện "지하철" là gì?' },
  { ko: '병원', roman: 'byeong-won', meaning: 'Bệnh viện', tip: 'Từ Hán-Hàn (Bệnh viện), hay đi kèm động từ 가다 (đi).', question: 'Đố nhanh: Khi bị ốm bạn cần đến "병원" — từ này nghĩa là gì?' },
  { ko: '여행', roman: 'yeo-haeng', meaning: 'Du lịch', tip: 'Kết hợp với 하다 thành 여행하다 (đi du lịch).', question: 'Đố nhanh: Từ "여행" có nghĩa là gì?' },
  { ko: '취미', roman: 'chwi-mi', meaning: 'Sở thích', tip: 'Nguyên âm đôi ㅟ đọc tròn môi là "wi" (chwi-mi).', question: 'Đố nhanh: Trong câu "취미가 뭐예요?", từ "취미" nghĩa là gì?' },
  { ko: '친구', roman: 'chin-gu', meaning: 'Bạn bè', tip: 'ㅊ là phụ âm bật hơi (ch), khác với ㅈ (j).', question: 'Đố nhanh: Từ "친구" đọc thế nào và nghĩa là gì?' },
  // Nhóm 4: Động từ & Ngữ pháp TOPIK I–II
  { ko: '준비하다', roman: 'jun-bi-ha-da', meaning: 'Chuẩn bị', tip: 'Chia đuôi lịch sự thân mật: 준비해요 (tôi chuẩn bị).', question: 'Đố nhanh: Động từ "준비하다" có nghĩa là gì? Thử chia sang đuôi "-해요" nhé!' },
  { ko: '연습하다', roman: 'yeon-seup-ha-da', meaning: 'Luyện tập', tip: 'Rất hay dùng trong câu: 한국어를 연습해요 (Tôi luyện tập tiếng Hàn).', question: 'Đố nhanh: Động từ "연습하다" nghĩa là gì?' },
  { ko: '기억하다', roman: 'gi-eok-ha-da', meaning: 'Ghi nhớ / Nhớ', tip: 'Trái nghĩa với 잊어버리다 (quên mất).', question: 'Đố nhanh: Từ "기억하다" trong TOPIK II có nghĩa là gì?' },
  { ko: '경험', roman: 'gyeong-heom', meaning: 'Kinh nghiệm / Trải nghiệm', tip: 'Thường dùng với mẫu "-(으)ㄴ 적이 있다" (đã từng có kinh nghiệm làm gì).', question: 'Đố nhanh: Danh từ "경험" (TOPIK II) nghĩa là gì?' },
  { ko: '-고 싶다', roman: '-go sip-da', meaning: 'Muốn làm gì đó', tip: 'Gắn sau gốc động từ (ngôi thứ 1). Ví dụ: 한국에 가고 싶어요 (Tôi muốn đi Hàn Quốc).', question: 'Đố ngữ pháp: Mẫu "-고 싶다" dùng để diễn tả ý nghĩa nào? Thử đặt 1 câu với 가다 (đi) nhé!' },
  { ko: '-(으)ㄹ 수 있다', roman: '-(eu)l su it-da', meaning: 'Có thể làm gì đó', tip: 'Có batchim dùng -을 수 있다, không batchim dùng -ㄹ 수 있다.', question: 'Đố ngữ pháp: Mẫu "-(으)ㄹ 수 있다" có nghĩa là gì?' },
  { ko: '-기 때문에', roman: '-gi ttae-mun-e', meaning: 'Vì / Bởi vì', tip: 'Diễn tả nguyên nhân rõ ràng, hay dùng trong văn viết & TOPIK II.', question: 'Đố ngữ pháp TOPIK II: Cấu trúc "-기 때문에" diễn tả mối quan hệ gì trong câu?' },
]

let practiceCursor = 0

function normalizeText(s: string): string {
  return s.toLowerCase().normalize('NFC').trim()
}

function getMultilingualFallbackAiSsemReply(
  mode: ChatMode,
  rawMessage: string,
  ctx: StudyContext,
  language: Exclude<AiLanguageCode, 'vi'>,
): AiReplyPayload {
  const lessonLabel = ctx.lessonTitle || 'current lesson'
  const progress = Math.round(ctx.progressPercent || 0)

  if (mode === 'practice') {
    const pick = QUICK_PRACTICE_POOL[practiceCursor % QUICK_PRACTICE_POOL.length]
    practiceCursor += 1

    const byLang: Record<Exclude<AiLanguageCode, 'vi'>, AiReplyPayload> = {
      en: {
        text: `Let's do a quick practice for "${lessonLabel}"! What is the reading and meaning of "${pick.ko}"?`,
        steps: [
          `Pronunciation hint: ${pick.roman}`,
          'Or type any Korean sentence and I will give you feedback!',
        ],
        actions: [
          {
            id: `fb-save-pick-${pick.ko}`,
            label: `Save "${pick.ko}" to Flashcard`,
            actionType: 'save_flashcard',
            payload: `${pick.ko}|${pick.roman}|${pick.meaning}`,
          },
          {
            id: 'fb-open-fc-prac',
            label: 'Open Flashcard Review',
            actionType: 'open_flashcard',
            payload: 'all',
          },
        ],
        engine: 'rule-fallback',
      },
      ko: {
        text: `"${lessonLabel}" 복습 퀴즈예요! "${pick.ko}"의 발음과 뜻이 무엇일까요?`,
        steps: [
          `발음 힌트: ${pick.roman}`,
          '또는 한국어 문장을 직접 입력해 주시면 확인해 드릴게요!',
        ],
        actions: [
          {
            id: `fb-save-pick-${pick.ko}`,
            label: `"${pick.ko}" 플래시카드에 저장`,
            actionType: 'save_flashcard',
            payload: `${pick.ko}|${pick.roman}|${pick.meaning}`,
          },
          {
            id: 'fb-open-fc-prac',
            label: '플래시카드 복습 열기',
            actionType: 'open_flashcard',
            payload: 'all',
          },
        ],
        engine: 'rule-fallback',
      },
      ja: {
        text: `「${lessonLabel}」のミニクイズです！「${pick.ko}」の読み方と意味は何でしょうか？`,
        steps: [
          `発音ヒント: ${pick.roman}`,
          'または韓国語の文を入力していただければチェックします！',
        ],
        actions: [
          {
            id: `fb-save-pick-${pick.ko}`,
            label: `「${pick.ko}」を単語帳に保存`,
            actionType: 'save_flashcard',
            payload: `${pick.ko}|${pick.roman}|${pick.meaning}`,
          },
          {
            id: 'fb-open-fc-prac',
            label: 'フラッシュカードを開く',
            actionType: 'open_flashcard',
            payload: 'all',
          },
        ],
        engine: 'rule-fallback',
      },
      zh: {
        text: `一起来快速练习“${lessonLabel}”吧！“${pick.ko}”的读音和意思是什么？`,
        steps: [
          `发音提示：${pick.roman}`,
          '或者直接输入任意韩语句子，我来帮你检查！',
        ],
        actions: [
          {
            id: `fb-save-pick-${pick.ko}`,
            label: `保存“${pick.ko}”到闪卡`,
            actionType: 'save_flashcard',
            payload: `${pick.ko}|${pick.roman}|${pick.meaning}`,
          },
          {
            id: 'fb-open-fc-prac',
            label: '打开闪卡复习',
            actionType: 'open_flashcard',
            payload: 'all',
          },
        ],
        engine: 'rule-fallback',
      },
    }
    return byLang[language]
  }

  const guideByLang: Record<Exclude<AiLanguageCode, 'vi'>, AiReplyPayload> = {
    en: {
      text: `Hi! I'm AI 쌤. You're currently on "${lessonLabel}" (${progress}%)${
        ctx.dueFlashcardsCount > 0 ? ` with ${ctx.dueFlashcardsCount} SRS cards due` : ''
      }. Complete a 25-min Pomodoro (+100 XP) and score ≥80% on the final quiz to unlock the next lesson!`,
      steps: [
        'Start a 25-minute Pomodoro session to earn +100 XP.',
        'Review due SRS flashcards before taking the final lesson quiz (≥80% to pass).',
      ],
      actions: [
        {
          id: 'fb-def-pomo',
          label: 'Start 25m Pomodoro',
          actionType: 'start_pomodoro',
          payload: 'focus',
        },
        {
          id: 'fb-def-quiz',
          label: 'Open Final Quiz',
          actionType: 'open_quiz',
          payload: String(ctx.lessonId || ''),
        },
      ],
      engine: 'rule-fallback',
    },
    ko: {
      text: `안녕하세요! HANGO 학습 도우미 AI 쌤입니다. 현재 "${lessonLabel}" (${progress}%)을(를) 학습 중이에요. 25분 뽀모도로 완료(+100 XP) 후 마무리 퀴즈 80% 이상을 달성하면 다음 단계가 열립니다!`,
      steps: [
        '25분 뽀모도로를 완료해 +100 XP와 스트릭을 유지하세요.',
        '마무리 퀴즈 전 복습할 SRS 플래시카드를 먼저 확인해 보세요.',
      ],
      actions: [
        {
          id: 'fb-def-pomo',
          label: '25분 뽀모도로 시작',
          actionType: 'start_pomodoro',
          payload: 'focus',
        },
        {
          id: 'fb-def-quiz',
          label: '마무리 퀴즈 열기',
          actionType: 'open_quiz',
          payload: String(ctx.lessonId || ''),
        },
      ],
      engine: 'rule-fallback',
    },
    ja: {
      text: `こんにちは！HANGOのAI 쌤です。現在「${lessonLabel}」（進捗 ${progress}%）を学習中です。25分ポモドーロ完了（+100 XP）と修了テスト80%以上で次のレッスンが解放されます！`,
      steps: [
        '25分ポモドーロを完了して +100 XP を獲得しましょう。',
        'テスト前に期限の来たSRSフラッシュカードを復習すると効果的です。',
      ],
      actions: [
        {
          id: 'fb-def-pomo',
          label: '25分ポモドーロ開始',
          actionType: 'start_pomodoro',
          payload: 'focus',
        },
        {
          id: 'fb-def-quiz',
          label: '修了テストを開く',
          actionType: 'open_quiz',
          payload: String(ctx.lessonId || ''),
        },
      ],
      engine: 'rule-fallback',
    },
    zh: {
      text: `你好！我是 HANGO 学习助手 AI 쌤。你当前正在学习“${lessonLabel}”（进度 ${progress}%）。完成 25 分钟番茄钟（+100 XP）并在课后测验达到 ≥80% 即可解锁下一课！`,
      steps: [
        '完成一个 25 分钟番茄钟即可获得 +100 XP 并保持连续学习记录。',
        '测验前先复习到期的 SRS 闪卡，通过率会更高。',
      ],
      actions: [
        {
          id: 'fb-def-pomo',
          label: '开始 25 分钟番茄钟',
          actionType: 'start_pomodoro',
          payload: 'focus',
        },
        {
          id: 'fb-def-quiz',
          label: '打开课后测验',
          actionType: 'open_quiz',
          payload: String(ctx.lessonId || ''),
        },
      ],
      engine: 'rule-fallback',
    },
  }
  return guideByLang[language]
}

export function getFallbackAiSsemReply(
  mode: ChatMode,
  rawMessage: string,
  ctx: StudyContext,
  language: AiLanguageCode = 'vi',
): AiReplyPayload {
  if (language !== 'vi') {
    return getMultilingualFallbackAiSsemReply(mode, rawMessage, ctx, language)
  }
  const msg = normalizeText(rawMessage)
  const lessonLabel = ctx.lessonTitle || 'buổi học hiện tại'
  const progress = Math.round(ctx.progressPercent || 0)

  if (mode === 'guide') {
    // 1. Hỏi về XP / Streak / Pomodoro
    if (
      msg.includes('xp') ||
      msg.includes('streak') ||
      msg.includes('pomodoro') ||
      msg.includes('điểm') ||
      msg.includes('25')
    ) {
      const steps = [
        'Hoàn thành trọn 1 phiên Pomodoro 25 phút (không reset giữa chừng) để nhận +100 XP và giữ Streak.',
        'Sau mỗi 4 phiên tập trung, đồng hồ tự chuyển sang Nghỉ dài 15 phút để nạp lại năng lượng.',
        'Bạn có thể ghim mục tiêu và chuyển sang Lộ trình/Flashcard — đồng hồ và nhạc nền vẫn chạy xuyên suốt.',
      ]
      return {
        text: `Quy tắc tính thưởng trên HANGO rất rõ ràng: mỗi phiên Pomodoro 25 phút trọn vẹn tặng +100 XP${
          ctx.userStreak ? ` (chuỗi hiện tại của bạn: ${ctx.userStreak} ngày)` : ''
        }. Đạt ≥80% Bài kiểm tra cuối buổi lần đầu được thưởng thêm +50 XP!`,
        steps,
        actions: [
          {
            id: 'fb-start-pomo',
            label: ctx.pomodoroStatus === 'running' ? 'Pomodoro đang chạy' : 'Bắt đầu Pomodoro 25p',
            actionType: 'start_pomodoro',
            payload: 'focus',
          },
          {
            id: 'fb-open-quiz',
            label: 'Mở bài kiểm tra cuối buổi',
            actionType: 'open_quiz',
            payload: String(ctx.lessonId || ''),
          },
        ],
        engine: 'rule-fallback',
      }
    }

    // 2. Hỏi "còn gì để chốt buổi?" / bước tiếp theo / tiến độ
    if (
      msg.includes('chốt buổi') ||
      msg.includes('tiếp theo') ||
      msg.includes('làm gì') ||
      msg.includes('tiến độ') ||
      msg.includes('mở khóa') ||
      msg.includes('kiểm tra')
    ) {
      const pendingText =
        ctx.pendingItems.length > 0
          ? ctx.pendingItems.join(', ')
          : progress >= 70
            ? 'Bài kiểm tra cuối buổi (đạt ≥ 80%)'
            : 'Hoàn thành nội dung học & Flashcard của buổi'

      const steps = [
        `Buổi hiện tại: ${lessonLabel} (đang đạt ${progress}%).`,
        `Mục cần hoàn tất tiếp theo: ${pendingText}.`,
        ctx.dueFlashcardsCount > 0
          ? `Bạn đang có ${ctx.dueFlashcardsCount} thẻ Flashcard SRS đến hạn — nên ôn nhanh 5–10 phút trước khi làm kiểm tra.`
          : 'Đạt tối thiểu 80% ở Bài kiểm tra cuối buổi (10 câu) để chốt buổi và mở khóa bài kế tiếp.',
      ]

      const actions: AiReplyPayload['actions'] = [
        {
          id: 'fb-quiz-next',
          label: 'Mở bài kiểm tra cuối buổi',
          actionType: 'open_quiz',
          payload: String(ctx.lessonId || ''),
        },
      ]
      if (ctx.dueFlashcardsCount > 0) {
        actions.push({
          id: 'fb-srs-next',
          label: `Ôn ${ctx.dueFlashcardsCount} thẻ SRS đến hạn`,
          actionType: 'open_flashcard',
          payload: 'due',
        })
      }
      if (ctx.pomodoroStatus !== 'running') {
        actions.push({
          id: 'fb-pomo-next',
          label: 'Bắt đầu Pomodoro 25p',
          actionType: 'start_pomodoro',
          payload: 'focus',
        })
      }

      return {
        text: `Bạn đang ở "${lessonLabel}" với tiến độ ${progress}%. Chỉ cần hoàn tất các bước bên dưới là chốt xong buổi học ngay!`,
        steps,
        actions: actions.slice(0, 3),
        engine: 'rule-fallback',
      }
    }

    // 3. Hỏi về Flashcard / SRS
    if (msg.includes('flashcard') || msg.includes('srs') || msg.includes('từ vựng') || msg.includes('ôn thẻ')) {
      return {
        text: `HANGO dùng thuật toán SRS (Quên / Khó / Nhớ) để tự tính ngày ôn tiếp theo. Hiện bạn có ${ctx.dueFlashcardsCount} thẻ đến hạn ôn hôm nay.`,
        steps: [
          'Chọn "Quên" nếu chưa nhớ để thẻ quay lại sớm.',
          'Chọn "Khó" hoặc "Nhớ" để giãn khoảng cách ôn tập dài hơn.',
          'Ôn thẻ SRS trước khi làm bài kiểm tra giúp tăng tỷ lệ đạt ≥80%.',
        ],
        actions: [
          {
            id: 'fb-open-fc',
            label: 'Mở Flashcard SRS',
            actionType: 'open_flashcard',
            payload: 'due',
          },
          {
            id: 'fb-switch-practice',
            label: 'Đố nhanh từ vựng ngay',
            actionType: 'practice_vowels',
            payload: 'drill',
          },
        ],
        engine: 'rule-fallback',
      }
    }

    // 4. Guardrail cho tính năng không có trong HANGO
    if (
      msg.includes('livestream') ||
      msg.includes('gia sư 1-1') ||
      msg.includes('gọi video') ||
      msg.includes('nạp tiền') ||
      msg.includes('thanh toán')
    ) {
      return {
        text: 'Hiện tại HANGO là nền tảng tự học tiếng Hàn miễn phí (chưa có tính năng gọi video/livestream hay thanh toán). Bạn có thể luyện giao tiếp miễn phí qua AI Chat, Phát âm và Luyện viết ô ly ngay trong ứng dụng nhé!',
        steps: [
          'Dùng Lộ trình 7 chặng để học bài bản từ Hangeul đến TOPIK 6급.',
          'Dùng Phòng học Pomodoro + Flashcard SRS để ghi nhớ bền vững.',
        ],
        actions: [
          {
            id: 'fb-guard-pomo',
            label: 'Bắt đầu Pomodoro 25p',
            actionType: 'start_pomodoro',
            payload: 'focus',
          },
        ],
        engine: 'rule-fallback',
      }
    }

    // 5. Mặc định cho chế độ Guide
    return {
      text: `Chào bạn! Mình là AI 쌤 của HANGO. Bạn đang học "${lessonLabel}" (${progress}%)${
        ctx.dueFlashcardsCount > 0 ? ` và có ${ctx.dueFlashcardsCount} thẻ SRS đến hạn` : ''
      }. Bạn muốn mình gợi ý bước tiếp theo hay giải thích luật XP/Pomodoro/TOPIK nào?`,
      steps: [
        'Hỏi: "Còn gì để chốt buổi học hôm nay?"',
        'Hỏi: "Cách nhận +100 XP và giữ Streak?"',
        'Hoặc chuyển sang tab "Luyện tập tiếng Hàn" để đố nhanh từ vựng & nguyên âm!',
      ],
      actions: [
        {
          id: 'fb-def-pomo',
          label: 'Bắt đầu Pomodoro 25p',
          actionType: 'start_pomodoro',
          payload: 'focus',
        },
        {
          id: 'fb-def-quiz',
          label: 'Mở bài kiểm tra cuối buổi',
          actionType: 'open_quiz',
          payload: String(ctx.lessonId || ''),
        },
        {
          id: 'fb-def-fc',
          label: 'Ôn thẻ Flashcard SRS',
          actionType: 'open_flashcard',
          payload: 'due',
        },
      ],
      engine: 'rule-fallback',
    }
  }

  // ==================== MODE: PRACTICE (Luyện tập tiếng Hàn) ====================
  // 1. Phân biệt cặp nguyên âm hay nhầm (ㅗ/ㅛ, ㅜ/ㅠ, ㅡ/ㅣ)
  if (
    msg.includes('ㅗ') ||
    msg.includes('ㅛ') ||
    msg.includes('ㅜ') ||
    msg.includes('ㅠ') ||
    msg.includes('ㅡ') ||
    msg.includes('ㅣ') ||
    msg.includes('nguyên âm')
  ) {
    return {
      text: 'Mẹo phân biệt 5 nguyên âm cơ bản 2 cực nhanh: nét hướng LÊN là nhóm O (ㅗ: o, ㅛ: yo), nét hướng XUỐNG là nhóm U (ㅜ: u, ㅠ: yu), gạch ngang là ㅡ (ư), gạch dọc là ㅣ (i).',
      steps: [
        'ㅗ (o) có 1 nét lên · ㅛ (yo) có 2 nét lên → Ví dụ: 오이 (o-i: dưa chuột), 요리 (yo-ri: nấu ăn).',
        'ㅜ (u) có 1 nét xuống · ㅠ (yu) có 2 nét xuống → Ví dụ: 우유 (u-yu: sữa).',
        'Thử trả lời ngay: "우유" đọc là gì và có nghĩa là gì?',
      ],
      actions: [
        {
          id: 'fb-save-uyu',
          label: 'Lưu "우유 (Sữa)" vào Flashcard',
          actionType: 'save_flashcard',
          payload: '우유|u-yu|Sữa (ㅜ: u, ㅠ: yu)',
        },
        {
          id: 'fb-more-vowels',
          label: 'Đố thêm câu nguyên âm',
          actionType: 'practice_vowels',
          payload: 'next',
        },
      ],
      engine: 'rule-fallback',
    }
  }

  // 2. Kiểm tra người dùng trả lời câu đố nhanh (우유 / 오이 / 오리 / 요리 / 안녕하세요)
  for (const item of QUICK_PRACTICE_POOL) {
    const meaningLower = item.meaning.toLowerCase()
    if (
      msg.includes(item.ko) ||
      msg.includes(item.roman.replace(/-/g, '')) ||
      msg.includes(item.roman) ||
      (meaningLower.length >= 3 && msg.includes(meaningLower.split('/')[0].trim()))
    ) {
      return {
        text: `Chính xác! "${item.ko}" [${item.roman}] có nghĩa là "${item.meaning}". ${item.tip}`,
        steps: [
          `Cách đọc chuẩn: ${item.ko} → ${item.roman}`,
          'Bạn có thể bấm nút bên dưới để lưu ngay vào Flashcard hoặc thử câu đố tiếp theo!',
        ],
        actions: [
          {
            id: `fb-save-${item.ko}`,
            label: `Lưu "${item.ko}" vào Flashcard`,
            actionType: 'save_flashcard',
            payload: `${item.ko}|${item.roman}|${item.meaning}`,
          },
          {
            id: 'fb-next-drill',
            label: 'Đố tiếp câu khác',
            actionType: 'practice_vowels',
            payload: 'next',
          },
        ],
        engine: 'rule-fallback',
      }
    }
  }

  // 3. Nếu người dùng gõ câu tiếng Hàn để nhờ sửa lỗi
  if (/[\uAC00-\uD7A3]/.test(rawMessage)) {
    const trimmed = rawMessage.trim()
    const endsPolite = /(요|니다|세요)[.?!]?$/.test(trimmed)
    return {
      text: endsPolite
        ? `Câu "${trimmed}" của bạn có đuôi lịch sự chuẩn rồi đó! Rất tự nhiên cho giao tiếp hàng ngày.`
        : `Mình nhận được câu "${trimmed}". Gợi ý nhỏ: để lịch sự hơn trong giao tiếp hàng ngày, bạn nhớ thêm đuôi "-아요/어요" hoặc "-이에요/예요" ở cuối câu nhé!`,
      steps: [
        'Kiểm tra khoảng cách giữa chủ ngữ/tân ngữ và động từ.',
        'Đọc to lại câu 2 lần để luyện phản xạ phát âm chuẩn.',
      ],
      actions: [
        {
          id: 'fb-save-sentence',
          label: 'Lưu mẫu câu vào Flashcard',
          actionType: 'save_flashcard',
          payload: `${trimmed.slice(0, 30)}||Mẫu câu luyện cùng AI 쌤`,
        },
        {
          id: 'fb-practice-more',
          label: 'Đố nhanh từ theo bài học',
          actionType: 'practice_vowels',
          payload: 'next',
        },
      ],
      engine: 'rule-fallback',
    }
  }

  // 4. Mặc định ở chế độ Practice: xoay vòng tuần tự 30 câu đố để không bị lặp lại
  const pick = QUICK_PRACTICE_POOL[practiceCursor % QUICK_PRACTICE_POOL.length]
  practiceCursor += 1
  const weakHint =
    ctx.weakPoints.length > 0
      ? ` (mình thấy bạn đang cần ôn kỹ: ${ctx.weakPoints.slice(0, 3).join(', ')})`
      : ''

  return {
    text: `Cùng AI 쌤 luyện nhanh theo "${lessonLabel}"${weakHint} nhé! ${pick.question}`,
    steps: [
      'Gõ nghĩa tiếng Việt hoặc cách đọc phiên âm để mình chấm ngay.',
      'Hoặc gõ 1 câu tiếng Hàn ngắn bất kỳ để mình sửa lỗi giúp bạn!',
    ],
    actions: [
      {
        id: `fb-save-pick-${pick.ko}`,
        label: `Lưu "${pick.ko}" vào Flashcard`,
        actionType: 'save_flashcard',
        payload: `${pick.ko}|${pick.roman}|${pick.meaning}`,
      },
      {
        id: 'fb-open-fc-prac',
        label: 'Mở Flashcard ôn tập',
        actionType: 'open_flashcard',
        payload: 'all',
      },
    ],
    engine: 'rule-fallback',
  }
}
