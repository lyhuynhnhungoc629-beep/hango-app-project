'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  RefreshCw,
  Settings2,
  Sparkles,
} from 'lucide-react'
import { AdminCurriculumModal } from '@/components/learning-path/admin-curriculum-modal'
import { useAuth } from '@/lib/auth-context'

interface LearningLevelSummary {
  levelId: number
  levelCode: string
  badgeText: string
  badgeColor: string
  title: string
  topikLevel: string
  textbookName: string
  description: string
  topicsCount: number
  lessonsCount: number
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
          <div className="flex items-start gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-[#7C3AED] text-white">
              <Layers className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-black text-slate-900">
                Quản lý Lộ trình học (7 Chặng · Chủ đề · Buổi học)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Quản trị cấu trúc 7 chặng học trong SQL Server (`HangoDatasetDB`): thêm/sửa/xóa chủ đề, buổi học, từ vựng, ngữ pháp, câu hỏi trắc nghiệm và điều kiện mở khóa (điểm đạt 80%).
              </p>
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
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {levels.map((lvl) => (
            <article
              key={lvl.levelId}
              className="flex flex-col justify-between rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-violet-100 px-2.5 py-0.5 text-xs font-black text-violet-900">
                    <Sparkles className="size-3.5" />
                    {lvl.badgeText}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {lvl.topikLevel}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-black text-slate-900">{lvl.title}</h3>
                <p className="mt-1 text-xs font-semibold text-slate-500">{lvl.textbookName}</p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">{lvl.description}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs">
                <div className="flex items-center gap-3 font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="size-3.5 text-[#7C3AED]" />
                    {lvl.topicsCount} chủ đề
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="size-3.5 text-emerald-600" />
                    {lvl.lessonsCount} buổi
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="font-bold text-[#2563EB] hover:underline"
                >
                  Chỉnh sửa →
                </button>
              </div>
            </article>
          ))}
        </div>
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
