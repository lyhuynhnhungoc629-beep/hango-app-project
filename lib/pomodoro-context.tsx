'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import type { PomodoroGamificationResult } from '@/lib/backend/pomodoro-gamification'

export const POMODORO_MODES = {
  focus: { label: 'Học (25p)', shortLabel: 'Tập trung', seconds: 25 * 60, minutes: 25, color: '#7c3aed' },
  shortBreak: { label: 'Nghỉ (5p)', shortLabel: 'Nghỉ ngắn', seconds: 5 * 60, minutes: 5, color: '#10b981' },
  longBreak: { label: 'Nghỉ dài (15p)', shortLabel: 'Nghỉ dài', seconds: 15 * 60, minutes: 15, color: '#2563eb' },
} as const

export type PomodoroModeKey = keyof typeof POMODORO_MODES
export type SoundId = 'rain' | 'cafe' | 'lofi'

export interface ActiveLessonFocus {
  lessonId: number
  lessonNumber?: number
  lessonTitle: string
  stageTitle?: string
  topicTitle?: string
  activityType?: string
  href: string
  goalId?: number
  estimatedMinutes?: number
}

export interface SoundState {
  id: SoundId
  label: string
  sublabel: string
  on: boolean
  volume: number
  primaryUrl?: string
  fallbackUrl?: string
}

const INITIAL_SOUNDS: SoundState[] = [
  {
    id: 'rain',
    label: 'Tiếng mưa rơi thật',
    sublabel: 'Bản thu âm tiếng mưa tự nhiên chất lượng cao',
    on: false,
    volume: 75,
    primaryUrl: 'https://cdn.jsdelivr.net/gh/karthiknvd/noctune@main/sounds/rain.mp3',
  },
  {
    id: 'cafe',
    label: 'Góc quán cà phê sách',
    sublabel: 'Không gian tĩnh lặng, cách âm êm đềm',
    on: false,
    volume: 35,
  },
  {
    id: 'lofi',
    label: 'Lofi Chill Piano',
    sublabel: 'Hợp âm Rhodes ấm áp, thư giãn tinh thần',
    on: false,
    volume: 70,
  },
]

export interface PomodoroCompletionAlert {
  finishedMode: PomodoroModeKey
  nextMode: PomodoroModeKey
  completedCount: number
  lessonTitle?: string | null
  lessonHref?: string | null
  timestamp: number
}

interface PomodoroContextValue {
  mode: PomodoroModeKey
  left: number
  sessionDuration: number
  running: boolean
  completed: number
  minutesToday: number
  lastReward: PomodoroGamificationResult | null
  completionAlert: PomodoroCompletionAlert | null
  sessionHistory: PomodoroGamificationResult[]
  saving: boolean
  activeLessonFocus: ActiveLessonFocus | null
  sounds: SoundState[]
  activeSoundCount: number
  switchMode: (newMode: PomodoroModeKey) => void
  toggleRunning: () => void
  setRunning: (val: boolean) => void
  resetTimer: () => void
  startDemoSession: () => void
  startFocusForLesson: (focus: ActiveLessonFocus) => void
  setActiveLessonFocus: (focus: ActiveLessonFocus | null) => void
  completeActiveGoal: () => void
  dismissReward: () => void
  dismissCompletionAlert: () => void
  startNextModeFromAlert: (targetMode?: PomodoroModeKey) => void
  toggleSound: (id: SoundId) => void
  setSoundVolume: (id: SoundId, volume: number) => void
  muteAllSounds: () => void
}

const PomodoroContext = createContext<PomodoroContextValue | null>(null)

function getTodayKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function PomodoroProvider({ children }: { children: React.ReactNode }) {
  const { user, profile, token, updateGamification, refreshProfile } = useAuth()

  const [mode, setMode] = useState<PomodoroModeKey>('focus')
  const [left, setLeft] = useState<number>(POMODORO_MODES.focus.seconds)
  const [sessionDuration, setSessionDuration] = useState<number>(POMODORO_MODES.focus.seconds)
  const [running, setRunning] = useState(false)
  const [completed, setCompleted] = useState(0)
  const [minutesToday, setMinutesToday] = useState(0)
  const [lastStudyDate, setLastStudyDate] = useState<string | null>(null)
  const [lastReward, setLastReward] = useState<PomodoroGamificationResult | null>(null)
  const [completionAlert, setCompletionAlert] = useState<PomodoroCompletionAlert | null>(null)
  const [sessionHistory, setSessionHistory] = useState<PomodoroGamificationResult[]>([])
  const [saving, setSaving] = useState(false)
  const [activeLessonFocus, setActiveLessonFocusState] = useState<ActiveLessonFocus | null>(null)
  const [sounds, setSounds] = useState<SoundState[]>(INITIAL_SOUNDS)

  const audioElementsRef = useRef<{ [key: string]: HTMLAudioElement }>({})
  const audioCtxRef = useRef<AudioContext | null>(null)
  const webAudioNodesRef = useRef<{
    [key: string]: {
      masterGain: GainNode
      cleanups: (() => void)[]
    }
  }>({})
  const completingRef = useRef(false)
  const endTimeRef = useRef<number | null>(null)
  const pendingStartSecondsRef = useRef<number | null>(null)
  const originalTitleRef = useRef<string | null>(null)
  const [timerRunKey, setTimerRunKey] = useState(0)

  const activeUid = profile?.uid || user?.uid || 'guest'
  const currentXp = profile?.xp ?? 0
  const currentStreak = profile?.streak ?? 0

  // Khôi phục dữ liệu hôm nay từ localStorage (tách riêng theo uid để tránh trộn giữa các tài khoản)
  useEffect(() => {
    try {
      const today = getTodayKey()
      const dayKey = `hango_pomodoro_day_${activeUid}`
      const compKey = `hango_pomodoro_completed_today_${activeUid}`
      const minKey = `hango_pomodoro_minutes_today_${activeUid}`
      const sessKey = `hango_pomodoro_sessions_${activeUid}`
      const dateKey = `hango_last_study_date_${activeUid}`
      const focusKey = `hango_pomodoro_active_lesson_${activeUid}`

      const savedDay = localStorage.getItem(dayKey)
      if (savedDay === today) {
        const savedCompleted = Number(localStorage.getItem(compKey) || '0')
        const savedMinutes = Number(localStorage.getItem(minKey) || '0')
        setCompleted(Number.isFinite(savedCompleted) ? savedCompleted : 0)
        setMinutesToday(Number.isFinite(savedMinutes) ? savedMinutes : 0)
      } else {
        setCompleted(0)
        setMinutesToday(0)
        localStorage.setItem(dayKey, today)
        localStorage.setItem(compKey, '0')
        localStorage.setItem(minKey, '0')
      }

      const savedHistory = localStorage.getItem(sessKey)
      setSessionHistory(savedHistory ? JSON.parse(savedHistory) : [])
      const savedDate = localStorage.getItem(dateKey)
      setLastStudyDate(savedDate || null)
      const savedFocus = localStorage.getItem(focusKey)
      setActiveLessonFocusState(savedFocus ? JSON.parse(savedFocus) : null)

      // Khôi phục đồng hồ Pomodoro nếu đang chạy hoặc tạm dừng trước khi bấm F5
      const timerKey = `hango_pomodoro_timer_${activeUid}`
      const savedTimerRaw = localStorage.getItem(timerKey)
      if (savedTimerRaw) {
        const parsed = JSON.parse(savedTimerRaw) as {
          mode?: PomodoroModeKey
          running?: boolean
          endTime?: number | null
          pausedLeft?: number
          sessionDuration?: number
        }
        const restoredMode: PomodoroModeKey =
          parsed.mode && parsed.mode in POMODORO_MODES ? parsed.mode : 'focus'
        const restoredDuration =
          typeof parsed.sessionDuration === 'number' && parsed.sessionDuration > 0
            ? parsed.sessionDuration
            : POMODORO_MODES[restoredMode].seconds
        if (parsed.running && parsed.endTime && parsed.endTime > Date.now()) {
          const remaining = Math.max(1, Math.ceil((parsed.endTime - Date.now()) / 1000))
          setMode(restoredMode)
          setSessionDuration(restoredDuration)
          setLeft(remaining)
          setRunning(true)
          setTimerRunKey((k) => k + 1)
        } else if (
          !parsed.running &&
          typeof parsed.pausedLeft === 'number' &&
          parsed.pausedLeft > 0 &&
          parsed.pausedLeft <= restoredDuration
        ) {
          setMode(restoredMode)
          setSessionDuration(restoredDuration)
          setLeft(parsed.pausedLeft)
          setRunning(false)
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [activeUid])

  const setActiveLessonFocus = useCallback(
    (focus: ActiveLessonFocus | null) => {
      setActiveLessonFocusState(focus)
      try {
        const focusKey = `hango_pomodoro_active_lesson_${activeUid}`
        if (focus) {
          localStorage.setItem(focusKey, JSON.stringify(focus))
        } else {
          localStorage.removeItem(focusKey)
        }
      } catch {
        // ignore
      }
    },
    [activeUid],
  )

  const playCompletionChime = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      const ctx = new AudioCtx()

      const playNote = (freq: number, startTime: number, duration: number) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, startTime)
        gain.gain.setValueAtTime(0, startTime)
        gain.gain.linearRampToValueAtTime(0.3, startTime + 0.05)
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration)
        osc.connect(gain).connect(ctx.destination)
        osc.start(startTime)
        osc.stop(startTime + duration)
      }

      playNote(587.33, ctx.currentTime, 0.4)
      playNote(880, ctx.currentTime + 0.25, 0.8)
    } catch {
      // ignore audio error
    }
  }, [])

  const finishPomodoroSession = useCallback(
    async (durationMinutes = 25) => {
      setSaving(true)
      const nextCompleted = completed + 1
      const nextMinutes = minutesToday + durationMinutes
      setCompleted(nextCompleted)
      setMinutesToday(nextMinutes)

      try {
        localStorage.setItem(`hango_pomodoro_day_${activeUid}`, getTodayKey())
        localStorage.setItem(`hango_pomodoro_completed_today_${activeUid}`, String(nextCompleted))
        localStorage.setItem(`hango_pomodoro_minutes_today_${activeUid}`, String(nextMinutes))
      } catch {
        // ignore
      }

      try {
        const taskTitle = activeLessonFocus
          ? `Pomodoro #${nextCompleted}: ${activeLessonFocus.lessonTitle}`
          : `Phiên tập trung Pomodoro #${nextCompleted}`

        const res = await fetch('/api/study-room/pomodoro', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            uid: profile?.uid || user?.uid || null,
            durationMinutes,
            completedSessionsToday: nextCompleted,
            currentXp,
            currentStreak,
            lastStudyDate,
            taskTitle,
          }),
        })
        const json = await res.json()
        if (json.success && json.data) {
          const reward: PomodoroGamificationResult = json.data
          setLastReward(reward)
          if (!json.previewOnly) {
            setLastStudyDate(reward.NgayHoc)
            updateGamification({
              xp: reward.TongXP,
              level: reward.CapDo,
              streak: reward.ChuoiStreak,
            })
            void refreshProfile()
          }

          const updatedList = [reward, ...sessionHistory].slice(0, 5)
          setSessionHistory(updatedList)
          try {
            localStorage.setItem(`hango_pomodoro_sessions_${activeUid}`, JSON.stringify(updatedList))
            localStorage.setItem(`hango_last_study_date_${activeUid}`, reward.NgayHoc)
          } catch {
            // ignore
          }
        }
      } catch {
        // ignore network error
      } finally {
        setSaving(false)
      }
    },
    [
      activeLessonFocus,
      completed,
      currentStreak,
      currentXp,
      lastStudyDate,
      minutesToday,
      playCompletionChime,
      profile?.uid,
      refreshProfile,
      sessionHistory,
      token,
      updateGamification,
      user?.uid,
    ],
  )

  // Đếm ngược chính xác theo đồng hồ hệ thống & lưu mốc endTime để F5 không mất phiên đang chạy
  useEffect(() => {
    const timerKey = `hango_pomodoro_timer_${activeUid}`
    if (!running) {
      endTimeRef.current = null
      try {
        localStorage.setItem(
          timerKey,
          JSON.stringify({ mode, running: false, endTime: null, pausedLeft: left, sessionDuration }),
        )
      } catch {
        // ignore
      }
      return
    }
    const startSecs = pendingStartSecondsRef.current ?? left
    pendingStartSecondsRef.current = null
    const targetEnd = Date.now() + startSecs * 1000
    endTimeRef.current = targetEnd
    try {
      localStorage.setItem(
        timerKey,
        JSON.stringify({ mode, running: true, endTime: targetEnd, pausedLeft: startSecs, sessionDuration }),
      )
    } catch {
      // ignore
    }
    const id = window.setInterval(() => {
      if (!endTimeRef.current) return
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000))
      setLeft(remaining)
    }, 500)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode, timerRunKey, activeUid])

  // Cập nhật tiêu đề tab trình duyệt khi Pomodoro đang chạy
  useEffect(() => {
    if (typeof document === 'undefined') return
    if (running) {
      if (originalTitleRef.current === null) {
        originalTitleRef.current = document.title
      }
      const mm = String(Math.floor(left / 60)).padStart(2, '0')
      const ss = String(left % 60).padStart(2, '0')
      const prefix = mode === 'focus' ? '⏱' : '☕'
      document.title = `${prefix} ${mm}:${ss} · HANGO`
    } else if (originalTitleRef.current !== null) {
      document.title = originalTitleRef.current
      originalTitleRef.current = null
    }
  }, [running, left, mode])

  useEffect(() => {
    if (left !== 0) {
      completingRef.current = false
      return
    }
    if (completingRef.current) return
    completingRef.current = true

    setRunning(false)
    endTimeRef.current = null
    playCompletionChime()

    if (mode === 'focus') {
      const nextCompleted = completed + 1
      const nextMode: PomodoroModeKey = nextCompleted % 4 === 0 ? 'longBreak' : 'shortBreak'
      void finishPomodoroSession(POMODORO_MODES.focus.minutes)

      setCompletionAlert({
        finishedMode: 'focus',
        nextMode,
        completedCount: nextCompleted,
        lessonTitle: activeLessonFocus?.lessonTitle || null,
        lessonHref: activeLessonFocus?.href || null,
        timestamp: Date.now(),
      })

      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('🎉 Hết giờ tập trung Pomodoro!', {
            body: activeLessonFocus?.lessonTitle
              ? `Bạn vừa hoàn thành phiên #${nextCompleted} (${activeLessonFocus.lessonTitle}). Đến giờ nghỉ ngơi rồi!`
              : `Bạn vừa hoàn thành phiên Pomodoro #${nextCompleted} (+100 XP). Đến giờ nghỉ ngơi rồi!`,
          })
        } catch {
          // ignore notification error
        }
      }

      setMode(nextMode)
      setSessionDuration(POMODORO_MODES[nextMode].seconds)
      setLeft(POMODORO_MODES[nextMode].seconds)
    } else {
      setCompletionAlert({
        finishedMode: mode,
        nextMode: 'focus',
        completedCount: completed,
        lessonTitle: activeLessonFocus?.lessonTitle || null,
        lessonHref: activeLessonFocus?.href || null,
        timestamp: Date.now(),
      })

      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('⏰ Hết giờ nghỉ ngơi rồi!', {
            body: activeLessonFocus?.lessonTitle
              ? `Sẵn sàng quay lại học "${activeLessonFocus.lessonTitle}" chưa nào?`
              : 'Sẵn sàng bắt đầu phiên tập trung 25 phút tiếp theo trên HANGO!',
          })
        } catch {
          // ignore
        }
      }

      setMode('focus')
      setSessionDuration(POMODORO_MODES.focus.seconds)
      setLeft(POMODORO_MODES.focus.seconds)
    }
  }, [left, mode, completed, activeLessonFocus, finishPomodoroSession, playCompletionChime])

  const requestNotificationPermission = useCallback(() => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {})
    }
  }, [])

  // Tự động ghim mục tiêu chưa hoàn thành đầu tiên trong "Mục tiêu hôm nay" nếu người dùng chưa ghim mục tiêu nào
  const autoPinFirstPendingGoal = useCallback(() => {
    if (activeLessonFocus) return
    try {
      const raw = localStorage.getItem(`hango_study_goals_v2_${activeUid}`)
      if (!raw) return
      const list = JSON.parse(raw) as Array<{
        id: number
        text: string
        done: boolean
        href?: string
        lessonId?: number
        activityType?: string
        estimatedMinutes?: number
      }>
      if (!Array.isArray(list)) return
      const firstPending = list.find((g) => !g.done)
      if (firstPending) {
        setActiveLessonFocus({
          lessonId: firstPending.lessonId || 0,
          lessonTitle: firstPending.text,
          activityType: firstPending.activityType,
          href: firstPending.href || '/study-room',
          goalId: firstPending.id,
          estimatedMinutes: firstPending.estimatedMinutes,
        })
      }
    } catch {
      // ignore
    }
  }, [activeLessonFocus, activeUid, setActiveLessonFocus])

  const switchMode = useCallback((newMode: PomodoroModeKey) => {
    setRunning(false)
    setMode(newMode)
    setSessionDuration(POMODORO_MODES[newMode].seconds)
    setLeft(POMODORO_MODES[newMode].seconds)
  }, [])

  const toggleRunning = useCallback(() => {
    setRunning((r) => {
      if (!r) {
        requestNotificationPermission()
        autoPinFirstPendingGoal()
      }
      return !r
    })
  }, [autoPinFirstPendingGoal, requestNotificationPermission])

  const resetTimer = useCallback(() => {
    setRunning(false)
    setSessionDuration(POMODORO_MODES[mode].seconds)
    setLeft(POMODORO_MODES[mode].seconds)
  }, [mode])

  // Chế độ Demo nhanh 10 giây (phục vụ trình diễn vòng đời hết giờ -> popup + cộng XP khi bảo vệ đồ án)
  const startDemoSession = useCallback(() => {
    requestNotificationPermission()
    autoPinFirstPendingGoal()
    completingRef.current = false
    pendingStartSecondsRef.current = 10
    setCompletionAlert(null)
    setMode('focus')
    setSessionDuration(10)
    setLeft(10)
    setTimerRunKey((k) => k + 1)
    setRunning(true)
  }, [autoPinFirstPendingGoal, requestNotificationPermission])

  const startFocusForLesson = useCallback(
    (focus: ActiveLessonFocus) => {
      requestNotificationPermission()
      setCompletionAlert(null)
      setActiveLessonFocus(focus)
      if (mode !== 'focus') {
        setMode('focus')
        setSessionDuration(POMODORO_MODES.focus.seconds)
        setLeft(POMODORO_MODES.focus.seconds)
        setTimerRunKey((k) => k + 1)
      } else if (left === 0) {
        setSessionDuration(POMODORO_MODES.focus.seconds)
        setLeft(POMODORO_MODES.focus.seconds)
        setTimerRunKey((k) => k + 1)
      }
      setRunning(true)
    },
    [left, mode, requestNotificationPermission, setActiveLessonFocus],
  )

  const dismissReward = useCallback(() => setLastReward(null), [])
  const dismissCompletionAlert = useCallback(() => setCompletionAlert(null), [])

  // Đánh dấu hoàn thành mục tiêu đang ghim giữa chừng (không ngắt đồng hồ) và tự chuyển sang mục tiêu tiếp theo nếu có
  const completeActiveGoal = useCallback(() => {
    const current = activeLessonFocus
    if (!current) return
    try {
      const goalsKey = `hango_study_goals_v2_${activeUid}`
      const raw = localStorage.getItem(goalsKey)
      if (raw) {
        const list = JSON.parse(raw) as Array<{
          id: number
          text: string
          done: boolean
          href?: string
          lessonId?: number
          lessonTitle?: string
          activityType?: string
          estimatedMinutes?: number
        }>
        if (Array.isArray(list)) {
          const updated = list.map((g) => {
            const matchById = current.goalId !== undefined && g.id === current.goalId
            const matchByText =
              current.goalId === undefined &&
              (g.text === current.lessonTitle ||
                (current.lessonId > 0 && g.lessonId === current.lessonId && g.activityType === current.activityType))
            return matchById || matchByText ? { ...g, done: true } : g
          })
          localStorage.setItem(goalsKey, JSON.stringify(updated))
          window.dispatchEvent(new CustomEvent('hango:goals-updated', { detail: updated }))

          const nextPending = updated.find((g) => !g.done)
          if (nextPending) {
            setActiveLessonFocus({
              lessonId: nextPending.lessonId || 0,
              lessonTitle: nextPending.text,
              activityType: nextPending.activityType,
              href: nextPending.href || '/study-room',
              goalId: nextPending.id,
              estimatedMinutes: nextPending.estimatedMinutes,
            })
            return
          }
        }
      }
    } catch {
      // ignore storage errors
    }
    setActiveLessonFocus(null)
  }, [activeLessonFocus, activeUid, setActiveLessonFocus])
  const startNextModeFromAlert = useCallback(
    (targetMode?: PomodoroModeKey) => {
      const next = targetMode || completionAlert?.nextMode || 'focus'
      setCompletionAlert(null)
      setMode(next)
      setSessionDuration(POMODORO_MODES[next].seconds)
      setLeft(POMODORO_MODES[next].seconds)
      setTimerRunKey((k) => k + 1)
      requestNotificationPermission()
      setRunning(true)
    },
    [completionAlert?.nextMode, requestNotificationPermission],
  )

  // --- Ambient Sound Engine (Global, persists across routes!) ---
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      audioCtxRef.current = new AudioCtx()
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }
    return audioCtxRef.current
  }, [])

  const createRainFallback = (ctx: AudioContext, masterGain: GainNode) => {
    const cleanups: (() => void)[] = []
    const bufferSize = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const output = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.08
    }
    const bg = ctx.createBufferSource()
    bg.buffer = buffer
    bg.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(550, ctx.currentTime)

    bg.connect(filter)
    filter.connect(masterGain)
    bg.start()

    cleanups.push(() => {
      try {
        bg.stop()
        bg.disconnect()
        filter.disconnect()
      } catch {}
    })
    return cleanups
  }

  const createCafeSound = (ctx: AudioContext, masterGain: GainNode) => {
    const cleanups: (() => void)[] = []
    const bufferSize = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const output = buffer.getChannelData(0)
    let lastOut = 0.0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      output[i] = (lastOut + 0.02 * white) / 1.02
      lastOut = output[i]
      output[i] *= 0.45
    }
    const brownSource = ctx.createBufferSource()
    brownSource.buffer = buffer
    brownSource.loop = true

    const lowpass = ctx.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.setValueAtTime(130, ctx.currentTime)

    brownSource.connect(lowpass)
    lowpass.connect(masterGain)
    brownSource.start()

    cleanups.push(() => {
      try {
        brownSource.stop()
        brownSource.disconnect()
        lowpass.disconnect()
      } catch {}
    })

    const cupInterval = window.setInterval(() => {
      if (ctx.state === 'closed' || Math.random() > 0.3) return
      try {
        const chime = ctx.createOscillator()
        const chimeGain = ctx.createGain()
        chime.type = 'sine'
        chime.frequency.setValueAtTime(1500 + Math.random() * 400, ctx.currentTime)
        chimeGain.gain.setValueAtTime(0.002, ctx.currentTime)
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15)
        chime.connect(chimeGain)
        chimeGain.connect(masterGain)
        chime.start()
        chime.stop(ctx.currentTime + 0.15)
      } catch {}
    }, 3200)

    cleanups.push(() => clearInterval(cupInterval))
    return cleanups
  }

  const createLofiSound = (ctx: AudioContext, masterGain: GainNode) => {
    const cleanups: (() => void)[] = []
    const chords = [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 261.63],
      [130.81, 164.81, 196.0, 246.94],
    ]
    let chordIdx = 0

    const playNextChord = () => {
      if (ctx.state === 'closed') return
      try {
        const currentChord = chords[chordIdx]
        chordIdx = (chordIdx + 1) % chords.length

        currentChord.forEach((freq, i) => {
          const osc = ctx.createOscillator()
          const noteGain = ctx.createGain()
          const filter = ctx.createBiquadFilter()
          osc.type = i === 0 ? 'sine' : 'triangle'
          osc.frequency.setValueAtTime(freq, ctx.currentTime)
          filter.type = 'lowpass'
          filter.frequency.setValueAtTime(950, ctx.currentTime)

          const noteTime = ctx.currentTime + i * 0.07
          noteGain.gain.setValueAtTime(0.0001, noteTime)
          noteGain.gain.linearRampToValueAtTime(0.09, noteTime + 0.25)
          noteGain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 3.9)

          osc.connect(filter)
          filter.connect(noteGain)
          noteGain.connect(masterGain)

          osc.start(noteTime)
          osc.stop(noteTime + 4.0)
        })
      } catch {}
    }

    playNextChord()
    const lofiInterval = window.setInterval(playNextChord, 4000)
    cleanups.push(() => clearInterval(lofiInterval))
    return cleanups
  }

  const stopSoundEngine = useCallback((id: SoundId) => {
    if (id === 'rain') {
      const audio = audioElementsRef.current['rain']
      if (audio) {
        try {
          audio.pause()
          audio.currentTime = 0
        } catch {}
      }
    }
    if (webAudioNodesRef.current[id]) {
      try {
        webAudioNodesRef.current[id].cleanups.forEach((c) => c())
        webAudioNodesRef.current[id].masterGain.disconnect()
      } catch {}
      delete webAudioNodesRef.current[id]
    }
  }, [])

  const toggleSound = useCallback(
    (id: SoundId) => {
      setSounds((prev) => {
        const target = prev.find((s) => s.id === id)
        if (!target) return prev
        const nextOn = !target.on

        if (id === 'rain') {
          if (nextOn) {
            const startWebAudioRain = () => {
              if (webAudioNodesRef.current['rain']) return
              const ctx = getAudioContext()
              const masterGain = ctx.createGain()
              masterGain.gain.setValueAtTime(target.volume / 100, ctx.currentTime)
              masterGain.connect(ctx.destination)
              const cleanups = createRainFallback(ctx, masterGain)
              webAudioNodesRef.current['rain'] = { masterGain, cleanups }
            }

            if (target.primaryUrl) {
              const audio = new Audio(target.primaryUrl)
              audio.loop = true
              audio.volume = target.volume / 100
              audio.onerror = () => startWebAudioRain()
              audio.play().catch(() => startWebAudioRain())
              audioElementsRef.current['rain'] = audio
            } else {
              startWebAudioRain()
            }
          } else {
            stopSoundEngine('rain')
          }
        } else {
          if (nextOn) {
            const ctx = getAudioContext()
            const masterGain = ctx.createGain()
            masterGain.gain.setValueAtTime(target.volume / 100, ctx.currentTime)
            masterGain.connect(ctx.destination)
            const cleanups =
              id === 'cafe' ? createCafeSound(ctx, masterGain) : createLofiSound(ctx, masterGain)
            webAudioNodesRef.current[id] = { masterGain, cleanups }
          } else {
            stopSoundEngine(id)
          }
        }

        return prev.map((s) => (s.id === id ? { ...s, on: nextOn } : s))
      })
    },
    [getAudioContext, stopSoundEngine],
  )

  const setSoundVolume = useCallback((id: SoundId, newVolume: number) => {
    const clamped = Math.max(0, Math.min(100, newVolume))
    setSounds((list) => list.map((s) => (s.id === id ? { ...s, volume: clamped } : s)))

    if (id === 'rain') {
      const audio = audioElementsRef.current['rain']
      if (audio) audio.volume = clamped / 100
      if (webAudioNodesRef.current['rain'] && audioCtxRef.current) {
        webAudioNodesRef.current['rain'].masterGain.gain.setValueAtTime(
          clamped / 100,
          audioCtxRef.current.currentTime,
        )
      }
    } else if (webAudioNodesRef.current[id] && audioCtxRef.current) {
      webAudioNodesRef.current[id].masterGain.gain.setValueAtTime(
        clamped / 100,
        audioCtxRef.current.currentTime,
      )
    }
  }, [])

  const muteAllSounds = useCallback(() => {
    stopSoundEngine('rain')
    stopSoundEngine('cafe')
    stopSoundEngine('lofi')
    setSounds((list) => list.map((s) => ({ ...s, on: false })))
  }, [stopSoundEngine])

  useEffect(() => {
    return () => {
      Object.values(audioElementsRef.current).forEach((audio) => {
        try {
          audio.pause()
        } catch {}
      })
      Object.keys(webAudioNodesRef.current).forEach((key) => {
        try {
          webAudioNodesRef.current[key].cleanups.forEach((c) => c())
          webAudioNodesRef.current[key].masterGain.disconnect()
        } catch {}
      })
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  const activeSoundCount = sounds.filter((s) => s.on).length

  return (
    <PomodoroContext.Provider
      value={{
        mode,
        left,
        sessionDuration,
        running,
        completed,
        minutesToday,
        lastReward,
        completionAlert,
        sessionHistory,
        saving,
        activeLessonFocus,
        sounds,
        activeSoundCount,
        switchMode,
        toggleRunning,
        setRunning,
        resetTimer,
        startDemoSession,
        startFocusForLesson,
        setActiveLessonFocus,
        completeActiveGoal,
        dismissReward,
        dismissCompletionAlert,
        startNextModeFromAlert,
        toggleSound,
        setSoundVolume,
        muteAllSounds,
      }}
    >
      {children}
    </PomodoroContext.Provider>
  )
}

export function usePomodoro() {
  const ctx = useContext(PomodoroContext)
  if (!ctx) {
    throw new Error('usePomodoro must be used within PomodoroProvider')
  }
  return ctx
}
