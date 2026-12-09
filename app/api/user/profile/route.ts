import { NextResponse } from 'next/server'
import {
  authenticateRequest,
  changeSelfPassword,
  toPublicUserProfile,
  updateSelfProfile,
} from '@/lib/backend/user-store'

/**
 * PATCH /api/user/profile
 * Người dùng tự cập nhật tên hiển thị (displayName) và ảnh đại diện (photoURL)
 */
export async function PATCH(request: Request) {
  const authResult = await authenticateRequest(request)
  if (!authResult.ok) {
    return NextResponse.json(
      { success: false, code: authResult.code, error: authResult.error },
      { status: authResult.status },
    )
  }

  try {
    const body = (await request.json()) as {
      displayName?: unknown
      photoURL?: unknown
    }

    const displayName = typeof body.displayName === 'string' ? body.displayName.trim() : undefined
    if (displayName !== undefined && displayName.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Tên hiển thị phải có ít nhất 2 ký tự.' },
        { status: 400 },
      )
    }

    let photoURL: string | null | undefined = undefined
    if (body.photoURL === null) {
      photoURL = null
    } else if (typeof body.photoURL === 'string') {
      if (body.photoURL.length > 450_000) {
        return NextResponse.json(
          { success: false, error: 'Ảnh đại diện vượt quá dung lượng cho phép.' },
          { status: 400 },
        )
      }
      photoURL = body.photoURL
    }

    const updated = updateSelfProfile(authResult.user.uid, { displayName, photoURL })
    return NextResponse.json({
      success: true,
      user: toPublicUserProfile(updated),
      message: 'Đã cập nhật thông tin hồ sơ.',
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Không thể cập nhật hồ sơ.'
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}

/**
 * POST /api/user/profile
 * Người dùng tự đổi mật khẩu (action = 'change_password')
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
    const body = (await request.json()) as {
      action?: string
      currentPassword?: string
      newPassword?: string
      firebaseUpdated?: boolean
    }

    if (body.action !== 'change_password') {
      return NextResponse.json({ success: false, error: 'Hành động không hợp lệ.' }, { status: 400 })
    }

    const newPassword = typeof body.newPassword === 'string' ? body.newPassword : ''
    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Mật khẩu mới phải có ít nhất 6 ký tự.' },
        { status: 400 },
      )
    }

    changeSelfPassword(authResult.user.uid, {
      currentPassword: typeof body.currentPassword === 'string' ? body.currentPassword : undefined,
      newPassword,
      skipCurrentCheck: Boolean(body.firebaseUpdated),
    })

    return NextResponse.json({
      success: true,
      message: 'Đổi mật khẩu thành công.',
    })
  } catch (err) {
    const code = err instanceof Error ? err.message : 'CHANGE_PASSWORD_FAILED'
    if (code === 'INVALID_CURRENT_PASSWORD') {
      return NextResponse.json(
        { success: false, error: 'Mật khẩu hiện tại không chính xác.' },
        { status: 400 },
      )
    }
    if (code === 'PASSWORD_TOO_SHORT') {
      return NextResponse.json(
        { success: false, error: 'Mật khẩu mới phải có ít nhất 6 ký tự.' },
        { status: 400 },
      )
    }
    return NextResponse.json({ success: false, error: 'Không thể đổi mật khẩu.' }, { status: 500 })
  }
}
