'use client'

import Link from 'next/link'
import { ArrowRight, BookOpen, Check, Flame, Pause, Play, RotateCcw, Sparkles, Trophy, X, Zap } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { POMODORO_MODES, usePomodoro, type PomodoroModeKey } from '@/lib/pomodoro-context'
import { cn } from '@/lib/utils'

const RADIUS = 104
const CIRC = 2 * Math.PI * RADIUS

export function PomodoroTimer() {
  const { profile } = useAuth()
  const {
    mode,
    left,
    sessionDuration,
    running,
    completed,
    minutesToday,
    lastReward,
    activeLessonFocus,
    switchMode,
    toggleRunning,
    resetTimer,
    startDemoSession,
    setActiveLessonFocus,
    completeActiveGoal,
  } = usePomodoro()

  const currentXp = profile?.xp ?? 0
  const currentStreak = profile?.streak ?? 0
  const currentLevel = profile?.level ?? 1

  const m = String(Math.floor(left / 60)).padStart(2, '0')
  const s = String(left % 60).padStart(2, '0')
  const totalSec = sessionDuration > 0 ? sessionDuration : POMODORO_MODES[mode].seconds
  const progress = Math.max(0, Math.min(1, left / totalSec))

  return (
    <section
      aria-labelledby="pomo-title"
      className="flex flex-col items-center rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
    >
      <div className="flex w-full items-center justify-between gap-2">
        <h2 id="pomo-title" className="text-base font-extrabold text-slate-900">
          Phiên học Pomodoro
        </h2>
        <span className="rounded-full border border-violet-300 bg-violet-100 px-3 py-1 text-xs font-extrabold text-violet-800">
          25p = +100 XP
        </span>
      </div>

      {/* Bộ chọn 3 chế độ */}
      <div className="mt-4 flex w-full rounded-xl border border-slate-300 bg-slate-100 p-1">
        {(Object.keys(POMODORO_MODES) as PomodoroModeKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => switchMode(k)}
            className={cn(
              'flex-1 cursor-pointer rounded-lg py-1.5 text-xs font-bold transition-all',
              mode === k
                ? 'border border-slate-300 bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            {POMODORO_MODES[k].label}
          </button>
        ))}
      </div>

      {/* Buổi học đang liên kết */}
      {activeLessonFocus && (
        <div className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl border border-violet-300 bg-violet-50 px-3 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-violet-700">
              <BookOpen className="size-3.5 shrink-0" />
              Đang theo dõi buổi học
            </p>
            <p className="mt-0.5 truncate text-xs font-extrabold text-slate-900">
              {activeLessonFocus.lessonTitle}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={completeActiveGoal}
              title="Hoàn thành mục tiêu này trong phiên hiện tại"
              style={{ backgroundColor: '#059669', color: '#FFFFFF' }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-900 px-2 py-1.5 text-[11px] font-bold hover:opacity-90 transition"
            >
              <Check className="size-3" strokeWidth={3} />
              Xong
            </button>
            <Link
              href={activeLessonFocus.href}
              style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-900 px-2.5 py-1.5 text-[11px] font-bold hover:opacity-90 transition"
            >
              Vào học
              <ArrowRight className="size-3" />
            </Link>
            <button
              type="button"
              onClick={() => setActiveLessonFocus(null)}
              aria-label="Bỏ liên kết buổi học"
              className="rounded-lg p-1 text-slate-500 hover:bg-violet-100 hover:text-slate-900"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Thanh chỉ số XP, Level và Chuỗi Streak */}
      <div className="mt-3 grid w-full grid-cols-3 gap-2 rounded-xl border border-slate-300 bg-slate-50 p-2.5 text-center text-xs">
        <div>
          <p className="font-semibold text-slate-500">Cấp độ</p>
          <p className="mt-0.5 font-extrabold text-violet-700">Cấp {currentLevel}</p>
        </div>
        <div className="border-x border-slate-300">
          <p className="font-semibold text-slate-500">Tổng XP</p>
          <p className="mt-0.5 font-extrabold text-emerald-700">{currentXp.toLocaleString('vi-VN')} XP</p>
        </div>
        <div>
          <p className="font-semibold text-slate-500">Chuỗi Streak</p>
          <p className="mt-0.5 font-extrabold text-orange-600">🔥 {currentStreak} ngày</p>
        </div>
      </div>

      {/* Đồng hồ vòng tròn */}
      <div className="relative my-5 size-56">
        <svg viewBox="0 0 256 256" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="128" cy="128" r={RADIUS} fill="none" stroke="#E2E8F0" strokeWidth="14" />
          <circle
            cx="128"
            cy="128"
            r={RADIUS}
            fill="none"
            stroke={POMODORO_MODES[mode].color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - progress)}
            className="transition-[stroke-dashoffset,stroke] duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span role="timer" className="font-mono text-5xl font-black tabular-nums text-slate-900">
            {m}:{s}
          </span>
          <span className="mt-1 text-xs font-bold text-slate-500">
            {running ? (mode === 'focus' ? 'Đang tập trung...' : 'Đang nghỉ ngơi...') : 'Sẵn sàng'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={resetTimer}
          aria-label="Đặt lại"
          className="flex size-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-slate-800 bg-white text-slate-800 hover:bg-slate-100 transition"
        >
          <RotateCcw className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={toggleRunning}
          style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
          className="flex h-12 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-slate-900 px-7 font-extrabold shadow-sm hover:opacity-90 transition"
        >
          {running ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
          {running ? 'Tạm dừng' : 'Bắt đầu'}
        </button>
        <button
          type="button"
          onClick={() => startDemoSession?.()}
          title="Chạy thử nhanh 10 giây để xem thông báo hết giờ & cộng XP"
          className="flex h-12 cursor-pointer items-center gap-1 rounded-full border-[1.5px] border-amber-500 bg-amber-50 px-3 text-xs font-extrabold text-amber-900 hover:bg-amber-100 transition"
        >
          <Zap className="size-4 text-amber-600" aria-hidden="true" />
          10s
        </button>
      </div>

      <div className="mt-5 flex items-center gap-2" aria-label={`${completed % 4} trên 4 pomodoro trong chu kỳ`}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              'size-3.5 rounded-full border',
              i < (completed % 4 || (completed > 0 ? 4 : 0))
                ? 'border-violet-700 bg-violet-600'
                : 'border-slate-300 bg-slate-200',
            )}
          />
        ))}
        <span className="ml-1 text-xs font-bold text-slate-600">({completed} phiên hôm nay)</span>
      </div>

      {lastReward && (
        <div
          role="status"
          className="mt-4 w-full rounded-xl border border-emerald-400 bg-emerald-50 p-3.5 text-xs"
        >
          <div className="flex items-center justify-between font-extrabold text-emerald-800">
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-emerald-600" />
              Nhận +{lastReward.DiemXPNhanDuoc} XP!
            </span>
            <span className="flex items-center gap-1 text-orange-700">
              <Flame className="size-3.5" />
              Streak: {lastReward.ChuoiStreak} ngày
            </span>
          </div>
          <p className="mt-1.5 text-[11px] font-medium text-emerald-900">
            Cơ bản: +{lastReward.chiTietXP.xpCoBan} XP · Thưởng Streak: +{lastReward.chiTietXP.xpThuongStreak} XP
            {lastReward.chiTietXP.xpThuongChuKy4Phien > 0 &&
              ` · Thưởng chu kỳ 4 phiên: +${lastReward.chiTietXP.xpThuongChuKy4Phien} XP`}
          </p>
          {lastReward.thangCap && (
            <p className="mt-1 flex items-center gap-1 font-extrabold text-amber-700">
              <Trophy className="size-3.5" />
              Chúc mừng! Bạn đã thăng lên Cấp {lastReward.CapDo}!
            </p>
          )}
        </div>
      )}

      <div className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
        <p className="text-xs font-semibold text-slate-500">Tổng thời gian tập trung hôm nay</p>
        <p className="mt-0.5 text-2xl font-black text-slate-900">
          {minutesToday} <span className="text-sm font-bold text-slate-500">phút</span>
        </p>
      </div>
    </section>
  )
}
