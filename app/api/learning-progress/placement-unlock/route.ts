import { NextResponse } from 'next/server'
import { authenticateRequest } from '@/lib/backend/user-store'
import { unlockLearningPathByPlacement } from '@/lib/backend/learning-path-service'

/**
 * POST /api/learning-progress/placement-unlock
 * Mở khóa chặng lộ trình phù hợp cho học viên dựa trên kết quả thi thử TOPIK I / II.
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
    const body = (await request.json()) as { targetDisplayOrder?: number }
    const targetOrder = Number(body.targetDisplayOrder)
    if (!Number.isFinite(targetOrder) || targetOrder < 1 || targetOrder > 7) {
      return NextResponse.json(
        { success: false, error: 'targetDisplayOrder phải nằm trong khoảng 1..7.' },
        { status: 400 },
      )
    }

    const unlocked = await unlockLearningPathByPlacement(authResult.user.uid, targetOrder)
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
