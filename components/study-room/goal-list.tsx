'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen, Check, Clock, Pencil, Pin, Play, Plus, Sparkles, Trash2, X } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { usePomodoro } from '@/lib/pomodoro-context'
import {
  buildSuggestedGoalsFromTarget,
  type ContinueTarget,
  type SuggestedStudyGoal,
} from '@/components/study-room/learning-path-sync-banner'
import { cn } from '@/lib/utils'

interface Goal {
  id: number
  text: string
  done: boolean
  href?: string
  lessonId?: number
  lessonTitle?: string
  activityType?: string
  estimatedMinutes?: number
  reason?: string
  source?: 'roadmap' | 'custom'
}

const fallbackGoals: Goal[] = [
  { id: 1, text: 'Hoàn thành 1 buổi học trong Lộ trình HANGO', done: false, href: '/learning-path', estimatedMinutes: 25, source: 'roadmap' },
  { id: 2, text: 'Ôn 20 thẻ Flashcard từ vựng hôm nay', done: false, href: '/flashcard', estimatedMinutes: 10, source: 'roadmap' },
  { id: 3, text: 'Hoàn thành 1 phiên tập trung Pomodoro (25 phút)', done: false, estimatedMinutes: 25, source: 'custom' },
]

export function GoalList() {
  const router = useRouter()
  const { token, user, profile } = useAuth()
  const { startFocusForLesson, activeLessonFocus } = usePomodoro()
  const goalsStorageKey = `hango_study_goals_v2_${profile?.uid || user?.uid || 'guest'}`

  const [goals, setGoals] = useState<Goal[]>([])
  const [draft, setDraft] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingText, setEditingText] = useState('')
  const [isLoaded, setIsLoaded] = useState(false)
  const [syncingRoadmap, setSyncingRoadmap] = useState(false)

  const mergeSuggestedGoals = useCallback((suggestions: SuggestedStudyGoal[], replaceEmpty = false) => {
    setGoals((prev) => {
      const base = replaceEmpty ? [] : prev
      const existingTexts = new Set(base.map((g) => g.text.trim().toLowerCase()))
      const toAdd: Goal[] = []
      suggestions.forEach((s, idx) => {
        if (!existingTexts.has(s.text.trim().toLowerCase())) {
          toAdd.push({
            id: Date.now() + idx + Math.floor(Math.random() * 1000),
            text: s.text,
            done: false,
            href: s.href,
            lessonId: s.lessonId,
            lessonTitle: s.lessonTitle,
            activityType: s.activityType,
            estimatedMinutes: s.estimatedMinutes,
            reason: s.reason,
            source: 'roadmap',
          })
        }
      })
      return [...toAdd, ...base]
    })
  }, [])

  // Đọc từ localStorage (theo uid) khi mount hoặc đổi tài khoản; nếu chưa có thì tự động đề xuất từ Lộ trình học của học viên
  useEffect(() => {
    setIsLoaded(false)
    let hasSaved = false
    try {
      const saved = localStorage.getItem(goalsStorageKey)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setGoals(parsed)
          hasSaved = true
        }
      }
    } catch {
      // storage error
    } finally {
      setIsLoaded(true)
    }

    if (!hasSaved) {
      if (token) {
        void (async () => {
          try {
            const res = await fetch('/api/learning-progress/continue', {
              headers: { Authorization: `Bearer ${token}` },
            })
            const json = await res.json()
            if (res.ok && json.success && json.data?.lessonId) {
              const target: ContinueTarget = json.data
              mergeSuggestedGoals(buildSuggestedGoalsFromTarget(target), true)
              return
            }
          } catch {
            // fallback
          }
          setGoals(fallbackGoals)
        })()
      } else {
        setGoals(fallbackGoals)
      }
    }
  }, [token, goalsStorageKey, mergeSuggestedGoals])

  // Lắng nghe sự kiện từ banner Smart Goal Suggester và sự kiện hoàn thành mục tiêu từ Floating Pomodoro Bar
  useEffect(() => {
    const addHandler = (e: Event) => {
      const customEvent = e as CustomEvent<SuggestedStudyGoal[]>
      if (Array.isArray(customEvent.detail)) {
        mergeSuggestedGoals(customEvent.detail, false)
      }
    }
    const updatedHandler = (e: Event) => {
      const customEvent = e as CustomEvent<Goal[]>
      if (Array.isArray(customEvent.detail)) {
        setGoals(customEvent.detail)
      }
    }
    window.addEventListener('hango:add-roadmap-goals', addHandler)
    window.addEventListener('hango:goals-updated', updatedHandler)
    return () => {
      window.removeEventListener('hango:add-roadmap-goals', addHandler)
      window.removeEventListener('hango:goals-updated', updatedHandler)
    }
  }, [mergeSuggestedGoals])

  // Ghi vào localStorage khi goals thay đổi
  useEffect(() => {
    if (!isLoaded) return
    try {
      localStorage.setItem(goalsStorageKey, JSON.stringify(goals))
    } catch {
      // storage error
    }
  }, [goals, isLoaded, goalsStorageKey])

  const handleSyncFromRoadmap = async () => {
    if (!token) return
    setSyncingRoadmap(true)
    try {
      const res = await fetch('/api/study-room/smart-goals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ plannedSessions: 1, useAi: true }),
      })
      const json = await res.json()
      if (res.ok && json.success && Array.isArray(json.goals)) {
        mergeSuggestedGoals(
          json.goals.map(
            (g: {
              title: string
              href?: string
              lessonId?: number
              lessonTitle?: string
              activityType?: string
              estimatedMinutes?: number
              reason?: string
            }) => ({
              text: g.title,
              href: g.href,
              lessonId: g.lessonId,
              lessonTitle: g.lessonTitle,
              activityType: g.activityType,
              estimatedMinutes: g.estimatedMinutes,
              reason: g.reason,
            }),
          ),
          false,
        )
      }
    } catch {
      // ignore
    } finally {
      setSyncingRoadmap(false)
    }
  }

  const handlePinGoal = (g: Goal, navigateToLink = false) => {
    startFocusForLesson({
      lessonId: g.lessonId || 0,
      lessonTitle: g.text,
      activityType: g.activityType,
      href: g.href || '/study-room',
      goalId: g.id,
      estimatedMinutes: g.estimatedMinutes,
    })
    if (navigateToLink && g.href && g.href !== '/study-room') {
      router.push(g.href)
    }
  }

  const doneCount = goals.filter((g) => g.done).length
  const pct = goals.length ? Math.round((doneCount / goals.length) * 100) : 0

  const add = () => {
    const text = draft.trim()
    if (!text) return
    setGoals((g) => [...g, { id: Date.now(), text, done: false, estimatedMinutes: 15, source: 'custom' }])
    setDraft('')
  }

  const toggle = (id: number) => {
    setGoals((list) => list.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))
  }

  const remove = (id: number) => {
    if (editingId === id) {
      setEditingId(null)
      setEditingText('')
    }
    setGoals((list) => list.filter((x) => x.id !== id))
  }

  const startEdit = (g: Goal) => {
    setEditingId(g.id)
    setEditingText(g.text)
  }

  const saveEdit = (id: number) => {
    const trimmed = editingText.trim()
    if (trimmed) {
      setGoals((list) => list.map((x) => (x.id === id ? { ...x, text: trimmed } : x)))
    }
    setEditingId(null)
    setEditingText('')
  }

  return (
    <section
      aria-labelledby="goals-title"
      className="flex flex-col rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="goals-title" className="text-base font-extrabold text-slate-900">
          Mục tiêu hôm nay
        </h2>
        {token ? (
          <button
            type="button"
            disabled={syncingRoadmap}
            onClick={() => void handleSyncFromRoadmap()}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-violet-300 bg-violet-50 px-2.5 py-1 text-[11px] font-extrabold text-violet-700 hover:bg-violet-100 disabled:opacity-50 transition"
          >
            <Sparkles className="size-3" />
            {syncingRoadmap ? 'Đang gợi ý...' : 'AI Gợi ý'}
          </button>
        ) : (
          <span className="text-xs font-semibold text-slate-500">Tự động lưu</span>
        )}
      </div>

      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
      >
        <label htmlFor="new-goal" className="sr-only">
          Thêm mục tiêu
        </label>
        <input
          id="new-goal"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="+ Thêm mục tiêu học tập..."
          className="h-11 flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:bg-white focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Thêm mục tiêu"
          disabled={!draft.trim()}
          style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-slate-900 hover:opacity-90 disabled:opacity-45 transition"
        >
          <Plus className="size-5" aria-hidden="true" />
        </button>
      </form>

      <ul className="mt-4 flex max-h-[340px] flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
        {goals.map((g) => {
          const isPinned =
            activeLessonFocus &&
            (activeLessonFocus.goalId === g.id || activeLessonFocus.lessonTitle === g.text)

          return (
            <li
              key={g.id}
              className={cn(
                'group flex flex-col gap-2 rounded-xl border px-3 py-3 transition-colors',
                g.done
                  ? 'border-emerald-200 bg-emerald-50/50'
                  : isPinned
                    ? 'border-violet-500 bg-violet-50/80 shadow-sm'
                    : g.source === 'roadmap'
                      ? 'border-violet-200 bg-violet-50/30 hover:border-violet-400'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-400',
              )}
            >
              <div className="flex items-start gap-2.5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={g.done}
                  aria-label={g.text}
                  onClick={() => toggle(g.id)}
                  className={cn(
                    'mt-0.5 flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-md border-2 transition-colors',
                    g.done
                      ? 'border-emerald-600 bg-emerald-600'
                      : 'border-slate-400 bg-white hover:border-violet-600',
                  )}
                >
                  {g.done && <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden="true" />}
                </button>

                <div className="min-w-0 flex-1">
                  {editingId === g.id ? (
                    <form
                      className="flex items-center gap-1.5"
                      onSubmit={(e) => {
                        e.preventDefault()
                        saveEdit(g.id)
                      }}
                    >
                      <input
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        autoFocus
                        className="h-8 flex-1 rounded-lg border border-violet-400 bg-white px-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Lưu mục tiêu"
                        style={{ backgroundColor: '#059669', color: '#FFFFFF' }}
                        className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:opacity-90"
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </button>
                      <button
                        type="button"
                        aria-label="Hủy sửa"
                        onClick={() => {
                          setEditingId(null)
                          setEditingText('')
                        }}
                        className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
                      >
                        <X className="size-3.5" />
                      </button>
                    </form>
                  ) : (
                    <>
                      <span
                        className={cn(
                          'block text-xs font-bold leading-relaxed transition-colors sm:text-sm',
                          g.done ? 'text-slate-400 line-through' : 'text-slate-900',
                        )}
                      >
                        {g.text}
                      </span>
                      {g.estimatedMinutes && !g.done && (
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold text-slate-500">
                          <Clock className="size-3 text-blue-600" />
                          Ước lượng: {g.estimatedMinutes} phút
                        </span>
                      )}
                    </>
                  )}
                </div>

                {editingId !== g.id && (
                  <div className="flex shrink-0 items-center gap-0.5">
                    {!g.done && (
                      <button
                        type="button"
                        aria-label={`Sửa ${g.text}`}
                        onClick={() => startEdit(g)}
                        className="cursor-pointer p-1 text-slate-400 opacity-70 transition-opacity hover:text-violet-600 group-hover:opacity-100"
                      >
                        <Pencil className="size-3.5" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label={`Xóa ${g.text}`}
                      onClick={() => remove(g.id)}
                      className="cursor-pointer p-1 text-slate-400 opacity-70 transition-opacity hover:text-red-600 group-hover:opacity-100"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {!g.done && (
                <div className="flex flex-wrap items-center justify-between gap-2 pl-7">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700">
                    {isPinned ? (
                      <>
                        <Pin className="size-3 text-violet-600" />
                        Đang ghim trên Pomodoro
                      </>
                    ) : g.href ? (
                      <>
                        <BookOpen className="size-3" />
                        Liên kết Lộ trình
                      </>
                    ) : (
                      <span className="text-slate-400">Mục tiêu cá nhân</span>
                    )}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {!isPinned && (
                      <button
                        type="button"
                        onClick={() => handlePinGoal(g, false)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 transition"
                      >
                        <Pin className="size-3" />
                        Ghim
                      </button>
                    )}
                    {g.href && (
                      <button
                        type="button"
                        onClick={() => handlePinGoal(g, true)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-violet-300 bg-white px-2.5 py-1 text-[11px] font-extrabold text-violet-700 hover:border-violet-700 hover:bg-violet-600 hover:text-white transition"
                      >
                        <Play className="size-3" />
                        Học + Pomodoro
                      </button>
                    )}
                  </div>
                </div>
              )}
            </li>
          )
        })}
        {goals.length === 0 && (
          <li className="py-8 text-center text-sm font-medium text-slate-500">
            Chưa có mục tiêu nào. Hãy thêm mục tiêu hoặc bấm &ldquo;AI Gợi ý&rdquo;!
          </li>
        )}
      </ul>

      <div className="mt-5 border-t border-slate-200 pt-4">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-slate-600">Tiến độ mục tiêu</span>
          <span className="text-violet-700">
            {doneCount}/{goals.length} ({pct}%)
          </span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full border border-slate-300 bg-slate-200">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${pct}%`, backgroundColor: '#7C3AED' }}
          />
        </div>
      </div>
    </section>
  )
}
