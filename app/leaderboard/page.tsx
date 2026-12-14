'use client'

import { useEffect, useMemo, useState } from 'react'
import { BookOpen, Clock, Crown, Flame, Medal, RefreshCw, Trophy, Zap } from 'lucide-react'
import { AppShell } from '@/components/hango/app-shell'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

interface LeaderboardEntry {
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

type SortMode = 'xp' | 'streak' | 'minutes'

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return name.slice(0, 2).toUpperCase() || 'HG'
}

export default function LeaderboardPage() {
  const { token, user, profile } = useAuth()
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [currentUserUid, setCurrentUserUid] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<SortMode>('xp')

  const fetchLeaderboard = async () => {
    setLoading(true)
    try {
      const activeToken =
        token || (typeof window !== 'undefined' ? localStorage.getItem('hango_auth_token') : null)
      const res = await fetch('/api/leaderboard', {
        headers: activeToken ? { Authorization: `Bearer ${activeToken}` } : undefined,
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setEntries(data.entries || [])
        setCurrentUserUid(data.currentUserUid || profile?.uid || user?.uid || null)
      }
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchLeaderboard()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, profile?.uid])

  const sortedEntries = useMemo(() => {
    const list = [...entries]
    if (sortBy === 'streak') {
      return list.sort((a, b) => b.streak - a.streak || b.xp - a.xp)
    }
    if (sortBy === 'minutes') {
      return list.sort((a, b) => b.totalStudyMinutes - a.totalStudyMinutes || b.xp - a.xp)
    }
    return list.sort((a, b) => b.xp - a.xp || b.streak - a.streak || b.totalStudyMinutes - a.totalStudyMinutes)
  }, [entries, sortBy])

  const myUid = currentUserUid || profile?.uid || user?.uid || null
  const myIndex = useMemo(() => sortedEntries.findIndex((e) => e.uid === myUid), [sortedEntries, myUid])
  const myEntry = myIndex >= 0 ? sortedEntries[myIndex] : null
  const aboveEntry = myIndex > 0 ? sortedEntries[myIndex - 1] : null

  const top10Entries = sortedEntries.slice(0, 10)
  const top3 = top10Entries.slice(0, 3)
  const restEntries = top10Entries.slice(3)

  // Sắp xếp thứ tự Podium: Hạng 2 (trái) - Hạng 1 (giữa, cao nhất) - Hạng 3 (phải)
  const podiumOrder = [
    top3[1] ? { entry: top3[1], rank: 2 as const } : null,
    top3[0] ? { entry: top3[0], rank: 1 as const } : null,
    top3[2] ? { entry: top3[2], rank: 3 as const } : null,
  ].filter((item): item is { entry: LeaderboardEntry; rank: 1 | 2 | 3 } => item !== null)

  const getMetricValue = (entry: LeaderboardEntry) => {
    if (sortBy === 'streak') return `${entry.streak} ngày`
    if (sortBy === 'minutes') return `${entry.totalStudyMinutes} phút`
    return `${entry.xp.toLocaleString('vi-VN')} XP`
  }

  return (
    <AppShell>
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-3 py-6 md:px-8">
        {/* Header */}
        <header className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="/images/mascot/hango-congrats.png"
                alt="Linh vật HANGO chúc mừng"
                className="h-24 w-auto shrink-0 object-contain drop-shadow-sm"
              />
              <div>
                <h1 className="flex items-center gap-2.5 text-2xl font-black tracking-tight text-slate-900">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-[#FEF08A] text-amber-700 shadow-[0_2px_0_rgba(15,23,42,0.08)]">
                    <Trophy className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span>Bảng xếp hạng học viên HANGO</span>
                </h1>
                <p className="mt-1 text-xs text-slate-600">
                  Top 10 học viên nổi bật — xếp hạng thực tế theo điểm XP, chuỗi ngày học liên tục và thời gian tập trung.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border-[1.5px] border-slate-800 bg-slate-100 p-1">
                {(
                  [
                    { id: 'xp', label: 'Top XP' },
                    { id: 'streak', label: 'Chuỗi Streak' },
                    { id: 'minutes', label: 'Thời gian học' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSortBy(tab.id)}
                    className={cn(
                      'rounded-lg px-3 py-1.5 text-xs font-bold transition-colors',
                      sortBy === tab.id
                        ? 'bg-[#7C3AED] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900',
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => void fetchLeaderboard()}
                disabled={loading}
                aria-label="Làm mới bảng xếp hạng"
                className="inline-flex h-9 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-white px-2.5 text-slate-700 shadow-[0_2px_0_rgba(15,23,42,0.08)] transition hover:bg-slate-50 disabled:opacity-50"
              >
                <RefreshCw className={cn('size-4', loading && 'animate-spin')} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {myEntry && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border-[1.5px] border-slate-800 bg-violet-50 px-4 py-3 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 items-center rounded-lg border border-slate-800 bg-[#7C3AED] px-2.5 font-black text-white">
                  Hạng #{myIndex + 1}
                </span>
                <span className="font-bold text-slate-900">{myEntry.displayName}</span>
                <span className="text-slate-600">· Cấp {myEntry.level}</span>
              </div>
              <div className="font-semibold text-[#6D28D9]">
                {aboveEntry ? (
                  sortBy === 'xp' ? (
                    <span>
                      Cần thêm <strong>{(aboveEntry.xp - myEntry.xp + 1).toLocaleString('vi-VN')} XP</strong> để vượt{' '}
                      <strong>{aboveEntry.displayName}</strong> (#{myIndex})
                    </span>
                  ) : sortBy === 'streak' ? (
                    <span>
                      Cần thêm <strong>{Math.max(1, aboveEntry.streak - myEntry.streak + 1)} ngày</strong> để vượt hạng #{myIndex}
                    </span>
                  ) : (
                    <span>
                      Cần thêm <strong>{Math.max(1, aboveEntry.totalStudyMinutes - myEntry.totalStudyMinutes + 1)} phút</strong> để vượt hạng #{myIndex}
                    </span>
                  )
                ) : (
                  <span>Bạn đang dẫn đầu bảng xếp hạng!</span>
                )}
              </div>
            </div>
          )}
        </header>

        {/* Podium Top 3: Hạng 2 (trái) - Hạng 1 (giữa, cao nhất) - Hạng 3 (phải) */}
        {!loading && podiumOrder.length > 0 && (
          <section aria-label="Top 3 học viên dẫn đầu" className="grid items-end gap-4 md:grid-cols-3">
            {podiumOrder.map(({ entry, rank }) => {
              const isMe = entry.uid === myUid
              const cardTheme =
                rank === 1
                  ? 'order-1 md:order-2 md:min-h-[260px] bg-[#FFFBEB] border-[2px] border-slate-900 shadow-[0_4px_0_rgba(15,23,42,0.12)]'
                  : rank === 2
                    ? 'order-2 md:order-1 md:min-h-[225px] bg-[#FFFDF4] border-[1.5px] border-slate-800 shadow-[0_3px_0_rgba(15,23,42,0.08)]'
                    : 'order-3 md:order-3 md:min-h-[205px] bg-[#FFFDF4] border-[1.5px] border-slate-800 shadow-[0_3px_0_rgba(15,23,42,0.08)]'

              const rankBadge =
                rank === 1
                  ? 'bg-[#FEF08A] text-amber-900 border-slate-800'
                  : rank === 2
                    ? 'bg-slate-200 text-slate-800 border-slate-800'
                    : 'bg-orange-100 text-orange-900 border-slate-800'

              return (
                <div
                  key={entry.uid}
                  className={cn(
                    'flex flex-col items-center justify-center rounded-2xl p-5 text-center transition-transform hover:-translate-y-0.5',
                    cardTheme,
                    isMe && 'ring-2 ring-[#7C3AED] ring-offset-2 ring-offset-[#EEF5FB]',
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-black',
                      rankBadge,
                    )}
                  >
                    {rank === 1 ? (
                      <Crown className="size-3.5 text-amber-600" strokeWidth={2} />
                    ) : (
                      <Medal
                        className={cn('size-3.5', rank === 2 ? 'text-slate-600' : 'text-orange-600')}
                        strokeWidth={2}
                      />
                    )}
                    Hạng #{rank}
                  </span>

                  <span
                    className={cn(
                      'mt-3 flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-slate-800 bg-gradient-to-br from-violet-500 to-[#7C3AED] font-black text-white shadow-sm',
                      rank === 1 ? 'size-16 text-lg' : 'size-14 text-base',
                    )}
                  >
                    {entry.photoURL ? (
                      <img src={entry.photoURL} alt={entry.displayName} className="size-full object-cover" />
                    ) : (
                      getInitials(entry.displayName)
                    )}
                  </span>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                    <p className="text-base font-black text-slate-900">
                      {entry.displayName}
                      {isMe && <span className="ml-1 text-xs font-bold text-[#6D28D9]">(Bạn)</span>}
                    </p>
                    <span className="rounded-md border border-slate-800/30 bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                      Cấp {entry.level}
                    </span>
                  </div>

                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-white px-3.5 py-1.5 text-sm font-black text-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.08)]">
                    <Zap className="size-4 text-emerald-600" strokeWidth={2.25} />
                    <span>{getMetricValue(entry)}</span>
                  </div>

                  <div className="mt-3 flex items-center justify-center gap-3 text-xs font-bold text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Flame className="size-3.5 text-amber-600" strokeWidth={1.75} />
                      {entry.streak} ngày
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="size-3.5 text-[#6D28D9]" strokeWidth={1.75} />
                      {entry.learnedVocabCount} từ
                    </span>
                  </div>
                </div>
              )
            })}
          </section>
        )}

        {/* Danh sách các hạng tiếp theo (#4 trở đi) */}
        <section className="flex flex-col gap-2.5">
          {loading ? (
            <div className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-10 text-center text-sm font-medium text-slate-500">
              Đang tải bảng xếp hạng...
            </div>
          ) : sortedEntries.length === 0 ? (
            <div className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-10 text-center text-sm text-slate-500">
              Chưa có dữ liệu học viên nào.
            </div>
          ) : restEntries.length === 0 ? null : (
            restEntries.map((entry, idx) => {
              const rank = idx + 4
              const isMe = entry.uid === myUid
              return (
                <div
                  key={entry.uid}
                  className={cn(
                    'flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-slate-800 bg-[#FFFDF4] px-4 py-3 shadow-[0_2px_0_rgba(15,23,42,0.06)] transition-colors hover:bg-[#FFFBEB]',
                    isMe && 'bg-violet-50 ring-2 ring-[#7C3AED] hover:bg-violet-50',
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="w-8 shrink-0 text-center text-sm font-black text-slate-500">
                      #{rank}
                    </span>
                    <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-slate-800 bg-violet-100 text-xs font-black text-[#6D28D9]">
                      {entry.photoURL ? (
                        <img src={entry.photoURL} alt={entry.displayName} className="size-full object-cover" />
                      ) : (
                        getInitials(entry.displayName)
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-slate-900">
                        {entry.displayName}{' '}
                        {isMe && (
                          <span className="ml-1 rounded bg-[#7C3AED] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            Bạn
                          </span>
                        )}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
                        <span>Cấp {entry.level}</span>
                        <span className="inline-flex items-center gap-1">
                          <Flame className="size-3.5 text-amber-600" strokeWidth={1.75} />
                          {entry.streak} ngày
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="size-3.5 text-[#6D28D9]" strokeWidth={1.75} />
                          {entry.learnedVocabCount} từ
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3.5 text-slate-500" strokeWidth={1.75} />
                          {entry.totalStudyMinutes} phút
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-white px-3 py-1.5 text-xs font-black text-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
                    <Zap className="size-3.5 text-emerald-600" strokeWidth={2.25} />
                    <span>{getMetricValue(entry)}</span>
                  </div>
                </div>
              )
            })
          )}
        </section>
      </div>
    </AppShell>
  )
}
