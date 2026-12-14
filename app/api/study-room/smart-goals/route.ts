import { NextResponse } from 'next/server'
import { authenticateRequest, getUserProgress } from '@/lib/backend/user-store'
import { getContinueLearningTargetForUser } from '@/lib/backend/learning-path-service'

export interface SmartGoalSuggestion {
  id: string
  title: string
  reason: string
  estimatedMinutes: number
  pomodoroLabel: string
  category: 'roadmap' | 'flashcard' | 'topik' | 'practice'
  href?: string
  lessonId?: number
  lessonTitle?: string
  activityType?: string
}

interface RuleContext {
  levelBadge: string
  levelTitle: string
  lessonId: number
  lessonNumber?: number
  lessonTitle: string
  lessonProgressPercent: number
  activityType: string
  activityTitle: string
  dueCardsCount: number
  hardCardsCount: number
  learnedCardsCount: number
  latestTopikScore: string | null
  plannedSessions: number
}

function formatPomodoroLabel(minutes: number): string {
  if (minutes >= 25) {
    const sessions = Math.round((minutes / 25) * 10) / 10
    return `~${sessions} phiên Pomodoro (${minutes}p)`
  }
  return `${minutes} phút`
}

function buildRuleBasedSmartGoals(ctx: RuleContext): SmartGoalSuggestion[] {
  const numPrefix = ctx.lessonNumber ? `Buổi ${ctx.lessonNumber}: ` : ''
  const fullLesson = `${numPrefix}${ctx.lessonTitle}`
  const totalBudget = ctx.plannedSessions * 25
  const goals: SmartGoalSuggestion[] = []

  // Mục tiêu 1: Dựa trực tiếp vào tiến độ % và bước kế tiếp của buổi học hiện tại
  if (ctx.lessonProgressPercent >= 70 || ctx.activityType === 'final_test') {
    const mins = totalBudget <= 25 ? 10 : 15
    goals.push({
      id: `smart-final-${ctx.lessonId}`,
      title: `Hoàn thành Bài kiểm tra cuối buổi (đạt ≥80%) — ${fullLesson}`,
      reason: `Bạn đã hoàn thành ${ctx.lessonProgressPercent}% buổi học, chỉ còn bước kiểm tra để chốt buổi và mở khóa bài tiếp theo.`,
      estimatedMinutes: mins,
      pomodoroLabel: formatPomodoroLabel(mins),
      category: 'roadmap',
      href: `/learning-path?lessonId=${ctx.lessonId}&activity=final_test`,
      lessonId: ctx.lessonId,
      lessonTitle: fullLesson,
      activityType: 'final_test',
    })
  } else {
    const mins = totalBudget <= 25 ? 15 : 25
    goals.push({
      id: `smart-core-${ctx.lessonId}`,
      title: `Học trọn vẹn phần "${ctx.activityTitle}" — ${fullLesson}`,
      reason: `Buổi học hiện đạt ${ctx.lessonProgressPercent}%. Hoàn tất bước này sẽ giúp bạn nắm chắc nền tảng trước khi làm bài kiểm tra.`,
      estimatedMinutes: mins,
      pomodoroLabel: formatPomodoroLabel(mins),
      category: 'roadmap',
      href: `/learning-path?lessonId=${ctx.lessonId}&activity=${encodeURIComponent(ctx.activityType || 'theory')}`,
      lessonId: ctx.lessonId,
      lessonTitle: fullLesson,
      activityType: ctx.activityType || 'theory',
    })
  }

  // Mục tiêu 2: Dựa trên thẻ Flashcard SRS quá hạn / dễ nhầm
  if (ctx.dueCardsCount > 0 || ctx.hardCardsCount > 0) {
    const count = Math.min(20, Math.max(8, ctx.dueCardsCount + ctx.hardCardsCount))
    const mins = count >= 15 ? 15 : 10
    goals.push({
      id: `smart-srs-due-${Date.now()}`,
      title: `Ôn ${count} thẻ Flashcard đến hạn & dễ nhầm`,
      reason:
        ctx.hardCardsCount > 0
          ? `Bạn đang có ${ctx.dueCardsCount} thẻ đến hạn và ${ctx.hardCardsCount} từ dễ nhầm cần củng cố theo chu kỳ SRS.`
          : `Bạn đang có ${ctx.dueCardsCount} thẻ Flashcard đến hạn ôn hôm nay để không bị quên từ.`,
      estimatedMinutes: mins,
      pomodoroLabel: formatPomodoroLabel(mins),
      category: 'flashcard',
      href: '/flashcard',
    })
  } else {
    const mins = 10
    goals.push({
      id: `smart-lesson-fc-${ctx.lessonId}`,
      title: `Luyện Flashcard & phát âm từ mới — ${fullLesson}`,
      reason: `Củng cố nhanh mặt chữ và cách đọc chuẩn của ${fullLesson} ngay trong 10 phút giúp tăng độ nhớ gấp đôi.`,
      estimatedMinutes: mins,
      pomodoroLabel: formatPomodoroLabel(mins),
      category: 'flashcard',
      href: `/learning-path?lessonId=${ctx.lessonId}&activity=flashcard`,
      lessonId: ctx.lessonId,
      lessonTitle: fullLesson,
      activityType: 'flashcard',
    })
  }

  // Mục tiêu 3: Cân đối theo quỹ thời gian Pomodoro học viên chọn (25p / 50p / 75p)
  if (ctx.plannedSessions >= 2) {
    const mins = ctx.plannedSessions >= 3 ? 25 : 15
    goals.push({
      id: `smart-practice-${ctx.lessonId}`,
      title:
        ctx.lessonProgressPercent >= 70
          ? `Luyện viết ô ly & trắc nghiệm củng cố — ${fullLesson}`
          : `Làm nhanh bộ Trắc nghiệm luyện tập — ${fullLesson}`,
      reason: `Quỹ học ${totalBudget} phút hôm nay đủ để bạn kết hợp thêm luyện tập thực hành, đảm bảo đạt điểm cao ở bài kiểm tra.`,
      estimatedMinutes: mins,
      pomodoroLabel: formatPomodoroLabel(mins),
      category: 'practice',
      href: `/learning-path?lessonId=${ctx.lessonId}&activity=${ctx.lessonProgressPercent >= 70 ? 'writing_sheet' : 'practice_quiz'}`,
      lessonId: ctx.lessonId,
      lessonTitle: fullLesson,
      activityType: ctx.lessonProgressPercent >= 70 ? 'writing_sheet' : 'practice_quiz',
    })
  } else {
    goals.push({
      id: `smart-ai-pronounce-${Date.now()}`,
      title: 'Luyện phát âm tiếng Hàn 5 phút với AI',
      reason: 'Phiên ngắn 5 phút giúp hoàn thiện phản xạ nghe - nói tiếng Hàn vừa khít trong 1 phiên Pomodoro 25 phút.',
      estimatedMinutes: 5,
      pomodoroLabel: '5 phút',
      category: 'practice',
      href: '/ai?tab=pronounce',
    })
  }

  return goals.slice(0, 3)
}

async function generateGoalsWithGemini(
  ctx: RuleContext,
  fallbackGoals: SmartGoalSuggestion[],
): Promise<SmartGoalSuggestion[] | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) return null

  const numPrefix = ctx.lessonNumber ? `Buổi ${ctx.lessonNumber}: ` : ''
  const fullLesson = `${numPrefix}${ctx.lessonTitle}`
  const totalBudget = ctx.plannedSessions * 25

  const prompt = `Bạn là trợ lý học tiếng Hàn HANGO theo phương pháp SMART & Micro-learning.
Hãy đề xuất đúng 3 mục tiêu học tập ngắn gọn, làm được ngay bằng tiếng Việt dựa trên dữ liệu thực tế của học viên:
- Chặng hiện tại: ${ctx.levelBadge} (${ctx.levelTitle})
- Buổi học hiện tại: ${fullLesson} (tiến độ: ${ctx.lessonProgressPercent}%)
- Bước học kế tiếp: ${ctx.activityTitle} (${ctx.activityType})
- Flashcard SRS: ${ctx.dueCardsCount} thẻ đến hạn, ${ctx.hardCardsCount} thẻ dễ nhầm, tổng đã học ${ctx.learnedCardsCount} từ
- Điểm TOPIK gần nhất: ${ctx.latestTopikScore || 'Chưa thi'}
- Thời gian học dự kiến hôm nay: ${ctx.plannedSessions} phiên Pomodoro (${totalBudget} phút)

Trả về JSON array gồm đúng 3 phần tử có cấu trúc:
[
  {
    "title": "Tên mục tiêu cụ thể, ngắn gọn (<= 75 ký tự)",
    "reason": "Lý do cá nhân hóa ngắn gọn (1 câu)",
    "estimatedMinutes": 10,
    "category": "roadmap" | "flashcard" | "topik" | "practice"
  }
]
Tổng estimatedMinutes của 3 mục tiêu nên gần bằng ${totalBudget} phút.`

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8500)

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: 'application/json',
          },
        }),
      },
    )

    if (!res.ok) return null
    const json = await res.json()
    const rawText: string = json?.candidates?.[0]?.content?.parts?.[0]?.text || ''
    if (!rawText) return null

    const parsed = JSON.parse(rawText)
    if (!Array.isArray(parsed) || parsed.length === 0) return null

    return parsed.slice(0, 3).map((item, idx) => {
      const fb = fallbackGoals[idx] || fallbackGoals[0]
      const mins = Math.max(5, Math.min(50, Math.round(Number(item.estimatedMinutes) || fb.estimatedMinutes)))
      const cat = (['roadmap', 'flashcard', 'topik', 'practice'].includes(item.category)
        ? item.category
        : fb.category) as SmartGoalSuggestion['category']

      const href =
        cat === 'roadmap'
          ? `/learning-path?lessonId=${ctx.lessonId}&activity=${encodeURIComponent(ctx.activityType || 'theory')}`
          : cat === 'flashcard'
            ? '/flashcard'
            : cat === 'topik'
              ? '/topik'
              : '/ai?tab=pronounce'

      return {
        id: `ai-goal-${Date.now()}-${idx}`,
        title: String(item.title || fb.title).trim().slice(0, 100),
        reason: String(item.reason || fb.reason).trim().slice(0, 180),
        estimatedMinutes: mins,
        pomodoroLabel: formatPomodoroLabel(mins),
        category: cat,
        href,
        lessonId: cat === 'roadmap' ? ctx.lessonId : fb.lessonId,
        lessonTitle: cat === 'roadmap' ? fullLesson : fb.lessonTitle,
        activityType: cat === 'roadmap' ? ctx.activityType : fb.activityType,
      }
    })
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function generateGoalsWithFastApi(
  ctx: RuleContext,
  fallbackGoals: SmartGoalSuggestion[],
): Promise<SmartGoalSuggestion[] | null> {
  const baseUrl = (process.env.FASTAPI_AI_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 7000)

  try {
    const res = await fetch(`${baseUrl}/ai/smart-goals`, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lessonTitle: ctx.lessonTitle,
        stageName: `${ctx.levelBadge} - ${ctx.levelTitle}`,
        progressPercent: ctx.lessonProgressPercent,
        dueFlashcardsCount: ctx.dueCardsCount,
        targetSessions: ctx.plannedSessions,
        weakPoints: ctx.hardCardsCount > 0 ? [`${ctx.hardCardsCount} thẻ SRS dễ nhầm`] : [],
      }),
    })
    if (!res.ok) return null
    const data = (await res.json()) as {
      ok?: boolean
      source?: string
      goals?: Array<{ title?: string; reason?: string; estimatedMinutes?: number; category?: string }>
    }
    if (!data?.ok || !Array.isArray(data.goals) || data.goals.length === 0) return null
    if (data.source === 'fastapi-rule-fallback') return null

    const numPrefix = ctx.lessonNumber ? `Buổi ${ctx.lessonNumber}: ` : ''
    const fullLesson = `${numPrefix}${ctx.lessonTitle}`

    return data.goals.slice(0, 3).map((item, idx) => {
      const fb = fallbackGoals[idx] || fallbackGoals[0]
      const mins = Math.max(5, Math.min(50, Math.round(Number(item.estimatedMinutes) || fb.estimatedMinutes)))
      const cat: SmartGoalSuggestion['category'] =
        item.category === 'flashcard'
          ? 'flashcard'
          : item.category === 'quiz'
            ? 'roadmap'
            : fb.category
      return {
        id: `fastapi-goal-${Date.now()}-${idx}`,
        title: String(item.title || fb.title).trim().slice(0, 100),
        reason: String(item.reason || fb.reason).trim().slice(0, 180),
        estimatedMinutes: mins,
        pomodoroLabel: formatPomodoroLabel(mins),
        category: cat,
        href: fb.href,
        lessonId: cat === 'roadmap' ? ctx.lessonId : fb.lessonId,
        lessonTitle: cat === 'roadmap' ? fullLesson : fb.lessonTitle,
        activityType: cat === 'roadmap' ? ctx.activityType : fb.activityType,
      }
    })
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * POST /api/study-room/smart-goals
 * Hybrid Smart Goal Suggester (Python FastAPI + Gemini LLM + Rule-based Fallback)
 */
export async function POST(request: Request) {
  const authResult = await authenticateRequest(request)
  if (!authResult.ok) {
    return NextResponse.json(
      { success: false, code: authResult.code, error: authResult.error },
      { status: authResult.status },
    )
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      plannedSessions?: number
      useAi?: boolean
    }
    const plannedSessions = Math.max(1, Math.min(4, Math.round(Number(body.plannedSessions) || 1)))
    const useAi = body.useAi !== false

    const [continueTarget, userProgress] = await Promise.all([
      getContinueLearningTargetForUser(authResult.user.uid),
      Promise.resolve(getUserProgress(authResult.user.uid)),
    ])

    const nowLocal = new Date()
    const todayStr = `${nowLocal.getFullYear()}-${String(nowLocal.getMonth() + 1).padStart(2, '0')}-${String(nowLocal.getDate()).padStart(2, '0')}`
    const srsEntries = Object.values(userProgress.srsProgress || {})
    const dueCardsCount = srsEntries.filter(
      (s) => s?.NgayOnTiepTheo && s.NgayOnTiepTheo.slice(0, 10) <= todayStr,
    ).length
    const hardCardsCount = srsEntries.filter(
      (s) => s?.MucDoNho === 'forgot' || s?.MucDoNho === 'hard' || (s?.HeSoGhiNho ?? 2.5) < 2.1,
    ).length
    const latestTopik = userProgress.topikResults?.[0]

    const ctx: RuleContext = {
      levelBadge: continueTarget.levelBadge,
      levelTitle: continueTarget.levelTitle,
      lessonId: continueTarget.lessonId,
      lessonNumber: continueTarget.lessonNumber,
      lessonTitle: continueTarget.lessonTitle,
      lessonProgressPercent: continueTarget.lessonProgressPercent ?? 0,
      activityType: continueTarget.activityType || 'theory',
      activityTitle: continueTarget.activityTitle || 'Học bài',
      dueCardsCount,
      hardCardsCount,
      learnedCardsCount: srsEntries.length,
      latestTopikScore: latestTopik
        ? `${latestTopik.score}/${latestTopik.maxScore} (${latestTopik.levelAchieved})`
        : null,
      plannedSessions,
    }

    const ruleGoals = buildRuleBasedSmartGoals(ctx)
    const fastApiGoals = useAi ? await generateGoalsWithFastApi(ctx, ruleGoals) : null
    const aiGoals = fastApiGoals ?? (useAi ? await generateGoalsWithGemini(ctx, ruleGoals) : null)
    const goals = aiGoals && aiGoals.length > 0 ? aiGoals : ruleGoals
    const engine: 'gemini-ai' | 'smart-rules' = aiGoals && aiGoals.length > 0 ? 'gemini-ai' : 'smart-rules'

    return NextResponse.json({
      success: true,
      engine,
      service: fastApiGoals ? 'python-fastapi' : 'nextjs-direct',
      contextSummary: {
        levelBadge: ctx.levelBadge,
        levelTitle: ctx.levelTitle,
        lessonId: ctx.lessonId,
        lessonNumber: ctx.lessonNumber,
        lessonTitle: ctx.lessonTitle,
        lessonProgressPercent: ctx.lessonProgressPercent,
        activityType: ctx.activityType,
        activityTitle: ctx.activityTitle,
        dueCardsCount: ctx.dueCardsCount,
        hardCardsCount: ctx.hardCardsCount,
        plannedSessions: ctx.plannedSessions,
        totalPlannedMinutes: ctx.plannedSessions * 25,
      },
      goals,
    })
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : 'Không thể tạo gợi ý mục tiêu thông minh.',
      },
      { status: 500 },
    )
  }
}
