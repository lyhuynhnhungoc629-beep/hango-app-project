import { NextResponse } from 'next/server'
import { authenticateRequest, getUserProgress } from '@/lib/backend/user-store'

/**
 * GET /api/topik/history
 * Trả về lịch sử các bài thi thử TOPIK đã nộp của học viên đang đăng nhập.
 */
export async function GET(request: Request) {
  const authResult = await authenticateRequest(request)
  if (!authResult.ok) {
    return NextResponse.json(
      {
        success: false,
        code: authResult.code,
        error: 'Vui lòng đăng nhập để xem lịch sử làm bài TOPIK.',
      },
      { status: authResult.status },
    )
  }

  const progress = getUserProgress(authResult.user.uid)
  return NextResponse.json({
    success: true,
    history: progress.topikResults || [],
  })
}
