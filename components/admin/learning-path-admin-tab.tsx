'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Headphones,
  Layers,
  Loader2,
  PenTool,
  RefreshCw,
  Settings2,
} from 'lucide-react'
import { AdminCurriculumModal } from '@/components/learning-path/admin-curriculum-modal'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

interface LearningLevelSummary {
  levelId: number
  levelCode: string
  badgeText: string
  badgeColor: string
  title: string
  topikLevel: string
  textbookName: string
  description: string
  skills?: string[]
  displayOrder?: number
  topicsCount: number
  lessonsCount: number
}

function getStageBadgeStyle(color: string) {
  switch (color) {
    case 'emerald':
      return 'bg-[#22C55E] text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'blue':
      return 'bg-[#3B82F6] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'cyan':
      return 'bg-[#06B6D4] text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'amber':
      return 'bg-[#F59E0B] text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'violet':
      return 'bg-[#8B5CF6] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'pink':
      return 'bg-[#EC4899] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'red':
      return 'bg-[#EF4444] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    default:
      return 'bg-[#2563EB] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
  }
}

function getSkillIcon(skill: string) {
  if (skill.includes('Từ vựng')) return BookOpen
  if (skill.includes('Nghe')) return Headphones
  if (skill.includes('viết')) return PenTool
  if (skill.includes('kiểm tra')) return ClipboardCheck
  return FileText
}

export function LearningPathAdminTab() {
  const router = useRouter()
  const { token } = useAuth()
  const [levels, setLevels] = useState<LearningLevelSummary[]>([])
  const [totalPublishedLessons, setTotalPublishedLessons] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const fetchCurriculum = useCallback(async () => {
    if (!token) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/learning-path', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setError(json.error || 'Không thể tải dữ liệu lộ trình học từ SQL Server.')
        return
      }
      setLevels(json.levels || [])
      setTotalPublishedLessons(
        json.overview?.TotalPublishedLessons ??
          (json.levels || []).reduce((sum: number, l: LearningLevelSummary) => sum + (l.lessonsCount || 0), 0),
      )
    } catch {
      setError('Không thể kết nối tới API /api/learning-path.')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    void fetchCurriculum()
  }, [fetchCurriculum])

  const totalTopics = levels.reduce((sum, l) => sum + (l.topicsCount || 0), 0)

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-[#7C3AED] text-white">
              <Layers className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-black text-slate-900">
                Quản lý Lộ trình học (7 Chặng · Chủ đề · Buổi học)
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchCurriculum()}
              disabled={loading}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-800 bg-white px-3.5 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw className={`size-4 ${loading ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              disabled={levels.length === 0}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-900 bg-[#7C3AED] px-4 text-xs font-bold text-white shadow-sm hover:bg-[#6D28D9] disabled:opacity-50"
            >
              <Settings2 className="size-4" />
              Mở trình biên tập Lộ trình & Bài học
            </button>
            <Link
              href="/learning-path"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <ExternalLink className="size-3.5" />
              Xem giao diện Học viên
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tổng số chặng</p>
            <p className="mt-1 text-2xl font-black text-slate-900">{levels.length} chặng</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tổng số chủ đề</p>
            <p className="mt-1 text-2xl font-black text-slate-900">{totalTopics} chủ đề</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Buổi học đã xuất bản</p>
            <p className="mt-1 text-2xl font-black text-emerald-700">{totalPublishedLessons} buổi</p>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-red-400 bg-red-50 p-4 text-sm font-semibold text-red-900">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center rounded-2xl border-[1.5px] border-slate-800 bg-white p-12 text-sm font-semibold text-slate-600">
          <Loader2 className="mr-2 size-5 animate-spin text-[#7C3AED]" />
          Đang tải danh sách 7 chặng học từ SQL Server...
        </div>
      ) : (
        <section aria-label="Danh sách 7 chặng lộ trình (Admin)" className="relative flex flex-col gap-6">
          {levels.map((lvl, idx) => {
            const isLast = idx === levels.length - 1
            const skillList =
              lvl.skills && lvl.skills.length > 0
                ? lvl.skills
                : lvl.badgeText === '한글'
                  ? ['Từ vựng', 'Nghe hiểu']
                  : ['Từ vựng', 'Ngữ pháp', 'Luyện đề', 'Ôn tập & kiểm tra']

            return (
              <div key={lvl.levelId} className="relative flex items-stretch gap-4 md:gap-6">
                {/* Cột trái: Biểu tượng chặng (한글, 1급..6급) + Đường nối dọc */}
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className={cn(
                      'flex size-14 shrink-0 items-center justify-center rounded-2xl text-base font-black transition-transform hover:scale-105 md:size-16 md:text-lg',
                      getStageBadgeStyle(lvl.badgeColor),
                    )}
                    title={`Quản lý chặng ${lvl.title}`}
                  >
                    {lvl.badgeText}
                  </button>
                  {!isLast && (
                    <div aria-hidden="true" className="my-1.5 w-1 flex-1 rounded-full bg-[#60A5FA]" />
                  )}
                </div>

                {/* Cột phải: Thẻ thông tin chặng giống hệt Học viên */}
                <div className="min-w-0 flex-1">
                  <div
                    onClick={() => setModalOpen(true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setModalOpen(true)
                      }
                    }}
                    className="cursor-pointer rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] transition-all hover:shadow-md md:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-extrabold text-slate-900 md:text-xl">
                            {lvl.title}
                          </h3>
                          <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2.5 py-0.5 text-xs font-bold text-amber-950">
                            {lvl.topikLevel}
                          </span>
                          {idx > 0 && lvl.textbookName && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400 bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                              <BookOpen className="size-3.5" aria-hidden="true" />
                              {lvl.textbookName}
                            </span>
                          )}
                          <span className="text-xs font-semibold text-slate-500">
                            {lvl.topicsCount} chủ đề · {lvl.lessonsCount} buổi
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600">
                          {lvl.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-800 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
                          Chỉnh sửa
                        </span>
                        <span
                          className="flex size-8 items-center justify-center rounded-lg border border-slate-800 bg-[#2563EB] text-white"
                          aria-hidden="true"
                        >
                          <ChevronRight className="size-4" />
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {skillList.map((skill) => {
                        const Icon = getSkillIcon(skill)
                        return (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                          >
                            <Icon className="size-3.5 text-slate-600" aria-hidden="true" />
                            <span>{skill}</span>
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </section>
      )}

      <AdminCurriculumModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        token={token}
        levels={levels}
        onRefreshCurriculum={fetchCurriculum}
        onPreviewLesson={() => {
          setModalOpen(false)
          router.push('/learning-path')
        }}
      />
    </div>
  )
}
