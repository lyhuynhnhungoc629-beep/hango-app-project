import { NextResponse } from 'next/server'
import { findFlashcardVocabularyByIdOrWord } from '@/lib/backend/flashcard-service'
import { INITIAL_VOCABULARIES } from '@/lib/backend/vocabulary-data'
import {
  calculateSrsSchedule,
  previewSrsIntervals,
  type SrsRating,
  type SrsState,
} from '@/lib/backend/srs'
import {
  authenticateRequest,
  getUserProgress,
  recordUserHandwritingAttempt,
  recordUserPronunciationAttempt,
  recordUserSrsReview,
  recordUserTopikResult,
  toPublicUserProfile,
} from '@/lib/backend/user-store'

async function calculateSrsViaDotNet(
  vocabId: string,
  rating: SrsRating,
  previous?: Partial<SrsState>,
): Promise<SrsState | null> {
  const baseUrl = (process.env.DOTNET_API_URL || 'http://127.0.0.1:5080').replace(/\/$/, '')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 2500)

  try {
    const res = await fetch(`${baseUrl}/api/srs/calculate`, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vocabId,
        rating,
        soLanLap: previous?.SoLanLap ?? 0,
        heSoGhiNho: previous?.HeSoGhiNho ?? 2.5,
        khoangCachNgay: previous?.KhoangCachNgay ?? 0,
      }),
    })
    if (!res.ok) return null
    const json = (await res.json()) as {
      success?: boolean
      data?: Record<string, unknown>
    }
    const d = json?.data
    if (!json?.success || !d) return null

    const interval = Number(d.khoangCachNgay ?? d.KhoangCachNgay)
    const nextIso = String(d.ngayOnTiepTheo ?? d.NgayOnTiepTheo ?? '')
    const nextDisplay = String(d.ngayOnTiepTheoHienThi ?? d.NgayOnTiepTheoHienThi ?? '')
    if (!Number.isFinite(interval) || !nextIso || !nextDisplay) return null

    return {
      vocabId: String(d.vocabId ?? d.VocabId ?? vocabId),
      KhoangCachNgay: interval,
      NgayOnTiepTheo: nextIso,
      NgayOnTiepTheoHienThi: nextDisplay,
      SoLanLap: Number(d.soLanLap ?? d.SoLanLap ?? 0),
      HeSoGhiNho: Number(d.heSoGhiNho ?? d.HeSoGhiNho ?? 2.5),
      MucDoNho: rating,
      NgayOnGanNhat: String(d.ngayOnGanNhat ?? d.NgayOnGanNhat ?? new Date().toISOString()),
    }
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * GET /api/srs/review?uid=<uid>
 * Truy xuất tiến độ học tập thực tế của người dùng đang đăng nhập.
 * - Ngăn chặn tuyệt đối các tài khoản Student xem tiến độ học tập của tài khoản khác (403 Forbidden).
 * - Chỉ Admin mới được phép xem tiến độ của học viên khác.
 */
export async function GET(request: Request) {
  const authResult = await authenticateRequest(request)
  if (!authResult.ok) {
    return NextResponse.json(
      { success: false, code: authResult.code, error: authResult.error },
      { status: authResult.status },
    )
  }

  const { searchParams } = new URL(request.url)
  const requestedUid = searchParams.get('uid') || authResult.user.uid

  if (requestedUid !== authResult.user.uid && authResult.user.role !== 'admin' && !authResult.user.isRootAdmin) {
    return NextResponse.json(
      {
        success: false,
        code: 'FORBIDDEN_CROSS_USER_ACCESS',
        error: 'Truy cập bị từ chối: Bạn không có quyền xem tiến độ học tập của tài khoản khác.',
      },
      { status: 403 },
    )
  }

  const progress = getUserProgress(requestedUid)
  return NextResponse.json({
    success: true,
    user: toPublicUserProfile(authResult.user),
    progress,
  })
}

/**
 * POST /api/srs/review
 * - Thực thi thuật toán SRS tính toán KhoangCachNgay và NgayOnTiepTheo
 * - Ghi nhận tiến độ học tập thực tế (SRS, Luyện viết chữ Hàn, Kết quả thi thử TOPIK)
 * - Ngăn chặn tài khoản bị khóa hoặc chỉnh sửa tiến độ của tài khoản khác
 */
export async function POST(request: Request) {
  try {
    const authResult = await authenticateRequest(request)
    if (!authResult.ok) {
      return NextResponse.json(
        {
          success: false,
          code: authResult.code,
          error: 'Vui lòng đăng nhập hoặc đăng ký tài khoản học viên để sử dụng chức năng này',
          detail: authResult.error,
        },
        { status: authResult.status },
      )
    }

    const body = await request.json()
    const authenticatedUid = authResult.user.uid

    // Chặn chỉnh sửa tiến độ học tập của người dùng khác
    if (body.uid && String(body.uid) !== authenticatedUid) {
      return NextResponse.json(
        {
          success: false,
          code: 'FORBIDDEN_CROSS_USER_ACCESS',
          error: 'Truy cập bị từ chối: Không được phép chỉnh sửa tiến độ học tập của tài khoản khác.',
        },
        { status: 403 },
      )
    }

    const effectiveUid = authenticatedUid
    const isAdminAccount = Boolean(authResult.user.role === 'admin' || authResult.user.isRootAdmin)

    // Chế độ xem trước của Admin: không cộng XP ảo hay làm nhiễu tiến độ học viên
    if (isAdminAccount) {
      return NextResponse.json({
        success: true,
        previewOnly: true,
        message: 'Chế độ xem trước Quản trị viên: không ghi đè tiến độ hoặc cộng XP.',
        user: toPublicUserProfile(authResult.user),
      })
    }

    // 1. Ghi nhận kết quả luyện viết chữ Hàn
    if (body.activityType === 'handwriting') {
      if (!effectiveUid) {
        return NextResponse.json({ success: false, error: 'Cần đăng nhập để lưu tiến độ luyện viết.' }, { status: 401 })
      }
      const updated = recordUserHandwritingAttempt(effectiveUid, {
        char: String(body.char || '가'),
        unicode: String(body.unicode || 'U+AC00'),
        datasetClassId: String(body.datasetClassId || 'KANG_01_GA'),
        score: Number(body.score) || 0,
      })
      return NextResponse.json({
        success: true,
        message: 'Đã lưu tiến độ luyện viết chữ Hàn.',
        user: updated ? toPublicUserProfile(updated.user) : null,
      })
    }

    // 1.5. Ghi nhận kết quả luyện phát âm tiếng Hàn
    if (body.activityType === 'pronunciation') {
      const updated = recordUserPronunciationAttempt(effectiveUid, {
        sentence: String(body.sentence || 'Luyện phát âm tiếng Hàn'),
        score: Math.max(0, Math.min(100, Number(body.score) || 0)),
      })
      return NextResponse.json({
        success: true,
        xpEarned: updated?.xpEarned ?? 0,
        message: 'Đã lưu kết quả luyện phát âm.',
        user: updated ? toPublicUserProfile(updated.user) : null,
      })
    }

    // 2. Ghi nhận kết quả nộp bài thi thử TOPIK
    if (body.activityType === 'topik') {
      if (!effectiveUid) {
        return NextResponse.json({ success: false, error: 'Cần đăng nhập để nộp bài và lưu kết quả thi TOPIK.' }, { status: 401 })
      }
      const updated = recordUserTopikResult(effectiveUid, {
        examId: String(body.examId || 'topik-1-de-03'),
        examTitle: String(body.examTitle || 'Đề thi thử TOPIK I - Số 03'),
        level: body.level ? String(body.level) : undefined,
        maxScore: body.maxScore ? Number(body.maxScore) : undefined,
        correctCount: Number(body.correctCount) || 0,
        totalQuestions: Number(body.totalQuestions) || 40,
        durationSeconds: Number(body.durationSeconds) || 600,
      })
      return NextResponse.json({
        success: true,
        message: 'Đã lưu kết quả bài thi TOPIK.',
        user: updated ? toPublicUserProfile(updated.user) : null,
        result: updated?.result || null,
      })
    }

    // 3. Mặc định: Đánh giá ôn tập từ vựng bằng thuật toán SRS (dùng chung VocabId gốc trên mọi chủ đề)
    const rawVocabId = String(body.vocabId || '').trim()
    const rating = body.rating as SrsRating
    const previous: Partial<SrsState> | undefined = body.previous

    if (!rawVocabId || !['forgot', 'hard', 'remember'].includes(rating)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Tham số không hợp lệ. Cần truyền vocabId và rating (forgot | hard | remember).',
        },
        { status: 400 },
      )
    }

    const foundSqlVocab = await findFlashcardVocabularyByIdOrWord(rawVocabId)
    const canonicalVocabId = foundSqlVocab
      ? String(foundSqlVocab.resolvedCanonicalVocabId)
      : rawVocabId

    // Ưu tiên gọi C# ASP.NET Core Web API (:5080) để tính toán SM-2, tự động fallback cục bộ nếu service chưa chạy
    const dotNetSrs = await calculateSrsViaDotNet(canonicalVocabId, rating, previous)
    const srsResult = dotNetSrs ?? calculateSrsSchedule(canonicalVocabId, rating, previous)
    const nextPreview = previewSrsIntervals(canonicalVocabId, srsResult)

    let updatedUserProfile = null
    if (effectiveUid) {
      const vocabInfo = INITIAL_VOCABULARIES.find((v) => v.id === canonicalVocabId)
      const wordKo = String(
        body.wordKo || foundSqlVocab?.vocab.koreanWord || vocabInfo?.ko || canonicalVocabId,
      )
      const meaning = String(
        body.meaning || foundSqlVocab?.vocab.vietnameseMeaning || vocabInfo?.meaning || '',
      )
      const updated = recordUserSrsReview(
        effectiveUid,
        canonicalVocabId,
        wordKo,
        meaning,
        srsResult,
      )
      if (updated) {
        updatedUserProfile = toPublicUserProfile(updated.user)
      }
    }

    return NextResponse.json({
      success: true,
      message: `Đã cập nhật lịch ôn SRS: KhoangCachNgay = ${srsResult.KhoangCachNgay} ngày, NgayOnTiepTheo = ${srsResult.NgayOnTiepTheoHienThi}`,
      canonicalVocabId,
      data: srsResult,
      nextIntervalsPreview: nextPreview,
      user: updatedUserProfile,
    })
  } catch (err) {
    return NextResponse.json(
      { success: false, error: (err as Error).message || 'Lỗi khi tính toán SRS.' },
      { status: 500 },
    )
  }
}
