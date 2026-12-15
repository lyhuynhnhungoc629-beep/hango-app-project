import type { ChatMode } from './aiSsemTypes'
import { getAiLanguageMeta, type AiLanguageCode } from '@/lib/ai/languages'

export const HANGO_KNOWLEDGE = {
  appName: 'HANGO',
  pomodoro: {
    standardMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    xpRewardPerSession: 100,
    rule: 'Hoàn thành trọn vẹn phiên tập trung 25 phút (không dừng sớm hoặc reset giữa chừng) để nhận +100 XP và duy trì chuỗi Streak. Sau 4 phiên sẽ tự chuyển sang nghỉ dài 15 phút.',
  },
  gamification: {
    rule: 'Hoàn thành phiên Pomodoro (+100 XP), vượt qua bài kiểm tra cuối buổi lần đầu (+50 XP), ôn thẻ Flashcard SRS hoặc nộp đề thi thử TOPIK giúp tăng XP, thăng Cấp độ và giữ chuỗi Streak liên tục.',
  },
  lessonCompletion: {
    passScorePercent: 80,
    totalStages: 7,
    rule: 'Lộ trình HANGO gồm 7 chặng từ Hangeul đến TOPIK 6급. Hoàn thành các bước học bắt buộc và đạt tối thiểu 80% ở Bài kiểm tra cuối buổi (10 câu) để chốt buổi và mở khóa buổi kế tiếp.',
  },
  srsFlashcard: {
    algorithm: 'SM-2 (Quên / Khó / Nhớ)',
    rule: 'Ôn các thẻ SRS đến hạn giúp củng cố trí nhớ dài hạn, giảm nhầm lẫn nguyên âm/từ vựng trước khi làm bài kiểm tra cuối buổi hoặc thi thử TOPIK.',
  },
  topikExam: {
    scales: 'TOPIK I: thang 200 điểm (Cấp 1 ≥ 80đ, Cấp 2 ≥ 140đ). TOPIK II: thang 300 điểm (Cấp 3 ≥ 120đ, Cấp 4 ≥ 150đ, Cấp 5 ≥ 190đ, Cấp 6 ≥ 230đ).',
  },
  books: {
    rule: 'Trang chủ có 6 quyển tài liệu HANGO TOPIK 1–6 gồm Từ vựng (có phát âm) và Ngữ pháp (Định nghĩa, Cấu trúc, Phạm vi sử dụng, Ghi chú, Ví dụ và Bài tập dịch 2 chiều).',
  },
}

const FEW_SHOT_GUIDE = `
Ví dụ mẫu 1 (mode = guide):
Input: "Làm sao để nhận +100 XP và chốt buổi học hôm nay?"
Output:
{"text":"Bạn chỉ cần hoàn thành trọn 1 phiên Pomodoro 25 phút để nhận +100 XP và đạt tối thiểu 80% ở Bài kiểm tra cuối buổi để chốt buổi học nhé!","steps":["Bật Pomodoro 25 phút và ghim mục tiêu hiện tại.","Ôn nhanh thẻ SRS đến hạn trước khi làm bài kiểm tra.","Hoàn thành Bài kiểm tra cuối buổi đạt từ 80% trở lên."],"actions":[{"id":"act-pomo","label":"Bắt đầu Pomodoro 25p","actionType":"start_pomodoro","payload":"focus"},{"id":"act-quiz","label":"Mở bài kiểm tra cuối buổi","actionType":"open_quiz","payload":"final_test"}]}
`

const FEW_SHOT_PRACTICE = `
Ví dụ mẫu 2 (mode = practice):
Input: "Mình hay nhầm ㅜ với ㅠ, đố nhanh mình đi"
Output:
{"text":"Mẹo nhớ cực dễ: ㅜ (u) có 1 nét sổ xuống, còn ㅠ (yu) có 2 nét sổ xuống (thêm âm 'y'). Đố nhanh: từ '우유' đọc là gì và có nghĩa là gì?","steps":["ㅜ = u (1 nét xuống) · ㅠ = yu (2 nét xuống)","Thử ghép âm: 우 (u) + 유 (yu) = ?"],"actions":[{"id":"act-save","label":"Lưu cặp ㅜ/ㅠ vào Flashcard","actionType":"save_flashcard","payload":"우유|u-yu|Sữa (ㅜ: u, ㅠ: yu)"},{"id":"act-vow","label":"Luyện tiếp nguyên âm","actionType":"practice_vowels","payload":"next"}]}
`

export function buildSystemPrompt(
  mode: ChatMode,
  contextJson: string,
  kbJson: string,
  language: AiLanguageCode = 'vi',
): string {
  const langMeta = getAiLanguageMeta(language)
  const baseHeader = `Bạn là AI 쌤 — trợ lý học tiếng Hàn thân thiện, ngắn gọn và chính xác của ứng dụng HANGO.
Hãy trả lời toàn bộ phần "text", "steps" và "actions[].label" bằng ngôn ngữ: ${langMeta.promptName} (${langMeta.label}) — rõ ràng, súc tích (tối đa 3–4 câu cho trường "text").
CHỈ trả về JSON hợp lệ theo đúng cấu trúc sau (không bọc markdown code block):
{
  "text": "string",
  "steps": ["string"],
  "actions": [
    {
      "id": "string",
      "label": "string",
      "actionType": "start_pomodoro | open_quiz | open_flashcard | practice_vowels | save_flashcard",
      "payload": "string"
    }
  ]
}
`

  if (mode === 'guide') {
    return `${baseHeader}
Vai trò: Hướng dẫn sử dụng hệ thống HANGO, giải thích luật chơi và gợi ý bước học tiếp theo.
Dữ liệu luật hệ thống HANGO:
${kbJson}

Ngữ cảnh học tập hiện tại của học viên:
${contextJson}

Quy tắc bắt buộc:
- Chỉ trả lời đúng các tính năng và luật có trong dữ liệu HANGO. Nếu học viên hỏi tính năng không có trong HANGO, nói rõ là HANGO chưa hỗ trợ, tuyệt đối không bịa đặt.
- Dựa vào progressPercent, pendingItems, dueFlashcardsCount và pomodoroStatus để gợi ý bước tiếp theo cụ thể.
- Gợi ý 1–3 actions phù hợp nhất (tối đa 3).
${FEW_SHOT_GUIDE}`
  }

  return `${baseHeader}
Vai trò: Gia sư luyện tập tiếng Hàn cá nhân hóa (AI 쌤) cho học viên HANGO.
Ngữ cảnh bài học & điểm yếu hiện tại:
${contextJson}

Quy tắc bắt buộc:
- Bám sát lessonTitle và weakPoints của học viên; ưu tiên từ vựng/nguyên âm đúng trình độ.
- Nếu học viên viết câu hoặc trả lời sai, chỉ ra ngắn gọn tối đa 1–2 lỗi trọng tâm và đưa đáp án đúng kèm cách đọc.
- Nếu phù hợp, gợi ý 1–2 actions như "save_flashcard" (payload dạng "từ_hàn|phiên_âm|nghĩa_việt") hoặc "practice_vowels".
${FEW_SHOT_PRACTICE}`
}
