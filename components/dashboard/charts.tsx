'use client'

import Link from 'next/link'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type {
  StudyActivityItem,
  TopikExamResultItem,
  UserLearningProgress,
} from '@/lib/backend/user-store'

const axis = { stroke: '#475569', fontSize: 12, tickLine: false, axisLine: false }
const tooltipStyle = {
  contentStyle: {
    background: '#ffffff',
    border: '1.5px solid #1E293B',
    borderRadius: 12,
    color: '#0F172A',
    boxShadow: '0 4px 12px rgba(15,23,42,0.1)',
  },
  labelStyle: { color: '#475569', fontWeight: 700 },
}

const DAY_LABELS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

interface WeeklyStudyChartProps {
  pomodoroSessions?: UserLearningProgress['pomodoroSessions']
  topikResults?: TopikExamResultItem[]
  studyHistory?: StudyActivityItem[]
  totalStudyMinutes?: number
}

export function WeeklyStudyChart({
  pomodoroSessions = [],
  topikResults = [],
  studyHistory = [],
  totalStudyMinutes = 0,
}: WeeklyStudyChartProps) {
  // Gom thời gian học thực tế trong 7 ngày gần nhất (theo ngày cục bộ)
  const days: Array<{ key: string; day: string; minutes: number }> = []
  const now = new Date()
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    days.push({ key, day: DAY_LABELS[d.getDay()], minutes: 0 })
  }

  const dayMap = new Map(days.map((d) => [d.key, d]))

  const addMinutes = (iso: string | undefined, mins: number) => {
    if (!iso || mins <= 0) return
    const key = iso.slice(0, 10)
    const bucket = dayMap.get(key)
    if (bucket) bucket.minutes += mins
  }

  for (const s of pomodoroSessions) {
    addMinutes(s.NgayHoc || s.createdAt, s.durationMinutes || 25)
  }
  for (const t of topikResults) {
    addMinutes(t.submittedAt, Math.max(1, Math.round((t.durationSeconds || 0) / 60)))
  }
  // Cộng thêm ước tính ~2 phút cho các hoạt động SRS / luyện viết trong tuần
  for (const act of studyHistory) {
    if (act.type === 'srs' || act.type === 'handwriting') {
      addMinutes(act.timestamp, 2)
    }
  }

  const weeklyTotalMinutes = days.reduce((acc, d) => acc + d.minutes, 0)
  // Nếu chưa có lịch sử chi tiết theo ngày nhưng hồ sơ có totalStudyMinutes > 0, gắn vào hôm nay
  if (weeklyTotalMinutes === 0 && totalStudyMinutes > 0 && days.length > 0) {
    days[days.length - 1].minutes = totalStudyMinutes
  }

  const chartData = days.map((d) => ({
    day: d.day,
    minutes: Math.round(d.minutes),
    hours: Number((d.minutes / 60).toFixed(2)),
  }))

  const sumMinutes = chartData.reduce((acc, d) => acc + d.minutes, 0)
  const badgeText =
    sumMinutes >= 60 ? `${(sumMinutes / 60).toFixed(1)} giờ` : `${sumMinutes} phút`

  return (
    <section
      aria-labelledby="weekly-title"
      className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
    >
      <div className="flex items-center justify-between">
        <h2 id="weekly-title" className="text-base font-extrabold text-slate-900">
          Thời gian học 7 ngày qua
        </h2>
        <span className="rounded-md border border-emerald-400 bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-emerald-900">
          {badgeText}
        </span>
      </div>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ left: -12, right: 8, top: 8 }}>
            <defs>
              <linearGradient id="studyFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="day" {...axis} />
            <YAxis {...axis} unit="p" allowDecimals={false} />
            <Tooltip
              {...tooltipStyle}
              formatter={(v) => [`${v} phút`, 'Thời gian học']}
            />
            <Area
              type="monotone"
              dataKey="minutes"
              stroke="#2563EB"
              strokeWidth={3}
              fill="url(#studyFill)"
              dot={{ r: 4, fill: '#2563EB', strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

interface TestScoresChartProps {
  topikResults?: TopikExamResultItem[]
}

export function TestScoresChart({ topikResults = [] }: TestScoresChartProps) {
  const recent = [...topikResults]
    .slice(0, 6)
    .reverse()
    .map((r, idx) => {
      const maxS = r.maxScore || 200
      const pct = Math.round((r.score / Math.max(1, maxS)) * 100)
      return {
        test: `Lần ${idx + 1}`,
        scorePct: pct,
        rawScore: r.score,
        maxScore: maxS,
        examTitle: r.examTitle,
      }
    })

  const avgPct =
    recent.length > 0
      ? Math.round(recent.reduce((a, s) => a + s.scorePct, 0) / recent.length)
      : 0

  return (
    <section
      aria-labelledby="scores-title"
      className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
    >
      <div className="flex items-center justify-between">
        <h2 id="scores-title" className="text-base font-extrabold text-slate-900">
          Điểm thi thử TOPIK gần đây
        </h2>
        <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2.5 py-0.5 text-xs font-bold text-amber-950">
          {recent.length > 0 ? `TB: ${avgPct}%` : 'Chưa có bài thi'}
        </span>
      </div>

      {recent.length === 0 ? (
        <div className="mt-6 flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center">
          <p className="text-sm font-bold text-slate-700">Bạn chưa nộp đề thi thử TOPIK nào</p>
          <p className="mt-1 text-xs text-slate-500">
            Hoàn thành đề thi thử để theo dõi tiến độ điểm số TOPIK I &amp; II tại đây.
          </p>
          <Link
            href="/topik"
            className="mt-4 inline-flex items-center rounded-xl border border-slate-900 bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-blue-600"
          >
            Làm đề thi thử ngay →
          </Link>
        </div>
      ) : (
        <div className="mt-6 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={recent} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="test" {...axis} />
              <YAxis {...axis} domain={[0, 100]} unit="%" />
              <Tooltip
                {...tooltipStyle}
                cursor={{ fill: 'rgba(37,99,235,0.06)' }}
                formatter={(value, _name, item) => {
                  const p = item?.payload as { rawScore?: number; maxScore?: number } | undefined
                  return [
                    `${value}% (${p?.rawScore ?? 0}/${p?.maxScore ?? 200}đ)`,
                    'Điểm đạt được',
                  ]
                }}
              />
              <ReferenceLine
                y={avgPct}
                stroke="#F59E0B"
                strokeDasharray="6 4"
                label={{ value: 'TB', fill: '#B45309', fontSize: 12, position: 'right' }}
              />
              <Bar dataKey="scorePct" fill="url(#barFill)" radius={[8, 8, 0, 0]} maxBarSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}
