'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Loader2,
  Pin,
  Play,
  Plus,
  Sparkles,
  Target,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { usePomodoro } from '@/lib/pomodoro-context'
import type { SmartGoalSuggestion } from '@/app/api/study-room/smart-goals/route'

export interface ContinueTarget {
  levelId: number
  levelCode: string
  levelBadge: string
  levelTitle: string
  lessonId: number
  lessonCode: string
  lessonNumber?: number
  lessonTitle: string
  lessonProgressPercent?: number
  activityType: string
  activityTitle: string
}

export interface SuggestedStudyGoal {
  text: string
  href?: string
  lessonId?: number
  lessonTitle?: string
  activityType?: string
  estimatedMinutes?: number
  reason?: string
}

export function buildSuggestedGoalsFromTarget(target: ContinueTarget): SuggestedStudyGoal[] {
  const numLabel = target.lessonNumber ? `Buổi ${target.lessonNumber}: ` : ''
  const fullLesson = `${numLabel}${target.lessonTitle}`
  return [
    {
      text: `Học bài & từ vựng — ${fullLesson}`,
      href: `/learning-path?lessonId=${target.lessonId}&activity=theory`,
      lessonId: target.lessonId,
      lessonTitle: fullLesson,
      activityType: 'theory',
      estimatedMinutes: 15,
    },
    {
      text: `Ôn Flashcard — ${fullLesson}`,
      href: `/learning-path?lessonId=${target.lessonId}&activity=flashcard`,
      lessonId: target.lessonId,
      lessonTitle: fullLesson,
      activityType: 'flashcard',
      estimatedMinutes: 10,
    },
    {
      text: `Đạt ≥80% Bài kiểm tra cuối buổi — ${fullLesson}`,
      href: `/learning-path?lessonId=${target.lessonId}&activity=final_test`,
      lessonId: target.lessonId,
      lessonTitle: fullLesson,
      activityType: 'final_test',
      estimatedMinutes: 15,
    },
  ]
}

interface SmartContextSummary {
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
  plannedSessions: number
  totalPlannedMinutes: number
}

export function LearningPathSyncBanner() {
  const router = useRouter()
  const { token, user, profile } = useAuth()
  const { startFocusForLesson, activeLessonFocus, running } = usePomodoro()

  const [plannedSessions, setPlannedSessions] = useState<number>(1)
  const [contextSummary, setContextSummary] = useState<SmartContextSummary | null>(null)
  const [smartGoals, setSmartGoals] = useState<SmartGoalSuggestion[]>([])
  const [engine, setEngine] = useState<'gemini-ai' | 'smart-rules'>('smart-rules')
  const [loading, setLoading] = useState(true)
  const [refreshingAi, setRefreshingAi] = useState(false)
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({})
  const [addedAllFeedback, setAddedAllFeedback] = useState(false)

  const fetchSmartGoals = useCallback(
    async (sessions: number, useAi = true) => {
      if (!token) {
        setLoading(false)
        return
      }
      setRefreshingAi(true)
      try {
        const res = await fetch('/api/study-room/smart-goals', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ plannedSessions: sessions, useAi }),
        })
        const json = await res.json()
        if (res.ok && json.success) {
          setContextSummary(json.contextSummary || null)
          setSmartGoals(Array.isArray(json.goals) ? json.goals : [])
          setEngine(json.engine === 'gemini-ai' ? 'gemini-ai' : 'smart-rules')
        }
      } catch {
        // ignore network error
      } finally {
        setLoading(false)
        setRefreshingAi(false)
      }
    },
    [token],
  )

  useEffect(() => {
    void fetchSmartGoals(plannedSessions, true)
  }, [fetchSmartGoals, plannedSessions])

  const toGoalPayload = (g: SmartGoalSuggestion): SuggestedStudyGoal => ({
    text: g.title,
    href: g.href,
    lessonId: g.lessonId,
    lessonTitle: g.lessonTitle,
    activityType: g.activityType,
    estimatedMinutes: g.estimatedMinutes,
    reason: g.reason,
  })

  const handleAddSingleGoal = (g: SmartGoalSuggestion) => {
    window.dispatchEvent(new CustomEvent('hango:add-roadmap-goals', { detail: [toGoalPayload(g)] }))
    setAddedIds((prev) => ({ ...prev, [g.id]: true }))
  }

  const handleAddAllGoals = () => {
    if (smartGoals.length === 0) return
    window.dispatchEvent(
      new CustomEvent('hango:add-roadmap-goals', { detail: smartGoals.map(toGoalPayload) }),
    )
    const nextMap: Record<string, boolean> = {}
    smartGoals.forEach((g) => {
      nextMap[g.id] = true
    })
    setAddedIds(nextMap)
    setAddedAllFeedback(true)
    window.setTimeout(() => setAddedAllFeedback(false), 2500)
  }

  const handlePinAndStartGoal = (g: SmartGoalSuggestion) => {
    window.dispatchEvent(new CustomEvent('hango:add-roadmap-goals', { detail: [toGoalPayload(g)] }))
    setAddedIds((prev) => ({ ...prev, [g.id]: true }))

    const href = g.href || '/study-room'
    startFocusForLesson({
      lessonId: g.lessonId || 0,
      lessonTitle: g.title,
      stageTitle: contextSummary?.levelTitle,
      activityType: g.activityType,
      href,
      estimatedMinutes: g.estimatedMinutes,
    })

    if (g.href && g.href !== '/study-room') {
      router.push(g.href)
    }
  }

  const handleStartMainLesson = () => {
    if (!contextSummary) return
    const numLabel = contextSummary.lessonNumber ? `Buổi ${contextSummary.lessonNumber}: ` : ''
    const fullTitle = `${numLabel}${contextSummary.lessonTitle}`
    const href = `/learning-path?lessonId=${contextSummary.lessonId}&activity=${encodeURIComponent(contextSummary.activityType || 'theory')}`

    startFocusForLesson({
      lessonId: contextSummary.lessonId,
      lessonNumber: contextSummary.lessonNumber,
      lessonTitle: fullTitle,
      stageTitle: contextSummary.levelTitle,
      activityType: contextSummary.activityType,
      href,
    })
    router.push(href)
  }

  if (!user && !profile) {
    return (
      <section className="rounded-2xl border-[1.5px] border-slate-800 bg-gradient-to-r from-violet-50 via-white to-blue-50 p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-violet-300 bg-violet-100 text-violet-700">
              <Compass className="size-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                AI Gợi ý mục tiêu SMART theo Lộ trình của bạn
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Đăng nhập để hệ thống phân tích tiến độ buổi học, thẻ Flashcard đến hạn và đề xuất mục tiêu vừa khít quỹ Pomodoro hôm nay.
              </p>
            </div>
          </div>
          <Link
            href="/auth"
            style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-900 px-4 py-2.5 text-xs font-extrabold hover:opacity-90 transition"
          >
            Đăng nhập ngay
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    )
  }

  if (loading) {
    return (
      <section className="rounded-2xl border-[1.5px] border-slate-300 bg-white p-5 animate-pulse">
        <div className="h-5 w-72 rounded bg-slate-200" />
        <div className="mt-2 h-4 w-96 max-w-full rounded bg-slate-100" />
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-xl bg-slate-100" />
          ))}
        </div>
      </section>
    )
  }

  if (!contextSummary) return null

  const numLabel = contextSummary.lessonNumber ? `Buổi ${contextSummary.lessonNumber}: ` : ''
  const isTrackingThis = activeLessonFocus?.lessonId === contextSummary.lessonId && running
  const progressPct = Math.max(0, Math.min(100, Math.round(contextSummary.lessonProgressPercent ?? 0)))

  return (
    <section className="rounded-2xl border-[1.5px] border-slate-800 bg-gradient-to-br from-violet-50/80 via-white to-blue-50/80 p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
      {/* Hàng trên: Ngữ cảnh buổi học + Bộ chọn quỹ phiên Pomodoro + Nút AI Gợi ý */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-300 bg-violet-100 px-2.5 py-0.5 text-[11px] font-extrabold text-violet-800">
              <Sparkles className="size-3" />
              {engine === 'gemini-ai' ? 'AI Gemini · Mục tiêu SMART' : 'Smart Rules · Mục tiêu SMART'}
            </span>
            <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
              {contextSummary.levelBadge} · {contextSummary.levelTitle}
            </span>
            {contextSummary.dueCardsCount > 0 && (
              <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                {contextSummary.dueCardsCount} thẻ SRS đến hạn
              </span>
            )}
          </div>

          <h2 className="mt-2 flex items-center gap-2 text-lg font-black text-slate-900">
            <BookOpen className="size-5 shrink-0 text-violet-600" />
            <span className="truncate">
              {numLabel}
              {contextSummary.lessonTitle}
            </span>
          </h2>

          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1 font-semibold">
              <Target className="size-3.5 text-blue-600" />
              Bước kế tiếp: <strong className="text-slate-900">{contextSummary.activityTitle}</strong>
            </span>
            <span className="text-slate-300">|</span>
            <span className="font-semibold">
              Tiến độ buổi: <strong className="text-violet-700">{progressPct}%</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Chọn quỹ phiên Pomodoro */}
          <div className="inline-flex items-center rounded-xl border border-slate-300 bg-white p-1">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPlannedSessions(n)}
                style={
                  plannedSessions === n
                    ? { backgroundColor: '#1E293B', color: '#FFFFFF' }
                    : undefined
                }
                className="cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-extrabold text-slate-600 hover:text-slate-900 transition"
              >
                {n} phiên ({n * 25}p)
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={refreshingAi}
            onClick={() => void fetchSmartGoals(plannedSessions, true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-900 hover:bg-violet-50 disabled:opacity-60 transition"
          >
            {refreshingAi ? (
              <Loader2 className="size-3.5 animate-spin text-violet-600" />
            ) : (
              <Sparkles className="size-3.5 text-violet-600" />
            )}
            AI Gợi ý lại
          </button>

          <button
            type="button"
            onClick={handleStartMainLesson}
            style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-[1.5px] border-slate-900 px-4 py-2 text-xs font-extrabold shadow-sm hover:opacity-90 transition"
          >
            <Play className="size-3.5" />
            {isTrackingThis ? 'Quay lại buổi học' : 'Vào học + Pomodoro'}
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Hàng dưới: 3 thẻ Mục tiêu Micro-learning SMART gắn thời lượng Pomodoro */}
      {smartGoals.length > 0 && (
        <div className="mt-4 border-t border-slate-200/90 pt-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-extrabold text-slate-700">
              Đề xuất 3 mục tiêu vừa khít cho{' '}
              <span className="text-violet-700">
                {plannedSessions} phiên ({plannedSessions * 25} phút)
              </span>
              :
            </p>
            <button
              type="button"
              onClick={handleAddAllGoals}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-extrabold text-violet-700 hover:underline"
            >
              {addedAllFeedback ? (
                <>
                  <CheckCircle2 className="size-3.5 text-emerald-600" />
                  Đã thêm cả 3 vào Mục tiêu hôm nay!
                </>
              ) : (
                <>
                  <Plus className="size-3.5" />
                  Thêm cả 3 vào Mục tiêu hôm nay
                </>
              )}
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {smartGoals.map((g, idx) => {
              const isAdded = Boolean(addedIds[g.id])
              return (
                <article
                  key={g.id}
                  className="flex flex-col justify-between rounded-xl border-[1.5px] border-slate-300 bg-white p-3.5 shadow-sm hover:border-violet-400 transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-extrabold text-blue-800">
                        <Clock className="size-3" />
                        {g.pomodoroLabel}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">#{idx + 1}</span>
                    </div>
                    <h3 className="mt-2 text-xs font-extrabold leading-snug text-slate-900">
                      {g.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{g.reason}</p>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5">
                    <button
                      type="button"
                      onClick={() => handleAddSingleGoal(g)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-800 hover:bg-slate-100 transition"
                    >
                      {isAdded ? (
                        <>
                          <CheckCircle2 className="size-3.5 text-emerald-600" />
                          Đã thêm
                        </>
                      ) : (
                        <>
                          <Plus className="size-3.5 text-violet-600" />
                          Thêm
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePinAndStartGoal(g)}
                      style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-slate-900 px-2.5 py-1.5 text-[11px] font-extrabold hover:opacity-90 transition"
                    >
                      <Pin className="size-3" />
                      Ghim &amp; Học
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
