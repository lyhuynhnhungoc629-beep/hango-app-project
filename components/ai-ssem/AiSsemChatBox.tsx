'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import {
  BookmarkPlus,
  BookOpen,
  Check,
  Compass,
  Flame,
  Globe,
  GraduationCap,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Timer,
  X,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { POMODORO_MODES, usePomodoro } from '@/lib/pomodoro-context'
import { fetchAiSsemReply } from '@/services/aiSsemClient'
import { AI_LANGUAGES, normalizeAiLanguage, type AiLanguageCode } from '@/lib/ai/languages'
import type { AiSsemAction, ChatMessage, ChatMode, StudyContext } from './aiSsemTypes'
import { cn } from '@/lib/utils'

interface ContinueSnapshot {
  levelBadge?: string
  levelTitle?: string
  lessonId?: number
  lessonNumber?: number
  lessonTitle?: string
  lessonProgressPercent?: number
  activityType?: string
  activityTitle?: string
}

const GUIDE_QUICK_PROMPTS = [
  'Còn gì để chốt buổi học hôm nay?',
  'Cách nhận +100 XP và giữ Streak?',
  'Ôn thẻ Flashcard SRS như thế nào?',
]

const PRACTICE_QUICK_PROMPTS = [
  'Đố nhanh từ/nguyên âm theo bài học',
  'Mẹo phân biệt ㅗ/ㅛ và ㅜ/ㅠ',
  'Sửa giúp mình câu: 저는 한국어 공부해요',
]

function makeWelcomeMessage(mode: ChatMode, ctx: StudyContext): ChatMessage {
  if (mode === 'practice') {
    return {
      id: `welcome-practice-${Date.now()}`,
      role: 'assistant',
      mode: 'practice',
      text: `Annyeong! Mình là AI 쌤 — gia sư luyện tập của bạn. Cùng ôn nhanh "${
        ctx.lessonTitle || 'tiếng Hàn cơ bản'
      }" hoặc gõ 1 câu tiếng Hàn ngắn để mình sửa giúp nhé!`,
      steps: [
        'Bấm gợi ý bên dưới để đố nhanh từ vựng / nguyên âm.',
        'Hoặc gõ câu tiếng Hàn bất kỳ để AI 쌤 chấm và sửa lỗi trọng tâm.',
      ],
      actions: [
        {
          id: 'w-prac-drill',
          label: 'Đố nhanh nguyên âm / từ vựng',
          actionType: 'practice_vowels',
          payload: 'start',
        },
        {
          id: 'w-prac-fc',
          label: 'Mở Flashcard SRS',
          actionType: 'open_flashcard',
          payload: 'due',
        },
      ],
      timestamp: new Date().toISOString(),
    }
  }

  const pct = Math.round(ctx.progressPercent || 0)
  return {
    id: `welcome-guide-${Date.now()}`,
    role: 'assistant',
    mode: 'guide',
    text: `Chào bạn! Mình là AI 쌤 của HANGO.${
      ctx.lessonTitle
        ? ` Hiện bạn đang học "${ctx.lessonTitle}" (${pct}%).`
        : ''
    } Hỏi mình bất kỳ điều gì về Lộ trình, Pomodoro +100 XP, Streak hay bước học tiếp theo nhé!`,
    actions: [
      {
        id: 'w-guide-pomo',
        label: ctx.pomodoroStatus === 'running' ? 'Pomodoro đang chạy' : 'Bắt đầu Pomodoro 25p',
        actionType: 'start_pomodoro',
        payload: 'focus',
      },
      {
        id: 'w-guide-quiz',
        label: 'Mở bài kiểm tra cuối buổi',
        actionType: 'open_quiz',
        payload: String(ctx.lessonId || ''),
      },
    ],
    timestamp: new Date().toISOString(),
  }
}

export function AiSsemChatBox() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, profile, token } = useAuth()
  const {
    mode: pomoMode,
    left: pomoLeft,
    running: pomoRunning,
    activeLessonFocus,
    activeSoundCount,
    startFocusForLesson,
    toggleRunning,
  } = usePomodoro()

  const [open, setOpen] = useState(false)
  const [chatMode, setChatMode] = useState<ChatMode>('guide')
  const [language, setLanguage] = useState<AiLanguageCode>('vi')
  const [messages, setMessages] = useState<ChatMessage[]>([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('hango_ai_ssem_lang')
      if (saved) setLanguage(normalizeAiLanguage(saved))
    } catch {
      // ignore
    }
  }, [])

  const handleChangeLanguage = (next: AiLanguageCode) => {
    setLanguage(next)
    try {
      localStorage.setItem('hango_ai_ssem_lang', next)
    } catch {
      // ignore
    }
  }
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [savedActionIds, setSavedActionIds] = useState<Record<string, boolean>>({})

  // Vị trí kéo thả tự do cho nhãn dán AI 쌤 & khung chat
  const [mascotPos, setMascotPos] = useState<{ x: number; y: number } | null>(null)
  const [boxPos, setBoxPos] = useState<{ x: number; y: number } | null>(null)
  const [isDraggingMascot, setIsDraggingMascot] = useState(false)
  const [isDraggingBox, setIsDraggingBox] = useState(false)
  const dragStateRef = useRef<{
    startX: number
    startY: number
    origX: number
    origY: number
    moved: boolean
    target: 'mascot' | 'box' | null
  }>({ startX: 0, startY: 0, origX: 0, origY: 0, moved: false, target: null })

  // Khôi phục vị trí đã kéo của nhãn dán AI 쌤 (và giữ gọn trong khung nhìn khi đổi kích thước cửa sổ)
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem('hango_ai_ssem_pos')
      if (saved) {
        const parsed = JSON.parse(saved) as { x: number; y: number }
        if (Number.isFinite(parsed.x) && Number.isFinite(parsed.y)) {
          setMascotPos({
            x: Math.max(8, Math.min(window.innerWidth - 104, parsed.x)),
            y: Math.max(8, Math.min(window.innerHeight - 104, parsed.y)),
          })
        }
      }
    } catch {
      // ignore
    }

    const handleResize = () => {
      setMascotPos((prev) =>
        prev
          ? {
              x: Math.max(8, Math.min(window.innerWidth - 104, prev.x)),
              y: Math.max(8, Math.min(window.innerHeight - 104, prev.y)),
            }
          : null,
      )
      setBoxPos((prev) =>
        prev
          ? {
              x: Math.max(12, Math.min(window.innerWidth - 360, prev.x)),
              y: Math.max(12, Math.min(window.innerHeight - 420, prev.y)),
            }
          : null,
      )
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Live hydrated context from backend
  const [continueData, setContinueData] = useState<ContinueSnapshot | null>(null)
  const [dueFlashcardsCount, setDueFlashcardsCount] = useState(0)
  const [weakPoints, setWeakPoints] = useState<string[]>([])

  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const activeUid = profile?.uid || user?.uid || 'guest'

  // Ẩn trên trang đăng nhập, trang quản trị Admin, hoặc khi khách chưa đăng nhập
  const isHiddenRoute =
    pathname.startsWith('/auth') ||
    pathname.startsWith('/admin') ||
    (!user && !profile)

  // Bước 1: Context Hydration — nạp tiến độ lộ trình & thẻ SRS đến hạn khi mở chat hoặc đổi trang
  const hydrateContext = useCallback(async () => {
    if (!token || isHiddenRoute) return
    try {
      const [contRes, srsRes] = await Promise.all([
        fetch('/api/learning-progress/continue', {
          headers: { Authorization: `Bearer ${token}` },
        }).catch(() => null),
        fetch('/api/srs/review', {
          headers: { Authorization: `Bearer ${token}` },
        }).catch(() => null),
      ])

      if (contRes && contRes.ok) {
        const contJson = await contRes.json()
        if (contJson.success && contJson.data) {
          setContinueData(contJson.data)
        }
      }

      if (srsRes && srsRes.ok) {
        const srsJson = await srsRes.json()
        const srsMap = srsJson?.progress?.srsProgress || {}
        const nowLocal = new Date()
        const today = `${nowLocal.getFullYear()}-${String(nowLocal.getMonth() + 1).padStart(2, '0')}-${String(nowLocal.getDate()).padStart(2, '0')}`
        const entries = Object.values(srsMap) as Array<{
          NgayOnTiepTheo?: string
          MucDoNho?: string
          HeSoGhiNho?: number
          wordKo?: string
        }>
        const due = entries.filter(
          (s) => s?.NgayOnTiepTheo && s.NgayOnTiepTheo.slice(0, 10) <= today,
        ).length
        const weaks = entries
          .filter((s) => s?.MucDoNho === 'forgot' || s?.MucDoNho === 'hard' || (s?.HeSoGhiNho ?? 2.5) < 2.1)
          .map((s) => s.wordKo)
          .filter((w): w is string => Boolean(w))
          .slice(0, 5)

        setDueFlashcardsCount(due)
        setWeakPoints(weaks)
      }
    } catch {
      // ignore hydration error
    }
  }, [token, isHiddenRoute])

  useEffect(() => {
    if (open) {
      void hydrateContext()
    }
  }, [open, pathname, hydrateContext])

  const studyContext: StudyContext = useMemo(() => {
    const lessonNum = continueData?.lessonNumber
    const rawTitle = continueData?.lessonTitle
    const lessonTitle =
      activeLessonFocus?.lessonTitle ||
      (rawTitle ? `${lessonNum ? `Buổi ${lessonNum}: ` : ''}${rawTitle}` : undefined)

    const pomodoroStatus: StudyContext['pomodoroStatus'] = pomoRunning
      ? pomoMode === 'focus'
        ? 'running'
        : 'break'
      : pomoLeft < POMODORO_MODES[pomoMode].seconds
        ? 'paused'
        : 'idle'

    const pendingItems: string[] = []
    if (continueData?.activityTitle) {
      pendingItems.push(continueData.activityTitle)
    }
    if (dueFlashcardsCount > 0) {
      pendingItems.push(`${dueFlashcardsCount} thẻ Flashcard SRS đến hạn`)
    }

    return {
      currentRoute: pathname,
      levelBadge: continueData?.levelBadge,
      levelTitle: continueData?.levelTitle,
      lessonId: activeLessonFocus?.lessonId || continueData?.lessonId,
      lessonNumber: continueData?.lessonNumber,
      lessonTitle,
      progressPercent: continueData?.lessonProgressPercent ?? 0,
      pendingItems,
      weakPoints,
      dueFlashcardsCount,
      pomodoroStatus,
      remainingSeconds: pomoLeft,
      userXp: profile?.xp,
      userStreak: profile?.streak,
    }
  }, [
    pathname,
    continueData,
    activeLessonFocus,
    pomoRunning,
    pomoMode,
    pomoLeft,
    dueFlashcardsCount,
    weakPoints,
    profile?.xp,
    profile?.streak,
  ])

  const historyStorageKey = `hango_ai_ssem_history_${activeUid}_${studyContext.lessonId || 'general'}`

  // Nạp lịch sử hội thoại theo uid + lessonId
  useEffect(() => {
    if (isHiddenRoute) return
    try {
      const raw = localStorage.getItem(historyStorageKey)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed)
          return
        }
      }
    } catch {
      // ignore
    }
    setMessages([makeWelcomeMessage(chatMode, studyContext)])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historyStorageKey, isHiddenRoute])

  // Lưu lịch sử hội thoại mỗi khi messages thay đổi
  useEffect(() => {
    if (isHiddenRoute || messages.length === 0) return
    try {
      localStorage.setItem(historyStorageKey, JSON.stringify(messages.slice(-30)))
    } catch {
      // ignore
    }
  }, [messages, historyStorageKey, isHiddenRoute])

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, sending, open])

  const showToast = (text: string) => {
    setToastMsg(text)
    window.setTimeout(() => setToastMsg(null), 2600)
  }

  const handleSendMessage = async (explicitText?: string, overrideMode?: ChatMode) => {
    const text = (explicitText !== undefined ? explicitText : draft).trim()
    if (!text || sending) return
    const targetMode = overrideMode || chatMode

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      mode: targetMode,
      text,
      timestamp: new Date().toISOString(),
    }

    const nextHistory = [...messages, userMsg]
    setMessages(nextHistory)
    if (explicitText === undefined) setDraft('')
    setSending(true)

    try {
      const reply = await fetchAiSsemReply({
        mode: targetMode,
        message: text,
        context: studyContext,
        history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        language,
        token,
      })

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        mode: targetMode,
        text: reply.text,
        steps: reply.steps,
        actions: reply.actions,
        engine: reply.engine,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, botMsg])
    } finally {
      setSending(false)
    }
  }

  const handleResetChat = () => {
    const fresh = [makeWelcomeMessage(chatMode, studyContext)]
    setMessages(fresh)
    setDraft('')
    try {
      localStorage.removeItem(historyStorageKey)
    } catch {
      // ignore
    }
  }

  const handleSwitchMode = (nextMode: ChatMode) => {
    setChatMode(nextMode)
    setMessages((prev) => [
      ...prev,
      {
        id: `mode-${Date.now()}`,
        role: 'assistant',
        mode: nextMode,
        text:
          nextMode === 'guide'
            ? 'Đã chuyển sang chế độ Hỗ trợ & Lộ trình! Hỏi mình về XP, Streak, Pomodoro hoặc bước học tiếp theo nhé.'
            : 'Đã chuyển sang chế độ Luyện tập tiếng Hàn! Bấm gợi ý bên dưới để đố nhanh hoặc gõ 1 câu tiếng Hàn để mình sửa nhé.',
        timestamp: new Date().toISOString(),
      },
    ])
  }

  // Bước 5: Thực thi hành động trực tiếp ngay từ tin nhắn (onTriggerAction)
  const onTriggerAction = (action: AiSsemAction) => {
    switch (action.actionType) {
      case 'start_pomodoro': {
        if (studyContext.lessonId && studyContext.lessonTitle) {
          startFocusForLesson({
            lessonId: studyContext.lessonId,
            lessonNumber: studyContext.lessonNumber,
            lessonTitle: studyContext.lessonTitle,
            stageTitle: studyContext.levelTitle,
            href: `/learning-path?lessonId=${studyContext.lessonId}`,
          })
        } else if (!pomoRunning) {
          toggleRunning()
        }
        showToast('⏱ Đã bật phiên Pomodoro 25 phút!')
        break
      }
      case 'open_quiz': {
        const lid = Number(action.payload) || studyContext.lessonId
        setOpen(false)
        if (lid && lid > 0) {
          if (pathname === '/learning-path') {
            window.dispatchEvent(
              new CustomEvent('hango:open-lesson-deeplink', {
                detail: { lessonId: lid, activity: 'final_test' },
              }),
            )
          }
          router.push(`/learning-path?lessonId=${lid}&activity=final_test`)
        } else {
          router.push('/learning-path')
        }
        break
      }
      case 'open_flashcard': {
        setOpen(false)
        router.push('/flashcard')
        break
      }
      case 'practice_vowels': {
        setChatMode('practice')
        void handleSendMessage('Đố nhanh thêm 1 câu từ vựng hoặc nguyên âm theo bài học!', 'practice')
        break
      }
      case 'save_flashcard': {
        const parts = (action.payload || '').split('|')
        const ko = (parts[0] || '').trim()
        const roman = (parts[1] || '').trim()
        const meaning = (parts[2] || 'Từ vựng lưu từ AI 쌤').trim()
        try {
          const saveKey = `hango_saved_ai_flashcards_${activeUid}`
          const prevRaw = localStorage.getItem(saveKey)
          const prevList = prevRaw ? (JSON.parse(prevRaw) as Array<{ ko: string; roman: string; meaning: string; savedAt: string }>) : []
          if (ko && !prevList.some((x) => x.ko === ko)) {
            prevList.unshift({ ko, roman, meaning, savedAt: new Date().toISOString() })
            localStorage.setItem(saveKey, JSON.stringify(prevList.slice(0, 100)))
            window.dispatchEvent(new CustomEvent('hango:ai-flashcard-saved', { detail: prevList.slice(0, 100) }))
          }
        } catch {
          // ignore
        }
        setSavedActionIds((prev) => ({ ...prev, [action.id]: true }))
        showToast(`✅ Đã lưu "${ko || 'thẻ mới'}" vào Flashcard!`)
        break
      }
    }
  }

  if (isHiddenRoute) return null

  // Tránh đè lên FloatingPomodoroBar ở góc dưới bên phải khi thanh Pomodoro nổi đang hiển thị
  const isPomodoroBarVisible =
    pathname !== '/study-room' &&
    (pomoRunning ||
      pomoLeft < POMODORO_MODES[pomoMode].seconds ||
      activeSoundCount > 0 ||
      Boolean(activeLessonFocus))

  const quickPrompts = chatMode === 'guide' ? GUIDE_QUICK_PROMPTS : PRACTICE_QUICK_PROMPTS

  const renderActionIcon = (type: AiSsemAction['actionType'], isSaved: boolean) => {
    if (isSaved) return <Check className="size-3.5 text-emerald-600" />
    switch (type) {
      case 'start_pomodoro':
        return <Play className="size-3.5" />
      case 'open_quiz':
        return <BookOpen className="size-3.5" />
      case 'open_flashcard':
        return <Layers className="size-3.5" />
      case 'practice_vowels':
        return <GraduationCap className="size-3.5" />
      case 'save_flashcard':
        return <BookmarkPlus className="size-3.5" />
    }
  }

  const handleMascotPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
      moved: false,
      target: 'mascot',
    }
    setIsDraggingMascot(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleMascotPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStateRef.current.target !== 'mascot') return
    const dx = e.clientX - dragStateRef.current.startX
    const dy = e.clientY - dragStateRef.current.startY
    if (!dragStateRef.current.moved && Math.hypot(dx, dy) > 5) {
      dragStateRef.current.moved = true
    }
    if (dragStateRef.current.moved) {
      const nextX = Math.max(8, Math.min(window.innerWidth - 104, dragStateRef.current.origX + dx))
      const nextY = Math.max(8, Math.min(window.innerHeight - 104, dragStateRef.current.origY + dy))
      setMascotPos({ x: nextX, y: nextY })
    }
  }

  const handleMascotPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStateRef.current.target !== 'mascot') return
    const wasMoved = dragStateRef.current.moved
    dragStateRef.current.target = null
    setIsDraggingMascot(false)
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // ignore
    }
    if (wasMoved) {
      setMascotPos((curr) => {
        if (curr) {
          try {
            localStorage.setItem('hango_ai_ssem_pos', JSON.stringify(curr))
          } catch {
            // ignore
          }
        }
        return curr
      })
    } else {
      setOpen(true)
    }
  }

  const handleBoxHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const boxEl = e.currentTarget.closest('section')
    if (!boxEl) return
    const rect = boxEl.getBoundingClientRect()
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
      moved: false,
      target: 'box',
    }
    setIsDraggingBox(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleBoxHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current.target !== 'box') return
    const dx = e.clientX - dragStateRef.current.startX
    const dy = e.clientY - dragStateRef.current.startY
    const boxEl = e.currentTarget.closest('section')
    const boxW = boxEl?.offsetWidth || 380
    const boxH = boxEl?.offsetHeight || 520
    const nextX = Math.max(12, Math.min(window.innerWidth - boxW - 12, dragStateRef.current.origX + dx))
    const nextY = Math.max(12, Math.min(window.innerHeight - boxH - 12, dragStateRef.current.origY + dy))
    setBoxPos({ x: nextX, y: nextY })
  }

  const handleBoxHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current.target !== 'box') return
    dragStateRef.current.target = null
    setIsDraggingBox(false)
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // ignore
    }
  }

  return (
    <>
      {/* Nút mở AI 쌤: chỉ hiển thị thuần nhãn dán đã tách nền, kéo thả tự do */}
      {!open && (
        <button
          type="button"
          onPointerDown={handleMascotPointerDown}
          onPointerMove={handleMascotPointerMove}
          onPointerUp={handleMascotPointerUp}
          aria-label="Mở hoặc kéo di chuyển trợ lý AI 쌤"
          title="Bấm để chat · Giữ và kéo để di chuyển AI 쌤"
          style={
            mascotPos
              ? {
                  position: 'fixed',
                  left: mascotPos.x,
                  top: mascotPos.y,
                  zIndex: 9999,
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  touchAction: 'none',
                }
              : {
                  position: 'fixed',
                  right: 20,
                  bottom: isPomodoroBarVisible ? 168 : 20,
                  zIndex: 9999,
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  touchAction: 'none',
                }
          }
          className={cn(
            'group select-none transition-transform duration-150',
            isDraggingMascot ? 'cursor-grabbing scale-105' : 'cursor-grab hover:scale-110 active:scale-95',
          )}
        >
          <img
            src="/images/mascot/ai-ssem.png"
            alt="AI 쌤"
            draggable={false}
            style={{ width: 92, height: 'auto', pointerEvents: 'none' }}
            className="block object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.22)]"
          />
        </button>
      )}

      {/* Khung Chat Box AI 쌤 (kéo di chuyển được qua thanh tiêu đề) */}
      {open && (
        <section
          role="dialog"
          aria-label="Trợ lý học tập AI 쌤"
          style={
            boxPos
              ? {
                  position: 'fixed',
                  left: boxPos.x,
                  top: boxPos.y,
                  zIndex: 10000,
                  width: 'min(400px, calc(100vw - 24px))',
                  height: 'min(540px, 78vh)',
                  backgroundColor: '#FFFFFF',
                }
              : {
                  position: 'fixed',
                  right: 20,
                  bottom: 20,
                  zIndex: 10000,
                  width: 'min(400px, calc(100vw - 24px))',
                  height: 'min(540px, 78vh)',
                  backgroundColor: '#FFFFFF',
                }
          }
          className="flex flex-col overflow-hidden rounded-3xl border-2 border-slate-900 shadow-2xl"
        >
          {/* Header (kéo để di chuyển khung chat) */}
          <div
            onPointerDown={handleBoxHeaderPointerDown}
            onPointerMove={handleBoxHeaderPointerMove}
            onPointerUp={handleBoxHeaderPointerUp}
            style={{ backgroundColor: '#7C3AED', color: '#FFFFFF', touchAction: 'none' }}
            className={cn(
              'flex select-none items-center justify-between gap-2 px-4 py-3',
              isDraggingBox ? 'cursor-grabbing' : 'cursor-grab',
            )}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/95 p-0.5 shadow-sm">
                <img
                  src="/images/mascot/ai-ssem.png"
                  alt="AI 쌤"
                  className="size-10 object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-sm font-black tracking-tight text-white">AI 쌤 · Trợ lý HANGO</h2>
                  <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-white">
                    Online
                  </span>
                </div>
                <p className="truncate text-[11px] font-medium text-violet-100">
                  Hướng dẫn lộ trình &amp; gia sư luyện tiếng Hàn
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <label
                onPointerDown={(e) => e.stopPropagation()}
                className="flex items-center gap-1 rounded-lg bg-white/15 px-1.5 py-1 text-[10px] font-bold text-white hover:bg-white/25 transition"
                title="Chọn ngôn ngữ phản hồi của AI 쌤"
              >
                <Globe className="size-3" aria-hidden="true" />
                <select
                  aria-label="Ngôn ngữ AI 쌤"
                  value={language}
                  onChange={(e) => handleChangeLanguage(normalizeAiLanguage(e.target.value))}
                  className="cursor-pointer bg-transparent text-[10px] font-extrabold text-white outline-none [&>option]:text-slate-900"
                >
                  {AI_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.shortLabel}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                onClick={handleResetChat}
                title="Làm mới cuộc trò chuyện"
                className="cursor-pointer rounded-xl p-1.5 text-white/85 hover:bg-white/20 hover:text-white transition"
              >
                <RotateCcw className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Thu gọn AI 쌤"
                className="cursor-pointer rounded-xl p-1.5 text-white/85 hover:bg-white/20 hover:text-white transition"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* 2 Tab Chế độ: Hỗ trợ & Lộ trình | Luyện tập tiếng Hàn */}
          <div className="grid grid-cols-2 gap-1.5 border-b border-slate-200 bg-slate-50 p-2">
            <button
              type="button"
              onClick={() => handleSwitchMode('guide')}
              style={
                chatMode === 'guide'
                  ? { backgroundColor: '#7C3AED', color: '#FFFFFF', borderColor: '#1E293B' }
                  : undefined
              }
              className={cn(
                'flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-extrabold transition',
                chatMode !== 'guide' && 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100',
              )}
            >
              <Compass className="size-3.5" />
              Hỗ trợ &amp; Lộ trình
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              style={
                chatMode === 'practice'
                  ? { backgroundColor: '#2563EB', color: '#FFFFFF', borderColor: '#1E293B' }
                  : undefined
              }
              className={cn(
                'flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-extrabold transition',
                chatMode !== 'practice' && 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100',
              )}
            >
              <GraduationCap className="size-3.5" />
              Luyện tập tiếng Hàn
            </button>
          </div>

          {/* Banner Ngữ cảnh thực tế (Live Context Snapshot) */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 bg-violet-50/70 px-3.5 py-2 text-[11px]">
            <span className="flex min-w-0 items-center gap-1.5 font-bold text-slate-800">
              <Sparkles className="size-3.5 shrink-0 text-violet-600" />
              <span className="truncate max-w-[195px]">
                {studyContext.lessonTitle || 'Không gian học HANGO'}
              </span>
              {studyContext.lessonTitle && (
                <span className="rounded bg-violet-200/80 px-1.5 py-0.5 text-[10px] font-extrabold text-violet-900">
                  {Math.round(studyContext.progressPercent)}%
                </span>
              )}
            </span>
            <div className="flex items-center gap-2 font-bold text-slate-600">
              {studyContext.dueFlashcardsCount > 0 && (
                <span className="text-amber-700">{studyContext.dueFlashcardsCount} SRS</span>
              )}
              <span className="inline-flex items-center gap-0.5 text-violet-700">
                <Timer className="size-3" />
                {`${String(Math.floor(pomoLeft / 60)).padStart(2, '0')}:${String(pomoLeft % 60).padStart(2, '0')}`}
              </span>
              {typeof studyContext.userStreak === 'number' && studyContext.userStreak > 0 && (
                <span className="inline-flex items-center gap-0.5 text-orange-600">
                  <Flame className="size-3" />
                  {studyContext.userStreak}
                </span>
              )}
            </div>
          </div>

          {/* Toast xác nhận hành động */}
          {toastMsg && (
            <div className="border-b border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-center text-[11px] font-extrabold text-emerald-800">
              {toastMsg}
            </div>
          )}

          {/* Danh sách tin nhắn */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] p-3.5">
            {messages.map((m) => {
              const isUser = m.role === 'user'
              return (
                <div
                  key={m.id}
                  className={cn('flex flex-col gap-1.5', isUser ? 'items-end' : 'items-start')}
                >
                  <div
                    style={
                      isUser
                        ? { backgroundColor: '#7C3AED', color: '#FFFFFF' }
                        : undefined
                    }
                    className={cn(
                      'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm',
                      isUser
                        ? 'rounded-br-md font-semibold'
                        : 'rounded-bl-md border border-slate-200 bg-white font-medium text-slate-800',
                    )}
                  >
                    <p className="whitespace-pre-line">{m.text}</p>

                    {!isUser && m.steps && m.steps.length > 0 && (
                      <ul className="mt-2 space-y-1 border-t border-slate-100 pt-2">
                        {m.steps.map((step, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[10px] font-extrabold text-violet-700">
                              {i + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Action Chips thực thi trực tiếp */}
                  {!isUser && m.actions && m.actions.length > 0 && (
                    <div className="flex max-w-[92%] flex-wrap gap-1.5">
                      {m.actions.map((act) => {
                        const isSaved = Boolean(savedActionIds[act.id])
                        return (
                          <button
                            key={act.id}
                            type="button"
                            onClick={() => onTriggerAction(act)}
                            className={cn(
                              'inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold shadow-xs transition',
                              isSaved
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                : 'border-violet-300 bg-white text-violet-800 hover:border-violet-600 hover:bg-violet-50',
                            )}
                          >
                            {renderActionIcon(act.actionType, isSaved)}
                            <span>{isSaved ? 'Đã lưu vào Flashcard' : act.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}

            {sending && (
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Loader2 className="size-3.5 animate-spin text-violet-600" />
                <span>AI 쌤 đang suy nghĩ...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Gợi ý hỏi nhanh 1 chạm */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2">
            {quickPrompts.map((q) => (
              <button
                key={q}
                type="button"
                disabled={sending}
                onClick={() => void handleSendMessage(q)}
                className="shrink-0 cursor-pointer rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-800 disabled:opacity-50 transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Ô nhập tin nhắn */}
          <form
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
            onSubmit={(e) => {
              e.preventDefault()
              void handleSendMessage()
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                chatMode === 'guide'
                  ? 'Hỏi AI 쌤 về lộ trình, XP, Pomodoro...'
                  : 'Trả lời câu đố hoặc gõ câu tiếng Hàn...'
              }
              className="h-10 flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!draft.trim() || sending}
              aria-label="Gửi tin nhắn cho AI 쌤"
              style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-900 hover:opacity-90 disabled:opacity-45 transition"
            >
              <Send className="size-4" />
            </button>
          </form>
        </section>
      )}
    </>
  )
}
