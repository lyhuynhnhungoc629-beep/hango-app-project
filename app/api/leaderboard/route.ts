import { NextResponse } from 'next/server'
import {
  authenticateRequest,
  getAllStudentAccounts,
  getUserProgress,
} from '@/lib/backend/user-store'

export interface LeaderboardEntry {
  uid: string
  displayName: string
  photoURL: string | null
  level: number
  xp: number
  streak: number
  totalStudyMinutes: number
  learnedVocabCount: number
  topikCount: number
}

/**
 * GET /api/leaderboard
 * Trả về bảng xếp hạng từ danh sách tài khoản học viên thật (loại trừ tài khoản bị khóa & admin)
 */
export async function GET(request: Request) {
  let currentUserUid: string | null = null
  const authHeader = request.headers.get('authorization')
  if (authHeader) {
    const authResult = await authenticateRequest(request)
    if (authResult.ok) {
      currentUserUid = authResult.user.uid
    }
  }

  const students = getAllStudentAccounts().filter((u) => !u.locked)

  const entries: LeaderboardEntry[] = students
    .map((u) => {
      const progress = getUserProgress(u.uid)
      return {
        uid: u.uid,
        displayName: u.displayName,
        photoURL: u.photoURL,
        level: u.level,
        xp: u.xp,
        streak: u.streak,
        totalStudyMinutes: u.totalStudyMinutes,
        learnedVocabCount: u.learnedVocabCount,
        topikCount: progress.topikResults.length,
      }
    })
    .sort((a, b) => b.xp - a.xp || b.streak - a.streak || b.totalStudyMinutes - a.totalStudyMinutes)

  return NextResponse.json({
    success: true,
    currentUserUid,
    entries,
  })
}
