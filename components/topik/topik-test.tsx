'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  FileText,
  Flag,
  Headphones,
  History,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Trophy,
  X,
} from 'lucide-react'
import { TopikAdminView } from '@/components/topik/topik-admin-view'
import { useAuth } from '@/lib/auth-context'
import type { ExtendedTopikQuestion, ManagedTopikExam } from '@/lib/backend/topik-exam-store'
import { submitTopikExam } from '@/lib/topik/exam-source'
import { cn } from '@/lib/utils'

const WARNING_SECONDS = 5 * 60

interface SavedState {
  answers: Record<number, number>
  writingAnswers?: Record<number, string>
  flags: number[]
  endAt: number
  startedAt: number
  current: number
  listenCounts: Record<number, number>
}

interface TopikHistoryEntry {
  id: string
  examId: string
  examTitle: string
  level?: string
  score: number
  maxScore: number
  correctCount: number
  totalQuestions: number
  levelAchieved: string
  durationSeconds: number
  submittedAt: string
  answers?: Record<number, number>
  writingAnswers?: Record<number, string>
}

interface SubmittedInfo {
  answeredCount: number
  correctCount: number
  totalQuestions: number
  score: number
  maxScore: number
  levelAchieved: string
  durationSeconds: number
  autoSubmitted: boolean
}

function formatTime(total: number) {
  const safe = Math.max(0, Math.floor(total))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const storageKey = (examId: string, uid?: string | null) =>
  `hango_topik_${uid || 'guest'}_${examId}`

function loadSaved(examId: string, uid?: string | null): SavedState | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(storageKey(examId, uid))
    return raw ? (JSON.parse(raw) as SavedState) : null
  } catch {
    return null
  }
}

/* ============================================================
 * Trình phát âm thanh phần Nghe
 * ============================================================ */
function computeScriptDuration(script: string, rate: number = 1): number {
  if (!script) return 5
  // Bỏ nhãn người nói: "남자:", "여자:"
  const clean = script.replace(/^(남자|여자)\s*:\s*/gm, '').replace(/(남자|여자)\s*:\s*/g, ' ').trim()
  const chars = clean.replace(/\s+/g, '').length
  const sentences = (clean.match(/[.?!]+/g) || []).length
  const commas = (clean.match(/[,]+/g) || []).length
  // Tốc độ phát âm tiếng Hàn chuẩn (ko-KR) của trình duyệt:
  // Khoảng 2.8 ký tự/giây + 0.8s ngừng nghỉ giữa các câu + 0.4s ngắt dấu phẩy
  const totalSeconds = (chars / 2.8) + (sentences * 0.8) + (commas * 0.4)
  return Math.max(5, Math.round(totalSeconds / Math.max(0.2, rate)))
}

function ListeningPlayer({
  question,
  listenCount,
  maxListenCount,
  onListen,
  disabled,
}: {
  question: ExtendedTopikQuestion
  listenCount: number
  maxListenCount: number
  onListen: () => void
  disabled: boolean
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number>(0)
  const pausedOffsetRef = useRef<number>(0)

  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [fileDuration, setFileDuration] = useState(0)
  const [rate, setRate] = useState(1)

  const hasFile = Boolean(question.audioUrl)
  const hasScript = Boolean(question.audioScript)

  // Nếu file tải về có thời lượng > 5s (file ghi âm thực tế), ưu tiên file âm thanh.
  // Nếu file <= 5s (file mẫu chime/placeholder) hoặc không có file, tự động tính thời lượng chuẩn theo độ dài đoạn hội thoại tiếng Hàn.
  const useFileMode = hasFile && fileDuration > 5
  const scriptDuration = hasScript ? computeScriptDuration(question.audioScript || '', rate) : 0
  const duration = useFileMode ? fileDuration : (scriptDuration || fileDuration || 5)
  const remaining = Math.max(0, maxListenCount - listenCount)
  const canStartNew = remaining > 0 && !disabled

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const startSpeechTimer = (targetDur: number) => {
    stopTimer()
    startTimeRef.current = performance.now() - (pausedOffsetRef.current * 1000)
    timerRef.current = setInterval(() => {
      const elapsed = (performance.now() - startTimeRef.current) / 1000
      if (elapsed >= targetDur) {
        setPosition(targetDur)
      } else {
        setPosition(Math.round(elapsed * 10) / 10)
      }
    }, 100)
  }


  useEffect(() => {
    setPlaying(false)
    setPosition(0)
    pausedOffsetRef.current = 0
    stopTimer()
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }, [question.number])


  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate
  }, [rate])


  useEffect(() => {
    return () => {
      stopTimer()
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const speakScript = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !question.audioScript) return
    window.speechSynthesis.cancel()
    stopTimer()

    const u = new SpeechSynthesisUtterance(
      question.audioScript.replace(/^(남자|여자)\s*:\s*/gm, '').replace(/(남자|여자)\s*:\s*/g, ' '),
    )
    u.lang = 'ko-KR'
    u.rate = 0.9 * rate
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith('ko'))
    if (voice) u.voice = voice

    u.onstart = () => {
      setPlaying(true)
      startSpeechTimer(duration)
    }
    u.onend = () => {
      stopTimer()
      setPosition(duration)
      setTimeout(() => {
        setPlaying(false)
        setPosition(0)
        pausedOffsetRef.current = 0
      }, 300)
    }
    u.onerror = () => {
      stopTimer()
      setPlaying(false)
    }

    window.speechSynthesis.speak(u)
  }

  const handlePlayPause = () => {
    if (playing) {
      if (useFileMode) {
        audioRef.current?.pause()
      } else {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel()
        }
        stopTimer()
        pausedOffsetRef.current = position
      }
      setPlaying(false)
      return
    }

    const isNewListen = position === 0 || position >= duration
    if (isNewListen) {
      if (!canStartNew) return
      onListen()
      setPosition(0)
      pausedOffsetRef.current = 0
    }

    if (useFileMode) {
      const el = audioRef.current
      if (!el) return
      if (isNewListen) el.currentTime = 0
      void el.play().catch(() => {
        speakScript()
      })
    } else {
      speakScript()
    }
  }

  const handleReplay = () => {
    if (!canStartNew) return
    onListen()
    setPosition(0)
    pausedOffsetRef.current = 0
    stopTimer()

    if (useFileMode && audioRef.current) {
      audioRef.current.currentTime = 0
      void audioRef.current.play().catch(() => {
        speakScript()
      })
    } else {
      speakScript()
    }
  }

  const progress = duration > 0 ? position / duration : 0
  const hasPlayable = hasFile || hasScript

  return (
    <div className="mt-6 rounded-2xl border border-slate-300 bg-slate-50 p-4">
      {hasFile && (
        <audio
          ref={audioRef}
          src={question.audioUrl}
          preload="metadata"
          onPlay={() => {
            if (useFileMode) setPlaying(true)
          }}
          onPause={() => {
            if (useFileMode) setPlaying(false)
          }}
          onEnded={() => {
            if (useFileMode) {
              setPlaying(false)
              setPosition(0)
            }
          }}
          onTimeUpdate={(e) => {
            if (useFileMode) setPosition(e.currentTarget.currentTime)
          }}
          onLoadedMetadata={(e) => {
            setFileDuration(e.currentTarget.duration || 0)
          }}
          className="hidden"
        />
      )}

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={handlePlayPause}
          disabled={!playing && !canStartNew && !(hasPlayable && position > 0)}
          aria-label={playing ? 'Tạm dừng' : 'Phát âm thanh'}
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-slate-900 bg-[#2563EB] text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="ml-0.5 size-5" aria-hidden="true" />}
        </button>

        {hasPlayable ? (
          <div className="flex flex-1 items-center gap-3">
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={position}
              onChange={(e) => {
                const t = Number(e.target.value)
                setPosition(t)
                pausedOffsetRef.current = t
                if (useFileMode && audioRef.current) {
                  audioRef.current.currentTime = t
                }
              }}
              aria-label="Tua âm thanh"
              className="h-1.5 flex-1 cursor-pointer accent-[#2563EB]"
              style={{
                background: `linear-gradient(to right, #2563EB ${Math.min(100, Math.max(0, progress * 100))}%, #CBD5E1 ${Math.min(100, Math.max(0, progress * 100))}%)`,
              }}
            />
            <span className="shrink-0 font-mono text-sm tabular-nums text-slate-600">
              {formatTime(position)}/{formatTime(duration)}
            </span>
          </div>
        ) : (
          <div className="flex h-10 flex-1 items-center gap-[3px]" aria-hidden="true">
            {Array.from({ length: 40 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  'flex-1 rounded-full transition-all',
                  playing ? 'animate-pulse bg-[#2563EB]' : 'bg-slate-300',
                )}
                style={{
                  height: `${20 + Math.round(Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 80)}%`,
                  animationDelay: `${(i % 8) * 80}ms`,
                }}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={handleReplay}
          disabled={!canStartNew}
          aria-label="Nghe lại từ đầu"
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className={cn(remaining === 0 && 'font-bold text-amber-800')}>
          Lượt nghe còn lại: <b className="text-slate-900">{remaining}</b>/{maxListenCount}
        </span>
        <label className="flex items-center gap-1.5">
          Tốc độ
          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="rounded-md border border-slate-300 bg-white px-1.5 py-0.5 font-semibold text-slate-900"
          >
            <option value={0.75}>0.75x</option>
            <option value={1}>1x</option>
            <option value={1.25}>1.25x</option>
          </select>
        </label>
      </div>
    </div>
  )
}

/* ============================================================
 * Màn hình Thi thử TOPIK (Phân quyền Admin / Student)
 * ============================================================ */
export function TopikTest() {
  const { user, profile, token, refreshProfile } = useAuth()
  const isAdmin = Boolean(profile?.role === 'admin' || profile?.isRootAdmin)

  // Danh sách đề thi dành cho Student (và đề đang được chọn để làm bài)
  const [examsList, setExamsList] = useState<ManagedTopikExam[]>([])
  const [selectedExam, setSelectedExam] = useState<ManagedTopikExam | null>(null)
  const [loadingList, setLoadingList] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  // Tìm kiếm & lọc cấp độ trên màn hình Chọn đề thi của Student
  const [examSearchQuery, setExamSearchQuery] = useState('')
  const [examLevelFilter, setExamLevelFilter] = useState<'ALL' | 'TOPIK I' | 'TOPIK II'>('ALL')

  // Trạng thái làm bài thi
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(1)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [writingAnswers, setWritingAnswers] = useState<Record<number, string>>({})
  const [flags, setFlags] = useState<number[]>([])
  const [listenCounts, setListenCounts] = useState<Record<number, number>>({})
  const [endAt, setEndAt] = useState<number>(0)
  const [startedAt, setStartedAt] = useState<number>(0)
  const [now, setNow] = useState<number>(() => Date.now())
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<SubmittedInfo | null>(null)
  const [hasSaved, setHasSaved] = useState(false)
  const submittedRef = useRef(false)

  // Chế độ Đánh giá năng lực liên kết Lộ trình (Random TOPIK I -> >70% làm tiếp Random TOPIK II -> Mở khóa chặng)
  const [placementMode, setPlacementMode] = useState<'topik1' | 'topik2' | null>(null)
  const [placementUnlocked, setPlacementUnlocked] = useState<{
    unlockedLevelId: number
    unlockedDisplayOrder: number
    levelTitle: string
    levelBadge: string
  } | null>(null)
  const placementAutoPickedRef = useRef(false)
  const [showHistoryModal, setShowHistoryModal] = useState(false)
  const [historyLoading, setHistoryLoading] = useState(false)
  const [historyList, setHistoryList] = useState<TopikHistoryEntry[]>([])

  // Nạp danh sách các đề thi đang mở cho Student
  const fetchStudentExams = useCallback(async () => {
    setLoadingList(true)
    setLoadError(null)
    try {
      const res = await fetch('/api/topik/exams')
      const json = await res.json()
      if (!res.ok || !json.success) {
        setLoadError(json.error || 'Không tải được danh sách đề thi.')
        return
      }
      setExamsList(json.exams || [])
    } catch {
      setLoadError('Không tải được danh sách đề thi. Vui lòng thử lại.')
    } finally {
      setLoadingList(false)
    }
  }, [])


  useEffect(() => {
    if (!isAdmin) {
      void fetchStudentExams()
    }
  }, [isAdmin, fetchStudentExams])

  const filteredStudentExams = useMemo(() => {
    const q = examSearchQuery.trim().toLowerCase()
    return examsList.filter((e) => {
      if (examLevelFilter !== 'ALL' && e.level !== examLevelFilter) return false
      if (q) {
        const matchTitle = e.title.toLowerCase().includes(q)
        const matchDesc = (e.description || '').toLowerCase().includes(q)
        if (!matchTitle && !matchDesc) return false
      }
      return true
    })
  }, [examsList, examSearchQuery, examLevelFilter])

  const exam = selectedExam
  const total = exam?.questions.length ?? 0
  const secondsLeft = started
    ? Math.max(0, Math.round((endAt - now) / 1000))
    : (exam?.durationMinutes ?? 0) * 60
  const urgent = started && secondsLeft <= WARNING_SECONDS
  const question = exam?.questions.find((q) => q.number === current) ?? exam?.questions[0]
  const answeredCount = exam
    ? exam.questions.filter((q) =>
        q.section === 'writing'
          ? Boolean(writingAnswers[q.number]?.trim())
          : answers[q.number] !== undefined,
      ).length
    : Object.keys(answers).length
  const unanswered = useMemo(
    () =>
      exam
        ? exam.questions
            .filter((q) =>
              q.section === 'writing'
                ? !writingAnswers[q.number]?.trim()
                : answers[q.number] === undefined,
            )
            .map((q) => q.number)
        : [],
    [exam, answers, writingAnswers],
  )
  const listeningQs = exam?.questions.filter((q) => q.section === 'listening') ?? []
  const writingQs = exam?.questions.filter((q) => q.section === 'writing') ?? []
  const readingQs = exam?.questions.filter((q) => q.section === 'reading') ?? []

  // Chọn 1 đề thi từ danh sách
  const handleSelectExam = useCallback((targetExam: ManagedTopikExam) => {
    submittedRef.current = false
    setSelectedExam(targetExam)
    setStarted(false)
    setSubmitted(null)
    setPlacementUnlocked(null)
    setAnswers({})
    setWritingAnswers({})
    setFlags([])
    setListenCounts({})
    setCurrent(targetExam.questions[0]?.number ?? 1)
    setHasSaved(Boolean(loadSaved(targetExam.examId, profile?.uid || user?.uid)))
  }, [])

  // Chọn ngẫu nhiên 1 đề TOPIK I hoặc TOPIK II cho luồng đánh giá năng lực -> mở khóa lộ trình
  const pickRandomExamByLevel = useCallback(
    (targetLevel: 'TOPIK I' | 'TOPIK II', nextMode: 'topik1' | 'topik2') => {
      const pool = examsList.filter((e) => e.level === targetLevel && e.isActive !== false)
      if (pool.length === 0) return
      const chosen = pool[Math.floor(Math.random() * pool.length)]
      setPlacementMode(nextMode)
      handleSelectExam(chosen)
    },
    [examsList, handleSelectExam],
  )

  const openHistoryModal = useCallback(async () => {
    setShowHistoryModal(true)
    setHistoryLoading(true)
    const activeUid = profile?.uid || user?.uid || 'guest'
    let localItems: TopikHistoryEntry[] = []
    try {
      const raw = localStorage.getItem(`hango_topik_history_${activeUid}`)
      if (raw) localItems = JSON.parse(raw) as TopikHistoryEntry[]
    } catch {
      localItems = []
    }

    let remoteItems: TopikHistoryEntry[] = []
    if (token) {
      try {
        const res = await fetch('/api/topik/history', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const json = await res.json()
        if (res.ok && json.success && Array.isArray(json.history)) {
          remoteItems = json.history.map((h: TopikHistoryEntry, i: number) => ({
            ...h,
            id: h.id || `remote_${h.examId}_${h.submittedAt}_${i}`,
          }))
        }
      } catch {
        // ignore network error
      }
    }

    // Gộp lịch sử từ server và bản lưu chi tiết tại trình duyệt (ưu tiên bản có answers)
    const merged: TopikHistoryEntry[] = [...localItems]
    for (const r of remoteItems) {
      const exists = merged.some(
        (m) =>
          m.examId === r.examId &&
          Math.abs(new Date(m.submittedAt).getTime() - new Date(r.submittedAt).getTime()) < 60000,
      )
      if (!exists) merged.push(r)
    }
    merged.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    setHistoryList(merged)
    setHistoryLoading(false)
  }, [profile?.uid, user?.uid, token])

  const reviewHistoryAttempt = (entry: TopikHistoryEntry) => {
    const target = examsList.find((e) => e.examId === entry.examId)
    if (!target) return
    submittedRef.current = true
    setShowHistoryModal(false)
    setSelectedExam(target)
    setStarted(false)
    setAnswers(entry.answers || {})
    setWritingAnswers(entry.writingAnswers || {})
    setPlacementUnlocked(null)
    setSubmitted({
      answeredCount:
        (entry.answers ? Object.keys(entry.answers).length : 0) +
        (entry.writingAnswers
          ? Object.values(entry.writingAnswers).filter((v) => String(v || '').trim().length > 0).length
          : 0) || entry.totalQuestions,
      correctCount: entry.correctCount,
      totalQuestions: entry.totalQuestions,
      score: entry.score,
      maxScore: entry.maxScore,
      levelAchieved: entry.levelAchieved,
      durationSeconds: entry.durationSeconds,
      autoSubmitted: false,
    })
  }

  useEffect(() => {
    if (isAdmin || loadingList || examsList.length === 0 || placementAutoPickedRef.current || selectedExam) return
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const p = params.get('placement')
    if (p === 'topik1') {
      placementAutoPickedRef.current = true
      pickRandomExamByLevel('TOPIK I', 'topik1')
    } else if (p === 'topik2') {
      placementAutoPickedRef.current = true
      pickRandomExamByLevel('TOPIK II', 'topik2')
    }
  }, [isAdmin, loadingList, examsList, selectedExam, pickRandomExamByLevel])

  // Bắt đầu / tiếp tục làm bài
  const startExam = (resume: boolean) => {
    if (!exam) return
    submittedRef.current = false
    const activeUid = profile?.uid || user?.uid
    const saved = resume ? loadSaved(exam.examId, activeUid) : null
    if (saved && saved.endAt > Date.now()) {
      setAnswers(saved.answers)
      setWritingAnswers(saved.writingAnswers ?? {})
      setFlags(saved.flags)
      setListenCounts(saved.listenCounts ?? {})
      setCurrent(saved.current)
      setEndAt(saved.endAt)
      setStartedAt(saved.startedAt)
    } else {
      localStorage.removeItem(storageKey(exam.examId, activeUid))
      const t = Date.now()
      setAnswers({})
      setWritingAnswers({})
      setFlags([])
      setListenCounts({})
      setCurrent(exam.questions[0]?.number ?? 1)
      setStartedAt(t)
      setEndAt(t + exam.durationMinutes * 60 * 1000)
    }
    setNow(Date.now())
    setStarted(true)
  }

  // Đồng hồ đếm ngược

  useEffect(() => {
    if (!started || submitted) return
    const id = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(id)
  }, [started, submitted])

  // Tự lưu bài làm

  useEffect(() => {
    if (!exam || !started || submitted) return
    const activeUid = profile?.uid || user?.uid
    const state: SavedState = { answers, writingAnswers, flags, endAt, startedAt, current, listenCounts }
    try {
      localStorage.setItem(storageKey(exam.examId, activeUid), JSON.stringify(state))
    } catch {
      // ignore quota error
    }
  }, [exam, started, submitted, answers, writingAnswers, flags, endAt, startedAt, current, listenCounts, profile?.uid, user?.uid])

  const doSubmit = useCallback(
    async (autoSubmitted: boolean) => {
      if (!exam || submittedRef.current) return
      submittedRef.current = true
      setSubmitting(true)
      setConfirmOpen(false)
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
      const durationSeconds = Math.min(
        exam.durationMinutes * 60,
        Math.max(1, Math.round((Date.now() - startedAt) / 1000)),
      )
      const answeredTotal =
        Object.keys(answers).length +
        Object.values(writingAnswers).filter((v) => v.trim().length > 0).length
      const totalQs = exam.questions.length

      // Chấm điểm thực tế dựa trên correctIndex (Listening/Reading) và độ hoàn thiện (Writing)
      let correctCount = 0
      for (const q of exam.questions) {
        if (q.section === 'writing') {
          const txt = (writingAnswers[q.number] || '').trim()
          if (txt.length >= 15) {
            correctCount++
          }
          continue
        }
        const userAns = answers[q.number]
        const rightIdx = typeof q.correctIndex === 'number' ? q.correctIndex : 0
        if (userAns !== undefined && userAns === rightIdx) {
          correctCount++
        }
      }
      const maxScore = exam.level === 'TOPIK II' ? 300 : 200
      const score = totalQs > 0 ? Math.round((correctCount / totalQs) * maxScore) : 0
      const levelAchieved =
        exam.level === 'TOPIK II'
          ? score >= 230
            ? 'TOPIK II - Cấp 6'
            : score >= 190
              ? 'TOPIK II - Cấp 5'
              : score >= 150
                ? 'TOPIK II - Cấp 4'
                : score >= 120
                  ? 'TOPIK II - Cấp 3'
                  : 'Chưa đạt cấp (< 120đ)'
          : score >= 140
            ? 'TOPIK I - Cấp 2'
            : score >= 80
              ? 'TOPIK I - Cấp 1'
              : 'Chưa đạt cấp (< 80đ)'

      try {
        await submitTopikExam({ examId: exam.examId, answers, durationSeconds, autoSubmitted }, token)
      } catch {
        // ignore
      }

      // Đồng bộ kết quả & XP về hệ thống HANGO (/api/srs/review)
      const activeUid = profile?.uid || user?.uid
      if (activeUid) {
        try {
          await fetch('/api/srs/review', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify({
              activityType: 'topik',
              uid: activeUid,
              examId: exam.examId,
              examTitle: exam.title,
              level: exam.level,
              maxScore,
              correctCount,
              totalQuestions: totalQs,
              durationSeconds: Math.max(60, durationSeconds),
            }),
          })
          void refreshProfile()
        } catch {
          // ignore network error
        }
      }

      // Tự động mở khóa chặng lộ trình phù hợp dựa trên kết quả bài thi
      const correctPct = totalQs > 0 ? Math.round((correctCount / totalQs) * 100) : 0
      const targetOrder =
        exam.level === 'TOPIK I'
          ? correctPct > 70
            ? 3
            : correctPct >= 40
              ? 3
              : 2
          : correctPct >= 75
            ? 7
            : correctPct >= 55
              ? 6
              : correctPct >= 35
                ? 5
                : 4

      if (activeUid) {
        try {
          if (exam.level === 'TOPIK II' || correctPct <= 70) {
            localStorage.setItem(`hango_placement_done_${activeUid}`, '1')
          }
          if (token) {
            const unlockRes = await fetch('/api/learning-progress/placement-unlock', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ targetDisplayOrder: targetOrder }),
            })
            if (unlockRes.ok) {
              const unlockJson = await unlockRes.json()
              if (unlockJson.success) {
                setPlacementUnlocked({
                  unlockedLevelId: unlockJson.unlockedLevelId,
                  unlockedDisplayOrder: unlockJson.unlockedDisplayOrder,
                  levelTitle: unlockJson.levelTitle,
                  levelBadge: unlockJson.levelBadge,
                })
              }
            }
          }
        } catch {
          // ignore unlock error
        }
      }

      try {
        const histKey = `hango_topik_history_${activeUid || 'guest'}`
        const prevRaw = localStorage.getItem(histKey)
        const prevList: TopikHistoryEntry[] = prevRaw ? JSON.parse(prevRaw) : []
        const newEntry: TopikHistoryEntry = {
          id: `topik_${Date.now()}`,
          examId: exam.examId,
          examTitle: exam.title,
          level: exam.level,
          score,
          maxScore,
          correctCount,
          totalQuestions: totalQs,
          levelAchieved,
          durationSeconds,
          submittedAt: new Date().toISOString(),
          answers,
          writingAnswers,
        }
        localStorage.setItem(histKey, JSON.stringify([newEntry, ...prevList].slice(0, 30)))
      } catch {
        // ignore storage quota
      }

      localStorage.removeItem(storageKey(exam.examId, activeUid))
      setSubmitted({
        answeredCount: answeredTotal,
        correctCount,
        totalQuestions: totalQs,
        score,
        maxScore,
        levelAchieved,
        durationSeconds,
        autoSubmitted,
      })
      setSubmitting(false)
    },
    [exam, answers, writingAnswers, startedAt, token, profile?.uid, user?.uid, refreshProfile],
  )

  // Hết giờ → tự nộp bài

  useEffect(() => {
    if (started && !submitted && secondsLeft === 0) void doSubmit(true)
  }, [started, submitted, secondsLeft, doSubmit])

  // Phím tắt: ← → chuyển câu, 1-4 chọn đáp án, F đánh dấu

  useEffect(() => {
    if (!started || submitted || !exam) return
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight') setCurrent((c) => Math.min(total, c + 1))
      else if (e.key === 'ArrowLeft') setCurrent((c) => Math.max(1, c - 1))
      else if (['1', '2', '3', '4'].includes(e.key))
        setAnswers((a) => ({ ...a, [current]: Number(e.key) - 1 }))
      else if (e.key.toLowerCase() === 'f')
        setFlags((f) => (f.includes(current) ? f.filter((n) => n !== current) : [...f, current]))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [started, submitted, exam, current, total])

  const toggleFlag = () =>
    setFlags((f) => (f.includes(current) ? f.filter((n) => n !== current) : [...f, current]))

  /* =====================================================================
     VAI TRÒ ADMIN: HIỂN THỊ GIAO DIỆN QUẢN LÝ ĐỀ THI THỬ TOPIK
     (Nếu Admin chưa bấm "Thi thử" trên 1 đề cụ thể)
     ===================================================================== */
  if (isAdmin && !selectedExam) {
    return (
      <TopikAdminView
        onTryExamAsStudent={(targetExam) => {
          handleSelectExam(targetExam)
        }}
      />
    )
  }

  /* =====================================================================
     VAI TRÒ STUDENT (BƯỚC 1): DANH SÁCH ĐỀ THI THỬ TOPIK ĐỂ CHỌN ĐỀ
     ===================================================================== */
  if (!selectedExam) {
    return (
      <div className="min-h-screen w-full px-3 py-6 text-slate-900 md:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          {/* Header Danh sách Đề thi thử TOPIK */}
          <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
            <div className="flex flex-wrap items-center gap-4">
              <img
                src="/images/mascot/hango-writing.png"
                alt="Linh vật HANGO luyện thi TOPIK - 쓰기"
                className="h-24 w-auto shrink-0 object-contain drop-shadow-sm"
              />
              <div className="flex-1">
                <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                  Thi thử TOPIK I & II
                </h1>
                <p className="mt-1.5 max-w-3xl text-sm font-normal leading-relaxed text-slate-600">
                  Chọn một đề thi thử bên dưới để bắt đầu làm bài Nghe hiểu & Đọc hiểu có bấm giờ đếm ngược và chấm điểm tự động.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void openHistoryModal()}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-slate-800 bg-white px-4 text-xs font-bold text-slate-900 shadow-sm transition hover:bg-slate-50"
                >
                  <History className="size-4 text-[#2563EB]" />
                  <span>Lịch sử làm bài</span>
                </button>
                <button
                  type="button"
                  onClick={() => pickRandomExamByLevel('TOPIK I', 'topik1')}
                  disabled={loadingList || examsList.filter((e) => e.level === 'TOPIK I').length === 0}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-slate-900 bg-[#7C3AED] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#6D28D9] disabled:opacity-50"
                >
                  <span>🎯 Thi thử đánh giá năng lực (Random TOPIK I)</span>
                </button>
              </div>
            </div>
          </section>

          {/* Thanh lọc cấp độ & tìm kiếm đề thi */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-slate-800 bg-white p-2.5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', 'TOPIK I', 'TOPIK II'] as const).map((lv) => {
                const count =
                  lv === 'ALL'
                    ? examsList.length
                    : examsList.filter((e) => e.level === lv).length
                const active = examLevelFilter === lv
                return (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setExamLevelFilter(lv)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all',
                      active
                        ? lv === 'TOPIK II'
                          ? 'border-slate-900 bg-[#FEF08A] text-amber-950 shadow-sm'
                          : 'border-slate-900 bg-[#2563EB] text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white',
                    )}
                  >
                    <span>{lv === 'ALL' ? 'Tất cả' : lv}</span>
                    <span
                      className={cn(
                        'rounded-md px-1.5 py-0.5 text-[11px] font-black',
                        active
                          ? lv === 'TOPIK II'
                            ? 'bg-amber-950/10 text-amber-950'
                            : 'bg-white/20 text-white'
                          : 'bg-slate-200 text-slate-700',
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={examSearchQuery}
                onChange={(e) => setExamSearchQuery(e.target.value)}
                placeholder="Tìm kiếm kỳ thi (vd: 36, 83, 102)..."
                aria-label="Tìm kiếm đề thi thử"
                className="h-9 w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Danh sách đề thi dạng 2 cột gọn gàng (TOPIK II trái · TOPIK I phải) */}
          {loadError ? (
            <div className="rounded-2xl border-[1.5px] border-red-600 bg-red-50 p-8 text-center text-sm font-semibold text-red-900">
              {loadError}
            </div>
          ) : loadingList ? (
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-40 animate-pulse rounded-2xl border-[1.5px] border-slate-800 bg-white p-5"
                />
              ))}
            </div>
          ) : filteredStudentExams.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-[1.5px] border-slate-800 bg-white p-10 text-center shadow-[0_2px_0_rgba(15,23,42,0.06)]">
              <FileText className="size-10 text-[#2563EB]" />
              <p className="mt-3 text-base font-bold text-slate-900">
                {examsList.length === 0
                  ? 'Hiện chưa có đề thi thử nào được mở'
                  : 'Không tìm thấy đề thi phù hợp'}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {examsList.length === 0
                  ? 'Quản trị viên đang cập nhật bộ đề thi thử TOPIK mới. Bạn vui lòng quay lại sau nhé!'
                  : 'Hãy thử chọn lại cấp độ "Tất cả" hoặc xóa từ khóa tìm kiếm.'}
              </p>
            </div>
          ) : (() => {
            const getPeriodNum = (t: string) => {
              const m = t.match(/Kỳ\s*(\d+)/i)
              return m ? Number(m[1]) : 999
            }
            const sorted = [...filteredStudentExams].sort(
              (a, b) => getPeriodNum(a.title) - getPeriodNum(b.title),
            )
            const renderCard = (item: ManagedTopikExam) => {
              const isTopik2 = item.level === 'TOPIK II'
              const periodMatch = item.title.match(/Kỳ\s*(\d+)/i)
              const periodNum = periodMatch ? periodMatch[1] : null
              const maxPoints = isTopik2 ? 300 : 200
              const savedInProgress = loadSaved(item.examId, profile?.uid || user?.uid)
              const isResumable = Boolean(savedInProgress && savedInProgress.endAt > Date.now())

              return (
                <article
                  key={item.examId}
                  onClick={() => handleSelectExam(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleSelectExam(item)
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={cn(
                    'group cursor-pointer rounded-2xl border-[1.5px] border-slate-800 p-4 shadow-[0_2px_0_rgba(15,23,42,0.06)] transition-all hover:-translate-y-0.5 hover:shadow-md',
                    isTopik2 ? 'bg-[#FFFBEB]' : 'bg-[#EFF6FF]',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'rounded-md border border-slate-800 px-2.5 py-0.5 text-[11px] font-black',
                          isTopik2
                            ? 'bg-[#FDE047] text-amber-950'
                            : 'bg-[#2563EB] text-white',
                        )}
                      >
                        {item.level}
                      </span>
                      {isResumable && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-blue-400 bg-white px-2 py-0.5 text-[11px] font-bold text-blue-900">
                          <Clock className="size-3" />
                          Đang làm dở
                        </span>
                      )}
                    </div>
                    <ChevronRight className="size-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-900" />
                  </div>

                  <h2 className="mt-2.5 flex items-center gap-2 text-base font-black text-slate-900 group-hover:text-[#2563EB]">
                    <span className="truncate">
                      {periodNum ? `Đề thi thử ${item.level} · Kỳ` : item.title}
                    </span>
                    {periodNum && (
                      <span
                        className={cn(
                          'inline-flex shrink-0 items-center justify-center rounded-lg px-2 py-0.5 text-xs font-black text-white',
                          isTopik2 ? 'bg-amber-600' : 'bg-[#2563EB]',
                        )}
                      >
                        {periodNum}
                      </span>
                    )}
                  </h2>

                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl border border-slate-300 bg-white/95 px-2 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                        ≡ Câu
                      </p>
                      <p className="mt-0.5 text-sm font-black text-slate-900">
                        {item.questions.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-300 bg-white/95 px-2 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                        🏅 Điểm
                      </p>
                      <p className="mt-0.5 text-sm font-black text-slate-900">{maxPoints}</p>
                    </div>
                    <div className="rounded-xl border border-slate-300 bg-white/95 px-2 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                        ⏱ Phút
                      </p>
                      <p className="mt-0.5 text-sm font-black text-slate-900">
                        {item.durationMinutes}
                      </p>
                    </div>
                  </div>
                </article>
              )
            }

            if (examLevelFilter === 'ALL') {
              const topik2List = sorted.filter((e) => e.level === 'TOPIK II')
              const topik1List = sorted.filter((e) => e.level === 'TOPIK I')
              return (
                <div className="grid items-start gap-4 md:grid-cols-2">
                  <div className="flex flex-col gap-3.5">{topik2List.map(renderCard)}</div>
                  <div className="flex flex-col gap-3.5">{topik1List.map(renderCard)}</div>
                </div>
              )
            }

            return <div className="grid gap-4 md:grid-cols-2">{sorted.map(renderCard)}</div>
          })()}
        </main>

        {/* Modal Lịch sử làm bài thi thử TOPIK */}
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
            <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border-[1.5px] border-slate-800 bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <div className="flex items-center gap-2">
                  <History className="size-5 text-[#2563EB]" />
                  <h3 className="text-lg font-black text-slate-900">Lịch sử làm bài TOPIK</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHistoryModal(false)}
                  className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Đóng
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {historyLoading ? (
                  <div className="flex items-center justify-center py-10 text-xs font-semibold text-slate-500">
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Đang tải lịch sử làm bài...
                  </div>
                ) : historyList.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
                    <p className="text-sm font-bold text-slate-800">Bạn chưa có bài thi nào được lưu</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Hãy chọn một đề thi thử TOPIK I hoặc II và nộp bài để xem lại kết quả, điểm mạnh/yếu và lời giải chi tiết tại đây.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {historyList.map((h) => {
                      const pct =
                        h.totalQuestions > 0 ? Math.round((h.correctCount / h.totalQuestions) * 100) : 0
                      const canReview = Boolean(
                        h.answers && examsList.some((e) => e.examId === h.examId),
                      )
                      return (
                        <div
                          key={h.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 bg-slate-50/70 p-4"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-bold text-slate-800">
                                {h.levelAchieved}
                              </span>
                              <span className="text-[11px] text-slate-500">
                                {new Date(h.submittedAt).toLocaleString('vi-VN')}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-sm font-extrabold text-slate-900">
                              {h.examTitle}
                            </p>
                            <p className="mt-1 text-xs text-slate-600">
                              Điểm: <b className="text-[#2563EB]">{h.score}/{h.maxScore}</b> · Đúng{' '}
                              <b className="text-emerald-700">
                                {h.correctCount}/{h.totalQuestions} ({pct}%)
                              </b>{' '}
                              · Thời gian: {formatTime(h.durationSeconds)}
                            </p>
                          </div>

                          {canReview ? (
                            <button
                              type="button"
                              onClick={() => reviewHistoryAttempt(h)}
                              className="inline-flex h-9 shrink-0 items-center rounded-xl border border-slate-900 bg-[#2563EB] px-3.5 text-xs font-bold text-white hover:bg-blue-600"
                            >
                              Xem lại bài làm →
                            </button>
                          ) : (
                            <span className="text-[11px] font-semibold text-slate-400">
                              Chỉ lưu điểm tổng
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  /* ---------- Màn hình giới thiệu đề đã chọn trước khi bấm giờ ---------- */
  if (!started && exam) {
    return (
      <div className="min-h-screen w-full px-3 py-6 text-slate-900 md:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <div>
            <button
              type="button"
              onClick={() => setSelectedExam(null)}
              className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-slate-800 bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-sm transition hover:bg-slate-50"
            >
              <ArrowLeft className="size-4 text-[#2563EB]" />
              <span>{isAdmin ? 'Quay lại Quản lý đề thi (Admin)' : 'Quay lại danh sách đề thi'}</span>
            </button>
          </div>

          <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#2563EB] text-white shadow-sm">
                <Headphones className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                  Thi thử TOPIK I & II
                </h1>
                <p className="mt-1.5 max-w-3xl text-sm font-normal leading-relaxed text-slate-600">
                  Làm đề thi thử Nghe hiểu & Đọc hiểu có đồng hồ đếm ngược thời gian thực, tự động lưu bài làm và đánh dấu câu hỏi xem lại.
                </p>
              </div>
            </div>
          </section>

          <div className="mx-auto w-full max-w-2xl rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2.5 py-1 text-xs font-bold text-amber-950">
                  {exam.level}
                </span>
                <h2 className="mt-3 text-2xl font-black text-slate-900">{exam.title}</h2>
                {exam.description && (
                  <p className="mt-1.5 text-sm text-slate-600">{exam.description}</p>
                )}
              </div>
              <img
                src="/images/mascot/hango-topik-fire.png"
                alt="Quyết tâm thi TOPIK - 할 수 있다!"
                className="h-24 w-auto shrink-0 object-contain drop-shadow-sm"
              />
            </div>
            <dl
              className={cn(
                'mt-6 grid gap-3 text-center',
                writingQs.length > 0 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3',
              )}
            >
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                <dt className="text-xs font-semibold text-slate-500">Thời gian</dt>
                <dd className="mt-1 text-lg font-black text-slate-900">{exam.durationMinutes} phút</dd>
              </div>
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                <dt className="text-xs font-semibold text-slate-500">Phần Nghe</dt>
                <dd className="mt-1 text-lg font-black text-[#2563EB]">{listeningQs.length} câu</dd>
              </div>
              {writingQs.length > 0 && (
                <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                  <dt className="text-xs font-semibold text-slate-500">Phần Viết</dt>
                  <dd className="mt-1 text-lg font-black text-emerald-700">{writingQs.length} câu</dd>
                </div>
              )}
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                <dt className="text-xs font-semibold text-slate-500">Phần Đọc</dt>
                <dd className="mt-1 text-lg font-black text-violet-700">{readingQs.length} câu</dd>
              </div>
            </dl>
            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              <li>
                • Mỗi câu phần Nghe được nghe tối đa <b className="text-slate-900">{exam.maxListenCount} lần</b>.
              </li>
              <li>
                • Hết giờ hệ thống sẽ <b className="text-slate-900">tự động nộp bài</b>.
              </li>
              <li>• Bài làm được tự lưu, tải lại trang vẫn tiếp tục được.</li>
              <li>• Phím tắt: ← → chuyển câu · 1–4 chọn đáp án · F đánh dấu xem lại.</li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {hasSaved && (
                <button
                  type="button"
                  onClick={() => startExam(true)}
                  className="h-11 flex-1 rounded-xl border border-slate-900 bg-[#2563EB] font-bold text-white shadow-sm hover:bg-blue-600"
                >
                  Tiếp tục bài đang làm
                </button>
              )}
              <button
                type="button"
                onClick={() => startExam(false)}
                className={cn(
                  'h-11 flex-1 rounded-xl font-bold',
                  hasSaved
                    ? 'border border-slate-800 bg-white text-slate-900 hover:bg-slate-50'
                    : 'border border-slate-900 bg-[#2563EB] text-white shadow-sm hover:bg-blue-600',
                )}
              >
                {hasSaved ? 'Làm lại từ đầu' : 'Bắt đầu làm bài'}
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  /* ---------- Màn hình kết quả & đối chiếu đáp án sau khi nộp bài ---------- */
  if (submitted && exam) {
    // Phân tích Điểm mạnh & Điểm yếu theo kỹ năng / dạng câu hỏi (tách riêng câu đã làm vs bỏ trống)
    const sectionTotals: Record<
      'listening' | 'writing' | 'reading',
      { correct: number; answered: number; total: number }
    > = {
      listening: { correct: 0, answered: 0, total: 0 },
      writing: { correct: 0, answered: 0, total: 0 },
      reading: { correct: 0, answered: 0, total: 0 },
    }
    const skillMap = new Map<
      string,
      { correct: number; answered: number; total: number; section: string }
    >()

    let totalAnswered = 0
    for (const q of exam.questions) {
      const rightIdx = typeof q.correctIndex === 'number' ? q.correctIndex : 0
      const isAnswered =
        q.section === 'writing'
          ? (writingAnswers[q.number] || '').trim().length > 0
          : answers[q.number] !== undefined
      const isRight =
        q.section === 'writing'
          ? (writingAnswers[q.number] || '').trim().length >= 15
          : answers[q.number] === rightIdx

      sectionTotals[q.section].total += 1
      if (isAnswered) {
        sectionTotals[q.section].answered += 1
        totalAnswered += 1
      }
      if (isRight) sectionTotals[q.section].correct += 1

      const defaultTag =
        q.section === 'listening'
          ? 'Nghe hiểu chung'
          : q.section === 'writing'
            ? 'Kỹ năng Viết'
            : 'Đọc hiểu chung'
      const tag = (q as ExtendedTopikQuestion & { skillTag?: string }).skillTag || defaultTag
      const prev = skillMap.get(tag) || { correct: 0, answered: 0, total: 0, section: q.section }
      prev.total += 1
      if (isAnswered) prev.answered += 1
      if (isRight) prev.correct += 1
      skillMap.set(tag, prev)
    }

    const totalUnanswered = Math.max(0, exam.questions.length - totalAnswered)
    const completionRatio = exam.questions.length > 0 ? totalAnswered / exam.questions.length : 0
    const completionPct = Math.round(completionRatio * 100)
    const insufficientData = completionRatio < 0.3

    const skillBreakdown = Array.from(skillMap.entries()).map(([tag, st]) => ({
      tag,
      correct: st.correct,
      answered: st.answered,
      unanswered: st.total - st.answered,
      total: st.total,
      percent: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
      attemptedPercent: st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0,
      section: st.section,
    }))

    // Chỉ đánh giá điểm mạnh/yếu trên các nhóm kỹ năng học viên thực sự có làm bài (tránh gán oan câu bỏ trống)
    const attemptedSkills = skillBreakdown.filter((s) => s.answered > 0)
    const strengths = attemptedSkills
      .filter((s) => (insufficientData ? s.attemptedPercent >= 70 : s.percent >= 70))
      .sort((a, b) => b.percent - a.percent)
    const weaknesses = attemptedSkills
      .filter((s) => (insufficientData ? s.attemptedPercent < 70 : s.percent < 70))
      .sort((a, b) => a.percent - b.percent)
    const correctPct = submitted.totalQuestions > 0 ? Math.round((submitted.correctCount / submitted.totalQuestions) * 100) : 0
    const passedTopik1ToTopik2 = exam.level === 'TOPIK I' && !insufficientData && correctPct > 70

    // Tổng hợp các lỗi hay mắc phải CHỈ từ các câu đã chọn/viết nhưng sai (không gộp câu bỏ trống)
    const wrongQuestions = exam.questions.filter((q) => {
      if (q.section === 'writing') {
        const txt = (writingAnswers[q.number] || '').trim()
        return txt.length > 0 && txt.length < 15
      }
      const rightIdx = typeof q.correctIndex === 'number' ? q.correctIndex : 0
      return answers[q.number] !== undefined && answers[q.number] !== rightIdx
    })
    const mistakeMap = new Map<string, { tag: string; wrongNums: number[]; sampleTip: string }>()
    for (const wq of wrongQuestions) {
      const defaultTag =
        wq.section === 'listening'
          ? 'Nghe hiểu chung'
          : wq.section === 'writing'
            ? 'Kỹ năng Viết'
            : 'Đọc hiểu chung'
      const tag = (wq as ExtendedTopikQuestion & { skillTag?: string }).skillTag || defaultTag
      const prev = mistakeMap.get(tag) || {
        tag,
        wrongNums: [],
        sampleTip: wq.explanation || 'Cần xem lại cấu trúc và từ vựng trọng tâm của dạng bài này.',
      }
      prev.wrongNums.push(wq.number)
      mistakeMap.set(tag, prev)
    }
    const commonMistakes = Array.from(mistakeMap.values())
      .sort((a, b) => b.wrongNums.length - a.wrongNums.length)
      .slice(0, 4)

    // Gợi ý lộ trình học tập cá nhân hóa trên HANGO
    const scoreRatio = submitted.maxScore > 0 ? submitted.score / submitted.maxScore : 0
    const isTopik1 = exam.level === 'TOPIK I'
    const listenPct = sectionTotals.listening.total > 0 ? Math.round((sectionTotals.listening.correct / sectionTotals.listening.total) * 100) : 100
    const readPct = sectionTotals.reading.total > 0 ? Math.round((sectionTotals.reading.correct / sectionTotals.reading.total) * 100) : 100

    let roadmapStage = ''
    let roadmapReason = ''
    if (insufficientData) {
      roadmapStage = 'Chưa đủ dữ liệu để đánh giá & xếp chặng'
      roadmapReason = isTopik1
        ? `Bạn mới hoàn thành ${totalAnswered}/${exam.questions.length} câu (${completionPct}% — bỏ trống ${totalUnanswered} câu). Hãy làm đầy đủ bài thi (tối thiểu 30% số câu) để HANGO đánh giá chính xác trình độ của bạn.`
        : `Bạn mới hoàn thành ${totalAnswered}/${exam.questions.length} câu (${completionPct}% — bỏ trống ${totalUnanswered} câu). Hãy làm lại đầy đủ đề này để đánh giá chính xác, hoặc làm thử đề TOPIK I nếu đề TOPIK II đang quá sức.`
    } else if (isTopik1) {
      if (scoreRatio < 0.4) {
        roadmapStage = 'Chặng 2: Sơ cấp 1 (1급) & Ôn lại Chặng 1 (Hangeul)'
        roadmapReason = 'Điểm hiện tại dưới ngưỡng Cấp 1 (80/200). Bạn nên củng cố lại từ vựng nền tảng, ngữ pháp sơ cấp (-아/어서, tiểu từ 에/에서) và luyện nghe hội thoại ngắn.'
      } else if (scoreRatio < 0.7) {
        roadmapStage = 'Chặng 3: Sơ cấp 2 (2급 - TOPIK I)'
        roadmapReason = 'Bạn đã đạt nền tảng Cấp 1! Hãy học tiếp Chặng 3 (Sơ cấp 2) để mở rộng vốn từ 1.500+ từ, kính ngữ và đạt mục tiêu Cấp 2 (≥ 140/200 điểm).'
      } else {
        roadmapStage = 'Chặng 4: Trung cấp 1 (3급 - Khởi động TOPIK II)'
        roadmapReason = 'Xuất sắc! Bạn đã đủ năng lực vượt qua TOPIK I Cấp 2. Bước tiếp theo là chinh phục Chặng 4 (Trung cấp 1) với từ vựng Hán-Hàn và đọc hiểu đoạn văn dài.'
      }
    } else {
      if (scoreRatio < 0.2) {
        roadmapStage = 'Chặng 2–3: Củng cố nền tảng Sơ cấp 1–2 (TOPIK I)'
        roadmapReason = 'Điểm hiện tại dưới 60/300 cho thấy đề TOPIK II đang quá sức. Bạn nên củng cố lại từ vựng & ngữ pháp nền tảng ở Chặng 2–3 và thử sức với đề TOPIK I trước.'
      } else if (scoreRatio < 0.4) {
        roadmapStage = 'Chặng 3–4: Củng cố Sơ cấp 2 & Trung cấp 1 (3급)'
        roadmapReason = 'Hãy ôn lại ngữ pháp trung cấp và từ vựng Hán-Hàn ở Chặng 3–4 để vượt ngưỡng TOPIK 3 (≥ 120/300 điểm) trước khi giải đề TOPIK II chuyên sâu.'
      } else if (scoreRatio < 0.65) {
        roadmapStage = 'Chặng 5: Trung cấp 2 (4급 - Luyện câu 51–53)'
        roadmapReason = 'Bạn đã có nền tảng TOPIK 3. Tập trung vào đọc hiểu tin tức, ngữ pháp văn viết và phân tích biểu đồ câu 53 ở Chặng 5.'
      } else {
        roadmapStage = 'Chặng 6–7: Cao cấp 1 & 2 (5급–6급 · Nghị luận câu 54)'
        roadmapReason = 'Kết quả rất ấn tượng! Hãy tiếp tục Chặng 6–7 để rèn từ vựng học thuật, thành ngữ Hán-Hàn và viết luận 600–700 chữ.'
      }
    }

    const focusTips: string[] = []
    if (insufficientData) {
      focusTips.push(`Bạn còn bỏ trống ${totalUnanswered}/${exam.questions.length} câu — hãy bấm "Làm lại đề này" và cố gắng chọn đáp án cho tất cả các câu để hệ thống phân tích đúng điểm mạnh/yếu.`)
      if (!isTopik1) {
        focusTips.push('Nếu cảm thấy đề TOPIK II còn nhiều từ vựng mới, bạn nên thử sức với 1 đề TOPIK I trước để xác định chính xác chặng bắt đầu.')
      }
      if (wrongQuestions.length > 0) {
        focusTips.push(`Trong ${totalAnswered} câu bạn đã chọn, có ${wrongQuestions.length} câu trả lời sai — xem chi tiết ở phần đối chiếu đáp án bên dưới.`)
      }
    } else {
      if (sectionTotals.listening.total > 0 && listenPct < 70) {
        focusTips.push(`Ưu tiên luyện nghe hằng ngày (Nghe hiểu hiện đạt ${listenPct}%): nghe lại kịch bản từng câu và dùng chế độ "Nghe & Chọn" trong Lộ trình.`)
      }
      if (sectionTotals.reading.total > 0 && readPct < 70) {
        focusTips.push(`Tăng cường đọc hiểu & từ vựng (Đọc hiểu hiện đạt ${readPct}%): ôn Flashcard SRS mỗi ngày 15–20 phút để tăng tốc độ đọc.`)
      }
      if (weaknesses.length > 0) {
        focusTips.push(`Nhóm câu cần khắc phục trước: ${weaknesses.slice(0, 3).map((w) => w.tag).join(', ')}.`)
      }
      if (focusTips.length === 0) {
        focusTips.push('Phong độ các kỹ năng đều rất đồng đều! Bạn có thể chuyển sang chặng tiếp theo hoặc thử sức với đề thi cấp cao hơn.')
      }
    }

    return (
      <div className="min-h-screen w-full px-3 py-6 text-slate-900 md:px-8">
        <main className="mx-auto flex w-full max-w-5xl flex-col gap-6">
          <div
            role="status"
            className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 text-center shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-8"
          >
            <img
              src={
                correctPct >= 70
                  ? '/images/mascot/hango-cheer.png'
                  : correctPct >= 45
                    ? '/images/mascot/hango-cool.png'
                    : '/images/mascot/hango-fighting.png'
              }
              alt="Linh vật HANGO"
              className="mx-auto h-28 w-auto object-contain drop-shadow-sm"
            />
            <h2 className="mt-3 text-2xl font-black text-slate-900">
              {submitted.autoSubmitted ? 'Hết giờ – Đã tự động nộp bài' : 'Đã nộp bài thành công'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{exam.title}</p>

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                <dt className="text-xs font-semibold text-slate-500">Điểm đạt được</dt>
                <dd className="mt-1 text-xl font-black text-[#2563EB]">
                  {submitted.score}/{submitted.maxScore}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                <dt className="text-xs font-semibold text-slate-500">Số câu đúng</dt>
                <dd className="mt-1 text-xl font-black text-emerald-700">
                  {submitted.correctCount}/{submitted.totalQuestions}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                <dt className="text-xs font-semibold text-slate-500">Xếp loại</dt>
                <dd className="mt-1 text-base font-black text-amber-900">
                  {submitted.levelAchieved}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3">
                <dt className="text-xs font-semibold text-slate-500">Thời gian làm</dt>
                <dd className="mt-1 text-xl font-black text-slate-900">
                  {formatTime(submitted.durationSeconds)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  submittedRef.current = false
                  setSubmitted(null)
                  setStarted(false)
                  setHasSaved(false)
                  setSelectedExam(null)
                }}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-6 text-xs font-bold text-white shadow-sm hover:bg-blue-600"
              >
                <ArrowLeft className="size-4" />
                <span>{isAdmin ? 'Về trang Quản lý đề thi' : 'Chọn đề thi khác'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  submittedRef.current = false
                  setSubmitted(null)
                  setStarted(false)
                  setHasSaved(false)
                }}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-800 bg-white px-6 text-xs font-bold text-slate-900 hover:bg-slate-50"
              >
                <RotateCcw className="size-4" />
                <span>Làm lại đề này</span>
              </button>
            </div>
          </div>

          {/* Phân tích Điểm mạnh, Điểm yếu & Gợi ý Lộ trình học */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
              <h3 className="text-base font-black text-slate-900">
                📊 Phân tích Điểm mạnh & Điểm yếu
              </h3>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {sectionTotals.listening.total > 0 && (
                  <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-bold text-blue-900">
                    🎧 Nghe hiểu: {sectionTotals.listening.correct}/{sectionTotals.listening.total} ({listenPct}%)
                  </span>
                )}
                {sectionTotals.reading.total > 0 && (
                  <span className="rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 font-bold text-violet-900">
                    📖 Đọc hiểu: {sectionTotals.reading.correct}/{sectionTotals.reading.total} ({readPct}%)
                  </span>
                )}
                {sectionTotals.writing.total > 0 && (
                  <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-bold text-amber-900">
                    ✏️ Viết: {sectionTotals.writing.correct}/{sectionTotals.writing.total}
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-3 text-xs">
                {insufficientData && (
                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-amber-950">
                    <p className="font-extrabold">
                      ℹ️ Chưa đủ dữ liệu đánh giá toàn diện ({totalAnswered}/{exam.questions.length} câu đã làm · bỏ trống {totalUnanswered} câu)
                    </p>
                    <p className="mt-1 leading-relaxed text-amber-900">
                      Hệ thống chỉ phân tích trên các nhóm câu bạn đã chọn đáp án và không gộp câu bỏ trống vào lỗi sai.
                    </p>
                  </div>
                )}

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                  <p className="font-extrabold text-emerald-900">✅ Điểm mạnh của bạn:</p>
                  {strengths.length > 0 ? (
                    <ul className="mt-1.5 space-y-1 text-emerald-900">
                      {strengths.map((s) => (
                        <li key={s.tag}>
                          • <b>{s.tag}</b>: đúng {s.correct}/{insufficientData ? s.answered : s.total} câu{' '}
                          ({insufficientData ? `${s.attemptedPercent}% câu đã làm` : `${s.percent}%`})
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-emerald-800">
                      {insufficientData
                        ? 'Bạn mới làm ít câu nên chưa đủ cơ sở xác định điểm mạnh.'
                        : 'Chưa có nhóm kỹ năng đạt ≥ 70%. Hãy luyện thêm các câu nền tảng bên dưới nhé!'}
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
                  <p className="font-extrabold text-amber-950">⚠️ Điểm yếu cần cải thiện:</p>
                  {weaknesses.length > 0 ? (
                    <ul className="mt-1.5 space-y-1 text-amber-950">
                      {weaknesses.map((w) => (
                        <li key={w.tag}>
                          • <b>{w.tag}</b>: đúng {w.correct}/{w.answered} câu đã làm
                          {w.unanswered > 0 ? ` (bỏ trống ${w.unanswered} câu)` : ` (${w.percent}%)`}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-amber-900">
                      {insufficientData
                        ? 'Chưa có đủ câu đã trả lời để kết luận điểm yếu.'
                        : 'Tuyệt vời! Tất cả các nhóm kỹ năng đều đạt từ 70% trở lên.'}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
              <div>
                <h3 className="text-base font-black text-slate-900">
                  🧭 Gợi ý Lộ trình học tiếp theo trên HANGO
                </h3>
                <div
                  className={cn(
                    'mt-3 rounded-xl border p-3.5',
                    insufficientData
                      ? 'border-amber-300 bg-amber-50'
                      : 'border-violet-300 bg-violet-50',
                  )}
                >
                  <p
                    className={cn(
                      'text-[11px] font-bold uppercase tracking-wider',
                      insufficientData ? 'text-amber-700' : 'text-violet-700',
                    )}
                  >
                    {insufficientData ? 'Cần hoàn thành thêm bài thi' : 'Chặng đề xuất dành cho bạn'}
                  </p>
                  <p className="mt-1 text-sm font-black text-slate-900">{roadmapStage}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{roadmapReason}</p>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  {focusTips.map((tip, idx) => (
                    <li key={idx}>• {tip}</li>
                  ))}
                </ul>

                {commonMistakes.length > 0 && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50/70 p-3 text-xs">
                    <p className="font-extrabold text-red-900">
                      ❌ Lỗi hay mắc phải & Kiến thức cần ôn tập lại:
                    </p>
                    <ul className="mt-1.5 space-y-1.5 text-red-950">
                      {commonMistakes.map((m) => (
                        <li key={m.tag}>
                          • <b>{m.tag}</b> (sai {m.wrongNums.length} câu: {m.wrongNums.slice(0, 5).map((n) => `Câu ${n}`).join(', ')}
                          {m.wrongNums.length > 5 ? '…' : ''}) — <span className="text-red-900/90">{m.sampleTip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {passedTopik1ToTopik2 ? (
                  <div className="mt-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 p-3.5 text-xs text-emerald-950">
                    <p className="font-black text-emerald-900">
                      🎉 Xuất sắc! Bạn đạt {correctPct}% (&gt; 70%) ở bài thi TOPIK I!
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Theo lộ trình đánh giá năng lực, bạn đủ điều kiện làm tiếp <b>1 đề thi thử ngẫu nhiên TOPIK II</b> để xác định điểm mạnh/yếu ở bậc Trung – Cao cấp và mở khóa đúng Chặng 4–7.
                    </p>
                  </div>
                ) : (
                  placementUnlocked && (
                    <div className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-950">
                      <p className="font-black text-emerald-900">
                        🔓 Đã mở khóa Lộ trình: {placementUnlocked.levelTitle} ({placementUnlocked.levelBadge})
                      </p>
                      <p className="mt-1">
                        Hệ thống đã tự động mở khóa đến Chặng {placementUnlocked.unlockedDisplayOrder} trong tài khoản của bạn dựa trên kết quả {correctPct}% này.
                      </p>
                    </div>
                  )
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {passedTopik1ToTopik2 ? (
                  <button
                    type="button"
                    onClick={() => pickRandomExamByLevel('TOPIK II', 'topik2')}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-900 bg-emerald-600 px-4 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
                  >
                    Làm tiếp Test TOPIK II (Ngẫu nhiên) →
                  </button>
                ) : null}
                <Link
                  href={
                    placementUnlocked
                      ? `/learning-path?unlockedLevel=${placementUnlocked.unlockedLevelId}`
                      : '/learning-path'
                  }
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-900 bg-[#7C3AED] px-4 text-xs font-bold text-white shadow-sm hover:bg-[#6D28D9]"
                >
                  {placementUnlocked ? `Vào học ${placementUnlocked.levelBadge} ngay →` : 'Đi tới Lộ trình học →'}
                </Link>
                <Link
                  href="/flashcard"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-800 bg-white px-4 text-xs font-bold text-slate-900 hover:bg-slate-50"
                >
                  Ôn Flashcard từ vựng
                </Link>
              </div>
            </div>
          </section>

          {/* Bảng xem lại đáp án & lời giải chi tiết */}
          <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-2">
              <Trophy className="size-5 text-[#2563EB]" />
              <h3 className="text-lg font-black text-slate-900">Chi tiết đáp án & Lời giải</h3>
            </div>
            <div className="mt-4 space-y-4">
              {exam.questions.map((q) => {
                const isWritingQ = q.section === 'writing'
                const userWriting = (writingAnswers[q.number] || '').trim()
                const userAns = answers[q.number]
                const rightIdx = typeof q.correctIndex === 'number' ? q.correctIndex : 0
                const isRight = isWritingQ ? userWriting.length >= 15 : userAns === rightIdx
                return (
                  <div
                    key={q.number}
                    className={cn(
                      'rounded-2xl border p-4',
                      isRight
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-red-300 bg-red-50/40',
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        Câu {q.number} (
                        {q.section === 'listening'
                          ? 'Phần Nghe'
                          : isWritingQ
                            ? 'Phần Viết'
                            : 'Phần Đọc'}
                        )
                      </span>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-xs font-bold',
                          isRight
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-red-100 text-red-900',
                        )}
                      >
                        {isWritingQ
                          ? isRight
                            ? '✓ Đã hoàn thành bài viết'
                            : 'Chưa nhập đủ bài viết'
                          : isRight
                            ? '✓ Chính xác'
                            : userAns === undefined
                              ? 'Chưa chọn'
                              : '✗ Chưa đúng'}
                      </span>
                    </div>
                    <p lang="ko" className="mt-2 text-sm font-bold text-slate-900">
                      {q.prompt}
                    </p>
                    {isWritingQ ? (
                      <div className="mt-2.5 rounded-xl border border-slate-300 bg-white p-3 text-xs">
                        <span className="font-bold text-slate-700">Bài viết của bạn:</span>
                        <p lang="ko" className="mt-1 whitespace-pre-wrap text-slate-900">
                          {userWriting || '(Chưa nhập bài)'}
                        </p>
                      </div>
                    ) : (
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const letter = 'ABCD'[idx]
                        const isCorrectOpt = idx === rightIdx
                        const isUserOpt = idx === userAns
                        return (
                          <div
                            key={idx}
                            className={cn(
                              'flex items-center gap-2 rounded-xl border px-3 py-2 text-xs',
                              isCorrectOpt
                                ? 'border-emerald-500 bg-emerald-100 font-bold text-emerald-950'
                                : isUserOpt
                                  ? 'border-red-400 bg-red-100 font-semibold text-red-950'
                                  : 'border-slate-200 bg-white text-slate-700',
                            )}
                          >
                            <span className="font-bold">{letter}.</span>
                            <span lang="ko" className="flex-1">
                              {opt}
                            </span>
                            {isCorrectOpt && (
                              <span className="text-[10px] font-extrabold text-emerald-800">
                                Đáp án đúng
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                    )}
                    {q.explanation && (
                      <p className="mt-2.5 rounded-lg bg-white/80 p-2.5 text-xs text-slate-700">
                        <strong>Lời giải:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        </main>
      </div>
    )
  }

  if (!exam || !question) return null

  /* ---------- Màn hình đang làm bài thi ---------- */
  const selected = answers[current]
  const isFlagged = flags.includes(current)
  const isListening = question.section === 'listening'

  const renderGrid = (qs: ExtendedTopikQuestion[]) => (
    <div className="grid grid-cols-5 gap-2">
      {qs.map(({ number: n }) => {
        const answered = answers[n] !== undefined || Boolean((writingAnswers[n] || '').trim())
        const flagged = flags.includes(n)
        const isCurrent = n === current
        return (
          <button
            key={n}
            type="button"
            onClick={() => setCurrent(n)}
            aria-label={`Câu ${n}${answered ? ', đã trả lời' : ''}${flagged ? ', đã đánh dấu' : ''}`}
            aria-current={isCurrent ? 'step' : undefined}
            className={cn(
              'relative flex aspect-square items-center justify-center rounded-lg border text-sm font-bold transition-colors',
              answered
                ? 'border-slate-900 bg-[#2563EB] text-white'
                : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100',
              isCurrent && 'ring-2 ring-[#2563EB] ring-offset-2',
            )}
          >
            {n}
            {flagged && (
              <Flag
                className="absolute -right-1 -top-1 size-3.5 fill-amber-400 text-amber-500"
                aria-hidden="true"
              />
            )}
          </button>
        )
      })}
    </div>
  )

  return (
    <div className="flex min-h-screen flex-col text-slate-900">
      <header className="sticky top-0 z-30 border-b-[1.5px] border-slate-800 bg-white/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setStarted(false)
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-800 hover:bg-slate-100"
            >
              <ArrowLeft className="size-4" />
              <span>Thoát phòng thi</span>
            </button>
            <h1 className="hidden truncate text-sm font-black text-slate-900 sm:block md:text-base">
              {exam.title}
            </h1>
          </div>
          <div
            role="timer"
            aria-label="Thời gian còn lại"
            className={cn(
              'flex items-center gap-2 rounded-xl px-4 py-1.5 font-mono text-2xl font-black tabular-nums md:text-3xl',
              urgent
                ? 'animate-pulse bg-red-100 text-red-700 ring-1 ring-red-500'
                : 'text-slate-900',
            )}
          >
            <Clock className="size-6 text-[#2563EB]" aria-hidden="true" />
            {formatTime(secondsLeft)}
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-600 sm:inline">
              Câu <span className="font-bold text-slate-900">{current}</span>/{total}
            </span>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              disabled={submitting}
              className="h-10 rounded-xl border border-slate-900 bg-red-600 px-4 text-sm font-bold text-white shadow-sm hover:bg-red-700 disabled:opacity-50"
            >
              Nộp bài
            </button>
          </div>
        </div>
        {urgent && (
          <div className="flex items-center justify-center gap-2 bg-red-100 py-1.5 text-xs font-bold text-red-800">
            <AlertTriangle className="size-3.5" /> Còn dưới 5 phút! Hệ thống sẽ tự nộp bài khi hết giờ.
          </div>
        )}
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        <aside
          aria-label="Danh sách câu hỏi"
          className="border-b-[1.5px] border-slate-800 bg-white p-5 md:w-[30%] md:border-b-0 md:border-r-[1.5px]"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-slate-600">Đã làm</span>
            <span className="font-black text-slate-900">
              {answeredCount}/{total}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full border border-slate-800 bg-slate-100">
            <div
              className="h-full bg-[#2563EB] transition-all"
              style={{ width: `${total ? (answeredCount / total) * 100 : 0}%` }}
            />
          </div>
          {listeningQs.length > 0 && (
            <>
              <h2 className="mb-3 mt-6 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                Phần Nghe ({listeningQs[0].number}–{listeningQs[listeningQs.length - 1].number})
              </h2>
              {renderGrid(listeningQs)}
            </>
          )}
          {writingQs.length > 0 && (
            <>
              <h2 className="mb-3 mt-6 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                Phần Viết ({writingQs[0].number}–{writingQs[writingQs.length - 1].number})
              </h2>
              {renderGrid(writingQs)}
            </>
          )}
          {readingQs.length > 0 && (
            <>
              <h2 className="mb-3 mt-6 text-xs font-extrabold uppercase tracking-wider text-violet-700">
                Phần Đọc ({readingQs[0].number}–{readingQs[readingQs.length - 1].number})
              </h2>
              {renderGrid(readingQs)}
            </>
          )}
          <ul className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
            <li className="flex items-center gap-2">
              <span className="size-3 rounded border border-slate-400 bg-white" /> Chưa làm
            </li>
            <li className="flex items-center gap-2">
              <span className="size-3 rounded bg-[#2563EB]" /> Đã làm
            </li>
            <li className="flex items-center gap-2">
              <Flag className="size-3 fill-amber-400 text-amber-500" /> Xem lại
            </li>
          </ul>
        </aside>

        <main className="flex-1 p-4 md:p-8">
          <article className="mx-auto max-w-3xl rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-[#2563EB] px-3 py-1 text-sm font-bold text-white">
                  Câu {current}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-600">
                  {isListening ? (
                    <>
                      <Headphones className="size-4 text-[#2563EB]" />
                      <span>Phần Nghe</span>
                    </>
                  ) : question.section === 'writing' ? (
                    <>
                      <Edit3 className="size-4 text-emerald-700" />
                      <span>Phần Viết</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="size-4 text-violet-700" />
                      <span>Phần Đọc</span>
                    </>
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleFlag}
                aria-pressed={isFlagged}
                className={cn(
                  'flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors',
                  isFlagged
                    ? 'border-amber-500 bg-[#FEF08A] text-amber-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                )}
              >
                <Flag className={cn('size-3.5', isFlagged && 'fill-amber-500')} />
                {isFlagged ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}
              </button>
            </div>

            {isListening && (
              <>
                <ListeningPlayer
                  question={question}
                  listenCount={listenCounts[current] ?? 0}
                  maxListenCount={exam.maxListenCount}
                  onListen={() =>
                    setListenCounts((c) => ({ ...c, [current]: (c[current] ?? 0) + 1 }))
                  }
                  disabled={submitting}
                />
                {exam.youtubeUrl && (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2 text-xs">
                    <span className="font-semibold text-rose-950">
                      🎬 Bạn cũng có thể mở file audio đề thi gốc trên YouTube:
                    </span>
                    <a
                      href={exam.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-rose-300 bg-white px-3 py-1 font-bold text-rose-700 hover:bg-rose-100"
                    >
                      Mở Audio YouTube ↗
                    </a>
                  </div>
                )}
              </>
            )}

            <div className="mt-6">
              <p lang="ko" className="text-lg font-bold leading-relaxed text-slate-900">
                {question.prompt}
              </p>
              {question.hint && <p className="mt-1.5 text-sm text-slate-600">{question.hint}</p>}
            </div>

            {question.passage && (
              <div
                lang="ko"
                className="mt-5 rounded-xl border border-slate-300 bg-slate-50 p-4 text-base leading-loose text-slate-900"
              >
                {question.passage}
              </div>
            )}

            {question.imageUrl && (
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-300 bg-white p-2 text-center">
                <img
                  src={question.imageUrl}
                  alt={`Hình minh họa câu ${question.number}`}
                  className="mx-auto max-h-96 w-auto rounded-lg object-contain"
                />
              </div>
            )}

            <fieldset className="mt-6">
              <legend className="sr-only">
                {question.section === 'writing' ? 'Nhập bài viết tiếng Hàn' : 'Chọn đáp án'}
              </legend>
              {question.section === 'writing' ? (
                <div className="rounded-2xl border-[1.5px] border-slate-800 bg-slate-50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`writing-q-${question.number}`}
                      className="text-xs font-extrabold text-slate-900"
                    >
                      ✏️ Nhập bài làm tiếng Hàn của bạn (Câu {question.number}):
                    </label>
                    <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-slate-800">
                      {(writingAnswers[current] || '').length} ký tự
                    </span>
                  </div>
                  <textarea
                    id={`writing-q-${question.number}`}
                    lang="ko"
                    rows={question.number === 54 ? 10 : question.number === 53 ? 7 : 4}
                    value={writingAnswers[current] || ''}
                    onChange={(e) =>
                      setWritingAnswers((w) => ({ ...w, [current]: e.target.value }))
                    }
                    placeholder={
                      question.number === 51 || question.number === 52
                        ? 'Ví dụ: ㉠ ... / ㉡ ... (Nhập câu tiếng Hàn hoàn chỉnh vào đây)'
                        : 'Nhập bài viết tiếng Hàn của bạn tại đây...'
                    }
                    className="mt-3 w-full rounded-xl border border-slate-800 bg-white p-3.5 text-sm leading-7 text-slate-900 outline-none focus:border-[#2563EB]"
                  />
                </div>
              ) : (
              <div className={cn(question.optionImages?.length ? 'grid gap-3 sm:grid-cols-2' : 'flex flex-col gap-3')}>
                {question.options.map((opt, i) => {
                  const letter = 'ABCD'[i]
                  const isSelected = selected === i
                  const optImg = question.optionImages?.[i]
                  return (
                    <label
                      key={letter}
                      className={cn(
                        'flex cursor-pointer items-center gap-4 rounded-xl border-[1.5px] p-4 transition-colors',
                        isSelected
                          ? 'border-slate-900 bg-[#2563EB] text-white shadow-sm'
                          : 'border-slate-300 bg-white text-slate-900 hover:border-[#2563EB]',
                      )}
                    >
                      <input
                        type="radio"
                        name={`q-${current}`}
                        className="sr-only"
                        checked={isSelected}
                        onChange={() => setAnswers((a) => ({ ...a, [current]: i }))}
                      />
                      <span
                        className={cn(
                          'flex size-9 shrink-0 items-center justify-center rounded-lg font-bold',
                          isSelected ? 'bg-white text-[#2563EB]' : 'bg-slate-100 text-slate-800',
                        )}
                      >
                        {letter}
                      </span>
                      <div className="flex flex-1 flex-col gap-2">
                        {optImg && (
                          <img
                            src={optImg}
                            alt={`Hình đáp án ${letter}`}
                            className="max-h-40 w-full rounded-lg border border-slate-200 bg-white object-contain"
                          />
                        )}
                        <span lang="ko" className="font-medium">
                          {opt}
                        </span>
                      </div>
                      {isSelected && <Check className="size-5 shrink-0" aria-hidden="true" />}
                    </label>
                  )
                })}
              </div>
              )}
            </fieldset>

            <div className="mt-8 flex justify-between">
              <button
                type="button"
                disabled={current === 1}
                onClick={() => setCurrent((c) => c - 1)}
                className="flex h-11 items-center gap-2 rounded-xl border border-slate-800 bg-white px-4 text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
                Câu trước
              </button>
              {current === total ? (
                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="flex h-11 items-center gap-2 rounded-xl border border-slate-900 bg-red-600 px-5 text-sm font-bold text-white shadow-sm hover:bg-red-700"
                >
                  Nộp bài
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCurrent((c) => c + 1)}
                  className="flex h-11 items-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-600"
                >
                  Câu tiếp
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        </main>
      </div>

      {/* Hộp xác nhận nộp bài */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-start justify-between">
              <h2 className="text-lg font-black text-slate-900">Xác nhận nộp bài?</h2>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label="Đóng"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Bạn đã làm <b className="text-slate-900">{answeredCount}/{total}</b> câu. Thời gian còn lại{' '}
              <b className="text-slate-900">{formatTime(secondsLeft)}</b>.
            </p>
            {unanswered.length > 0 && (
              <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm">
                <p className="font-bold text-amber-900">Còn {unanswered.length} câu chưa làm:</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {unanswered.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setCurrent(n)
                        setConfirmOpen(false)
                      }}
                      className="rounded-md border border-slate-300 bg-white px-2 py-0.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="h-11 flex-1 rounded-xl border border-slate-300 bg-white font-bold text-slate-800 hover:bg-slate-50"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={() => void doSubmit(false)}
                disabled={submitting}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-900 bg-red-600 font-bold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {submitting && <Loader2 className="size-4 animate-spin" />}
                Nộp bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
