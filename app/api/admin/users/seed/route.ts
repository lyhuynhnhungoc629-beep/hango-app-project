import { NextResponse } from 'next/server'
import {
  authenticateRequest,
  getAllStudentAccounts,
  seedRealisticStudentAccounts,
} from '@/lib/backend/user-store'

/**
 * POST /api/admin/users/seed
 * Tạo các tài khoản học viên thật (Firebase Auth nếu có Admin SDK + Cloud Firestore + user-store)
 */
export async function POST(request: Request) {
  const authResult = await authenticateRequest(request)
  if (!authResult.ok) {
    return NextResponse.json(
      { success: false, code: authResult.code, error: authResult.error },
      { status: authResult.status },
    )
  }

  if (authResult.user.role !== 'admin' && !authResult.user.isRootAdmin) {
    return NextResponse.json(
      { success: false, error: 'Chỉ Quản trị viên mới có quyền thực hiện thao tác này.' },
      { status: 403 },
    )
  }

  try {
    const result = await seedRealisticStudentAccounts()
    const totalStudents = getAllStudentAccounts().length

    return NextResponse.json({
      success: true,
      createdCount: result.createdCount,
      createdEmails: result.createdEmails,
      totalStudents,
      message:
        result.createdCount > 0
          ? `Đã tạo ${result.createdCount} tài khoản học viên thật và đồng bộ lên Firebase.`
          : 'Tất cả tài khoản học viên mẫu đã tồn tại trong hệ thống.',
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Không thể tạo học viên mẫu.'
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}
