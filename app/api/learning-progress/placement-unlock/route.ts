import { NextResponse } from 'next/server'
import { authenticateRequest, getUserProgress } from '@/lib/backend/user-store'
import { unlockLearningPathByPlacement } from '@/lib/backend/learning-path-service'

/**
 * POST /api/learning-progress/placement-unlock
 * Mở khóa chặng lộ trình phù hợp cho học viên dựa trên kết quả kiểm tra đầu vào / thi thử TOPIK I / II.
 */
export async function POST(request: Request) {
  const authResult = await authenticateRequest(request)
  if (!authResult.ok) {
    return NextResponse.json(
      {
        success: false,
        code: authResult.code,
        error: 'Vui lòng đăng nhập để lưu kết quả đánh giá và mở khóa lộ trình.',
      },
      { status: authResult.status },
    )
  }

  try {
    const body = (await request.json()) as {
      targetDisplayOrder?: number
      source?: string
      correctCount?: number
      totalQuestions?: number
    }
    const requestedOrder = Number(body.targetDisplayOrder)
    if (!Number.isFinite(requestedOrder) || requestedOrder < 1 || requestedOrder > 7) {
      return NextResponse.json(
        { success: false, error: 'targetDisplayOrder phải nằm trong khoảng 1..7.' },
        { status: 400 },
      )
    }

    const isAdmin = Boolean(authResult.user.role === 'admin' || authResult.user.isRootAdmin)
    let allowedOrder = requestedOrder

    if (!isAdmin && requestedOrder > 1) {
      const source = String(body.source || '')
      if (source === 'placement-quick-quiz') {
        const total = Math.max(1, Number(body.totalQuestions) || 5)
        const correct = Math.max(0, Math.min(total, Number(body.correctCount) || 0))
        // Bài kiểm tra đầu vào nhanh 5 câu chỉ mở tối đa tới Chặng 4 tương ứng số câu đúng
        const maxQuickOrder = correct >= 5 ? 4 : correct >= 4 ? 3 : correct >= 2 ? 2 : 1
        allowedOrder = Math.min(requestedOrder, maxQuickOrder)
      } else {
        // Xác thực dựa trên kết quả bài thi TOPIK mới nhất đã lưu trên server của học viên
        const progress = getUserProgress(authResult.user.uid)
        const latestTopik = progress.topikResults?.[0]
        if (!latestTopik) {
          return NextResponse.json(
            {
              success: false,
              error: 'Cần hoàn thành bài kiểm tra đầu vào hoặc đề thi thử TOPIK trước khi mở khóa chặng.',
            },
            { status: 403 },
          )
        }
        const pct = latestTopik.totalQuestions > 0
          ? Math.round((latestTopik.correctCount / latestTopik.totalQuestions) * 100)
          : 0
        const isTopik2 = latestTopik.maxScore === 300 || latestTopik.examTitle.toUpperCase().includes('TOPIK II')
        const maxTopikOrder = isTopik2
          ? pct >= 75 ? 7 : pct >= 55 ? 6 : pct >= 35 ? 5 : 4
          : pct >= 40 ? 3 : 2
        allowedOrder = Math.min(requestedOrder, maxTopikOrder)
      }
    }

    const unlocked = await unlockLearningPathByPlacement(authResult.user.uid, allowedOrder)
    return NextResponse.json({
      success: true,
      ...unlocked,
    })
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: (err as Error).message || 'Không thể mở khóa lộ trình học.',
      },
      { status: 500 },
    )
  }
}
