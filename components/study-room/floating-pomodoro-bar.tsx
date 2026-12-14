'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BellRing,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Coffee,
  ExternalLink,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { POMODORO_MODES, usePomodoro } from '@/lib/pomodoro-context'
import { cn } from '@/lib/utils'

export function FloatingPomodoroBar() {
  const pathname = usePathname()
  const {
    mode,
    left,
    sessionDuration,
    running,
    completed,
    lastReward,
    completionAlert,
    activeLessonFocus,
    activeSoundCount,
    toggleRunning,
    resetTimer,
    muteAllSounds,
    setActiveLessonFocus,
    completeActiveGoal,
    dismissCompletionAlert,
    startNextModeFromAlert,
  } = usePomodoro()

  const [collapsed, setCollapsed] = useState(false)

  const isAuthOrAdmin =
    pathname.startsWith('/auth') ||
    pathname.startsWith('/admin')

  if (isAuthOrAdmin) return null

  const isStudyRoom = pathname === '/study-room'
  const isDirty = left < POMODORO_MODES[mode].seconds
  const shouldShowBar =
    !isStudyRoom && (running || isDirty || activeSoundCount > 0 || Boolean(activeLessonFocus))

  const m = String(Math.floor(left / 60)).padStart(2, '0')
  const s = String(left % 60).padStart(2, '0')
  const modeInfo = POMODORO_MODES[mode]
  const totalSec = sessionDuration > 0 ? sessionDuration : modeInfo.seconds
  const progressPct = Math.max(0, Math.min(100, Math.round(((totalSec - left) / totalSec) * 100)))

  const renderCompletionModal = () => {
    if (!completionAlert) return null
    const isFocusDone = completionAlert.finishedMode === 'focus'
    const nextBreakLabel =
      completionAlert.nextMode === 'longBreak' ? 'Nghỉ dài (15p)' : 'Nghỉ ngắn (5p)'

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pomo-alert-title"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
      >
        <div className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-slate-900 bg-white shadow-2xl">
          <div
            style={{ backgroundColor: isFocusDone ? '#7C3AED' : '#059669', color: '#FFFFFF' }}
            className="flex items-center justify-between px-5 py-3.5"
          >
            <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
              <BellRing className="size-4 animate-bounce" />
              Thông báo phiên Pomodoro
            </span>
            <button
              type="button"
              onClick={dismissCompletionAlert}
              aria-label="Đóng thông báo"
              className="rounded-lg p-1 text-white/80 hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="p-6 text-center">
            <img
              src="/images/mascot/hango-pomodoro.png"
              alt="HANGO Pomodoro"
              className="mx-auto h-24 w-auto object-contain drop-shadow-sm"
            />

            <h3 id="pomo-alert-title" className="mt-3 text-xl font-black text-slate-900">
              {isFocusDone
                ? `Hết giờ tập trung! Hoàn thành phiên #${completionAlert.completedCount}`
                : 'Hết giờ nghỉ ngơi rồi!'}
            </h3>

            <p className="mt-1.5 text-sm font-medium text-slate-600">
              {isFocusDone
                ? 'Tuyệt vời! Bạn đã giữ tập trung suốt 25 phút. Hãy đứng dậy vươn vai và nghỉ ngơi một chút nhé.'
                : 'Nạp đủ năng lượng rồi — sẵn sàng bước vào phiên học 25 phút tiếp theo chưa nào?'}
            </p>

            {completionAlert.lessonTitle && (
              <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-900">
                <BookOpen className="size-3.5 shrink-0 text-violet-600" />
                <span className="truncate">{completionAlert.lessonTitle}</span>
              </div>
            )}

            {isFocusDone && lastReward && (
              <div className="mt-4 rounded-2xl border border-emerald-300 bg-emerald-50 p-3 text-xs">
                <div className="flex items-center justify-center gap-4 font-extrabold">
                  <span className="flex items-center gap-1 text-emerald-800">
                    <Sparkles className="size-4 text-emerald-600" />
                    +{lastReward.DiemXPNhanDuoc} XP
                  </span>
                  <span className="flex items-center gap-1 text-orange-700">
                    <Flame className="size-4 text-orange-500" />
                    Streak {lastReward.ChuoiStreak} ngày
                  </span>
                </div>
                {lastReward.thangCap && (
                  <p className="mt-1.5 flex items-center justify-center gap-1 font-extrabold text-amber-700">
                    <Trophy className="size-3.5" />
                    Chúc mừng thăng lên Cấp {lastReward.CapDo}!
                  </p>
                )}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              {isFocusDone ? (
                <>
                  <button
                    type="button"
                    onClick={() => startNextModeFromAlert(completionAlert.nextMode)}
                    style={{ backgroundColor: '#059669', color: '#FFFFFF' }}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border-[1.5px] border-slate-900 px-4 py-2.5 text-xs font-extrabold shadow-sm hover:opacity-90 transition"
                  >
                    <Coffee className="size-4" />
                    Bắt đầu {nextBreakLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => startNextModeFromAlert('focus')}
                    style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border-[1.5px] border-slate-900 px-4 py-2.5 text-xs font-extrabold shadow-sm hover:opacity-90 transition"
                  >
                    <Play className="size-4" />
                    Học tiếp 25p
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => startNextModeFromAlert('focus')}
                    style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border-[1.5px] border-slate-900 px-4 py-2.5 text-xs font-extrabold shadow-sm hover:opacity-90 transition"
                  >
                    <Play className="size-4" />
                    Bắt đầu học (25p)
                  </button>
                  <button
                    type="button"
                    onClick={dismissCompletionAlert}
                    className="flex cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                  >
                    Để sau
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {renderCompletionModal()}

      {shouldShowBar &&
        (collapsed ? (
          <div className="fixed bottom-20 right-4 z-50 md:bottom-5 md:right-5">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="flex cursor-pointer items-center gap-2.5 rounded-full border-[1.5px] border-slate-900 bg-white px-4 py-2.5 text-slate-900 shadow-lg hover:bg-slate-50 transition"
              title="Mở thanh theo dõi Pomodoro"
            >
              <span
                className={cn('size-2.5 rounded-full', running && 'animate-pulse')}
                style={{ backgroundColor: modeInfo.color }}
              />
              <Timer className="size-4 text-violet-600" />
              <span className="font-mono text-sm font-black tabular-nums">
                {m}:{s}
              </span>
              {activeSoundCount > 0 && <Volume2 className="size-3.5 text-blue-600" />}
              <ChevronUp className="size-4 text-slate-500" />
            </button>
          </div>
        ) : (
          <div className="fixed bottom-20 right-4 z-50 w-[310px] sm:w-[340px] md:bottom-5 md:right-5">
            <div className="overflow-hidden rounded-2xl border-[1.5px] border-slate-900 bg-white shadow-xl">
              <div className="h-1.5 w-full bg-slate-200">
                <div
                  className="h-full transition-all duration-1000 ease-linear"
                  style={{ width: `${progressPct}%`, backgroundColor: modeInfo.color }}
                />
              </div>

              <div className="p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={cn('size-2.5 shrink-0 rounded-full', running && 'animate-pulse')}
                      style={{ backgroundColor: modeInfo.color }}
                    />
                    <span className="truncate text-xs font-extrabold text-slate-800">
                      Pomodoro · {modeInfo.shortLabel}
                    </span>
                    <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-700">
                      {completed} phiên
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Link
                      href="/study-room"
                      title="Mở Phòng học Pomodoro"
                      className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    >
                      <ExternalLink className="size-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setCollapsed(true)}
                      title="Thu gọn"
                      className="cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    >
                      <ChevronDown className="size-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-black tabular-nums text-slate-900">
                      {m}:{s}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {running ? 'Đang chạy' : 'Tạm dừng'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={toggleRunning}
                      aria-label={running ? 'Tạm dừng Pomodoro' : 'Tiếp tục Pomodoro'}
                      style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
                      className="flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-slate-900 px-3 text-xs font-bold hover:opacity-90 transition"
                    >
                      {running ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                      {running ? 'Dừng' : 'Chạy'}
                    </button>
                    <button
                      type="button"
                      onClick={resetTimer}
                      title="Đặt lại đồng hồ"
                      className="flex size-8 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    >
                      <RotateCcw className="size-3.5" />
                    </button>
                    {activeSoundCount > 0 && (
                      <button
                        type="button"
                        onClick={muteAllSounds}
                        title="Tắt âm thanh nền"
                        className="flex size-8 cursor-pointer items-center justify-center rounded-xl border border-blue-300 bg-blue-50 text-blue-700 hover:bg-blue-100"
                      >
                        <VolumeX className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {activeLessonFocus && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-violet-200 bg-violet-50/70 px-2.5 py-2">
                    <Link
                      href={activeLessonFocus.href}
                      className="flex min-w-0 flex-1 items-center gap-2 text-xs font-bold text-violet-900 hover:underline"
                    >
                      <BookOpen className="size-3.5 shrink-0 text-violet-600" />
                      <span className="truncate">{activeLessonFocus.lessonTitle}</span>
                    </Link>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={completeActiveGoal}
                        title="Đánh dấu hoàn thành mục tiêu này và chuyển mục tiêu kế tiếp"
                        style={{ backgroundColor: '#059669', color: '#FFFFFF' }}
                        className="inline-flex cursor-pointer items-center gap-0.5 rounded-lg px-2 py-1 text-[10px] font-extrabold hover:opacity-90 transition"
                      >
                        <Check className="size-3" strokeWidth={3} />
                        Xong
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveLessonFocus(null)}
                        title="Bỏ ghim mục tiêu"
                        className="cursor-pointer rounded p-0.5 text-violet-500 hover:bg-violet-100 hover:text-violet-800"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
    </>
  )
}
