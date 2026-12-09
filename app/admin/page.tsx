'use client'

import { Suspense, useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Activity,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Mic,
  PenTool,
  Plus,
  RefreshCw,
  Save,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
} from 'lucide-react'
import { LearningPathAdminTab } from '@/components/admin/learning-path-admin-tab'
import { QuickActions } from '@/components/admin/quick-actions'
import { UsersTable, type AdminUserItem } from '@/components/admin/users-table'
import { FlashcardAdminView } from '@/components/flashcard/flashcard-admin-view'
import { AppShell } from '@/components/hango/app-shell'
import { TopikAdminView } from '@/components/topik/topik-admin-view'
import { useAuth } from '@/lib/auth-context'
import type { StudyActivityItem } from '@/lib/backend/user-store'
import { cn } from '@/lib/utils'

type AdminTab =
  | 'overview'
  | 'users'
  | 'learning-path'
  | 'flashcard'
  | 'topik'
  | 'ai'
  | 'settings'
  | 'import'

const ADMIN_TABS: Array<{ id: AdminTab; label: string; icon: typeof Users }> = [
  { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'users', label: 'Người dùng', icon: Users },
  { id: 'learning-path', label: 'Lộ trình', icon: Layers },
  { id: 'flashcard', label: 'Từ vựng & Flashcard', icon: BookOpen },
  { id: 'topik', label: 'Đề thi thử TOPIK', icon: FileText },
  { id: 'ai', label: 'AI & Luyện tập', icon: Sparkles },
  { id: 'settings', label: 'Cài đặt hệ thống', icon: Settings },
  { id: 'import', label: 'Import CSV / JSON', icon: Upload },
]

interface AdminStats {
  totalAccounts: number
  totalStudents: number
  totalAdmins: number
  activeAccounts: number
  lockedAccounts: number
  totalSystemXp: number
  totalSystemStudyMinutes: number
  totalSystemLearnedVocab: number
  totalTopikSubmissions: number
}

interface SystemSettingsState {
  pomodoroXp: number
  topikPlacementThreshold: number
  defaultMaxListenCount: number
  allowNewRegistrations: boolean
  aiRoleplayEnabled: boolean
}

const DEFAULT_SETTINGS: SystemSettingsState = {
  pomodoroXp: 100,
  topikPlacementThreshold: 70,
  defaultMaxListenCount: 2,
  allowNewRegistrations: true,
  aiRoleplayEnabled: true,
}

function AdminPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, profile, token, loading } = useAuth()
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [users, setUsers] = useState<AdminUserItem[]>([])
  const [topLearners, setTopLearners] = useState<AdminUserItem[]>([])
  const [recentActivities, setRecentActivities] = useState<
    Array<StudyActivityItem & { userName: string; userEmail: string; uid: string }>
  >([])
  const [contentCounts, setContentCounts] = useState({
    vocabWords: 0,
    vocabTopics: 0,
    topikExams: 0,
    topikActive: 0,
  })
  const [fetching, setFetching] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')

  // Cài đặt hệ thống
  const [sysSettings, setSysSettings] = useState<SystemSettingsState>(DEFAULT_SETTINGS)
  const [settingsSaved, setSettingsSaved] = useState(false)

  const isAuthenticated = Boolean(user || profile)
  const isAdmin = Boolean(profile && (profile.role === 'admin' || profile.isRootAdmin))
  const isRootAdmin = Boolean(profile?.isRootAdmin)

  // Đồng bộ tab từ URL (?tab=...) khi điều hướng từ Sidebar Admin hoặc Back/Forward
  const urlTab = searchParams.get('tab') as AdminTab | null
  useEffect(() => {
    if (urlTab && ADMIN_TABS.some((t) => t.id === urlTab)) {
      setActiveTab(urlTab)
    } else {
      setActiveTab('overview')
    }
  }, [urlTab])

  useEffect(() => {
    const onTabEvent = (e: Event) => {
      const tab = (e as CustomEvent<string>).detail as AdminTab | undefined
      if (tab && ADMIN_TABS.some((t) => t.id === tab)) {
        setActiveTab(tab)
      }
    }
    const onPopState = () => {
      if (typeof window === 'undefined') return
      const tabParam = new URLSearchParams(window.location.search).get('tab') as AdminTab | null
      if (tabParam && ADMIN_TABS.some((t) => t.id === tabParam)) {
        setActiveTab(tabParam)
      } else {
        setActiveTab('overview')
      }
    }
    window.addEventListener('hango-admin-tab-change', onTabEvent)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('hango-admin-tab-change', onTabEvent)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  // Đọc cài đặt hệ thống từ localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem('hango_system_settings')
      if (raw) setSysSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) })
    } catch {
      // ignore
    }
  }, [])

  const selectAdminTab = (tab: AdminTab) => {
    setActiveTab(tab)
    if (typeof window !== 'undefined') {
      const nextUrl = tab === 'overview' ? '/admin?tab=overview' : `/admin?tab=${tab}`
      window.history.replaceState(null, '', nextUrl)
      window.dispatchEvent(new Event('hango-admin-mode-change'))
      window.dispatchEvent(new CustomEvent('hango-admin-tab-change', { detail: tab }))
    }
  }

  const switchToStudentPreview = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('hango_admin_view_mode', 'student')
      window.dispatchEvent(new Event('hango-admin-mode-change'))
    }
    router.push('/')
  }

  const fetchAdminDashboard = useCallback(async () => {
    if (!token || !isAdmin) return
    setFetching(true)
    setApiError(null)
    try {
      const [usersRes, topikRes, vocabRes] = await Promise.all([
        fetch('/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/topik/exams?includeInactive=true', {
          headers: { Authorization: `Bearer ${token}` },
        }).catch(() => null),
        fetch('/api/flashcard/topics?includeInactive=true', {
          headers: { Authorization: `Bearer ${token}` },
        }).catch(() => null),
      ])

      const json = await usersRes.json()
      if (!usersRes.ok || !json.success) {
        setApiError(json.error || 'Không có quyền truy cập dữ liệu quản trị.')
        return
      }
      setStats(json.stats)
      setUsers(json.users || [])
      setTopLearners(json.topLearners || [])
      setRecentActivities(json.recentActivities || [])

      let topikExams = 0
      let topikActive = 0
      if (topikRes && topikRes.ok) {
        const tJson = await topikRes.json()
        const list = tJson.exams || []
        topikExams = list.length
        topikActive = list.filter((e: { isActive?: boolean }) => e.isActive !== false).length
      }

      let vocabTopics = 0
      let vocabWords = 0
      if (vocabRes && vocabRes.ok) {
        const vJson = await vocabRes.json()
        const topics = vJson.topics || []
        vocabTopics = topics.length
        vocabWords = topics.reduce(
          (acc: number, t: { totalWordsCount?: number; activeWordsCount?: number }) =>
            acc + (t.totalWordsCount ?? t.activeWordsCount ?? 0),
          0,
        )
      }
      setContentCounts({ vocabWords, vocabTopics, topikExams, topikActive })
    } catch {
      setApiError('Không thể kết nối tới API quản trị.')
    } finally {
      setFetching(false)
    }
  }, [isAdmin, token])

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace('/auth?notice=login_required&redirect=%2Fadmin')
      return
    }
    if (!loading && isAdmin && token) {
      void fetchAdminDashboard()
    }
  }, [loading, isAuthenticated, isAdmin, token, fetchAdminDashboard, router])

  if (loading) {
    return (
      <AppShell>
        <div className="flex min-h-screen items-center justify-center p-8 text-sm font-semibold text-slate-600">
          Đang kiểm tra xác thực và quyền Quản trị viên...
        </div>
      </AppShell>
    )
  }

  // Chặn hoàn toàn nếu chưa đăng nhập hoặc tài khoản có Role = 'student'
  if (!profile || !isAdmin) {
    return (
      <AppShell>
        <div className="flex min-h-screen flex-col items-center justify-center p-4">
          <section className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border-[1.5px] border-slate-800 bg-white p-8 text-center shadow-[0_2px_0_rgba(15,23,42,0.06)]">
            <span className="flex size-16 items-center justify-center rounded-2xl border-2 border-slate-900 bg-red-500 text-white">
              <ShieldAlert className="size-8" aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-2xl font-black text-slate-900">403 — Truy cập bị từ chối</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {profile ? (
                <>
                  Tài khoản <strong>{profile.email}</strong> hiện có vai trò{' '}
                  <strong>Học viên (Student)</strong>. Trang Quản trị và các API quản lý chỉ dành riêng cho{' '}
                  <strong>Quản trị viên (Admin)</strong>.
                </>
              ) : (
                <>Vui lòng đăng nhập hoặc đăng ký tài khoản để tiếp tục.</>
              )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-800 bg-white px-5 text-sm font-bold text-slate-800 hover:bg-slate-50"
              >
                Về Trang chủ
              </Link>
              <Link
                href="/auth"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-900 bg-[#2563EB] px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-600"
              >
                Đăng nhập tài khoản khác
              </Link>
            </div>
          </section>
        </div>
      </AppShell>
    )
  }

  const systemKpis = [
    {
      label: 'Tổng người dùng',
      value: String(stats?.totalAccounts ?? users.length),
      unit: 'tài khoản',
      note: `${stats?.totalStudents ?? 0} Học viên · ${stats?.totalAdmins ?? 1} Admin`,
      icon: Users,
      iconBg: 'border-slate-200 bg-slate-100 text-slate-700',
    },
    {
      label: 'Từ vựng & Flashcard',
      value: contentCounts.vocabWords > 0 ? contentCounts.vocabWords.toLocaleString('vi-VN') : '5.600+',
      unit: 'từ vựng',
      note: `${contentCounts.vocabTopics > 0 ? contentCounts.vocabTopics : 16} chủ đề đang quản lý`,
      icon: BookOpen,
      iconBg: 'border-slate-200 bg-slate-100 text-slate-700',
    },
    {
      label: 'Tổng đề thi TOPIK',
      value: String(contentCounts.topikExams || 24),
      unit: 'đề thi',
      note: `${contentCounts.topikActive || 24} đề đang mở cho học viên`,
      icon: FileText,
      iconBg: 'border-slate-200 bg-slate-100 text-slate-700',
    },
    {
      label: 'Hoạt động hệ thống',
      value: `${stats?.activeAccounts ?? 0}/${stats?.totalAccounts ?? users.length}`,
      unit: 'hoạt động',
      note: `${stats?.totalTopikSubmissions ?? 0} lượt thi · ${stats?.lockedAccounts ?? 0} bị khóa`,
      icon: Activity,
      iconBg: 'border-slate-200 bg-slate-100 text-slate-700',
    },
  ]

  const quickModules: Array<{
    tab: AdminTab
    title: string
    desc: string
    badge: string
    icon: typeof Users
    iconBg: string
  }> = [
    {
      tab: 'users',
      title: 'Quản lý Người dùng',
      desc: 'Xem danh sách tài khoản, phân quyền Admin/Student, khóa hoặc mở khóa tài khoản.',
      badge: `${stats?.totalAccounts ?? users.length} tài khoản`,
      icon: Users,
      iconBg: 'border-violet-200 bg-violet-50 text-[#6D28D9]',
    },
    {
      tab: 'learning-path',
      title: 'Lộ trình',
      desc: 'Quản lý giáo trình từ Hangeul đến TOPIK 6급, chỉnh sửa lý thuyết, buổi học & bài test.',
      badge: '7 Chặng · 335 buổi',
      icon: Layers,
      iconBg: 'border-violet-200 bg-violet-50 text-[#6D28D9]',
    },
    {
      tab: 'flashcard',
      title: 'Từ vựng & Flashcard',
      desc: 'Thêm chủ đề, quản lý thẻ từ vựng, phiên âm và dữ liệu ôn tập SRS.',
      badge: `${contentCounts.vocabTopics || 16} chủ đề`,
      icon: BookOpen,
      iconBg: 'border-violet-200 bg-violet-50 text-[#6D28D9]',
    },
    {
      tab: 'topik',
      title: 'Đề thi thử TOPIK',
      desc: 'Quản lý đề Nghe, Đọc, Viết TOPIK I & II, thời gian làm bài, đáp án & import JSON.',
      badge: `${contentCounts.topikExams || 24} đề chính thức`,
      icon: FileText,
      iconBg: 'border-violet-200 bg-violet-50 text-[#6D28D9]',
    },
    {
      tab: 'ai',
      title: 'AI & Luyện tập',
      desc: 'Quản lý 4 tình huống AI Hội thoại, tiêu chí chấm phát âm & mẫu luyện viết ô ly.',
      badge: '3 phân hệ AI',
      icon: Sparkles,
      iconBg: 'border-violet-200 bg-violet-50 text-[#6D28D9]',
    },
    {
      tab: 'settings',
      title: 'Cài đặt hệ thống',
      desc: 'Cấu hình XP Pomodoro, ngưỡng mở khóa lộ trình TOPIK (70%) và lượt nghe tối đa.',
      badge: 'Cấu hình chung',
      icon: Settings,
      iconBg: 'border-violet-200 bg-violet-50 text-[#6D28D9]',
    },
  ]

  const saveSettings = (e: React.FormEvent) => {
    e.preventDefault()
    if (typeof window !== 'undefined') {
      localStorage.setItem('hango_system_settings', JSON.stringify(sysSettings))
    }
    setSettingsSaved(true)
    setTimeout(() => setSettingsSaved(false), 2500)
  }

  return (
    <AppShell>
      <div className="min-h-screen w-full px-3 py-6 text-slate-900 md:px-8">
        <main id="admin-overview" className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          {/* Header Quản trị viên với lối tắt thao tác nhanh */}
          <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="/images/mascot/hango-cheer.png"
                  alt="Linh vật HANGO"
                  className="h-24 w-auto shrink-0 object-contain drop-shadow-sm"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                      Tổng quan quản trị hệ thống HANGO
                    </h1>
                    <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2.5 py-0.5 text-xs font-bold text-amber-950">
                      {`Admin (${profile.email})`}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-3xl text-sm font-normal leading-relaxed text-slate-600">
                    Khu vực điều hành tập trung: quản lý người dùng, giáo trình 7 chặng, kho từ vựng Flashcard, đề thi TOPIK và cấu hình hệ thống.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={switchToStudentPreview}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-[#FEF08A]/85 px-3.5 text-xs font-bold text-amber-950 shadow-[0_2px_0_rgba(15,23,42,0.08)] transition hover:bg-[#FEF08A]"
                >
                  <Eye className="size-4" strokeWidth={1.75} />
                  <span>Xem như học viên</span>
                </button>
                <button
                  type="button"
                  onClick={() => void fetchAdminDashboard()}
                  disabled={fetching}
                  aria-label="Làm mới dữ liệu"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-white px-3 text-xs font-bold text-slate-800 shadow-[0_2px_0_rgba(15,23,42,0.08)] transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw className={`size-4 ${fetching ? 'animate-spin' : ''}`} strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </section>

          {apiError && (activeTab === 'overview' || activeTab === 'users') && (
            <div className="rounded-xl border border-red-500 bg-red-50 p-4 text-sm font-semibold text-red-900">
              {apiError}
            </div>
          )}

          {/* TAB 1: TỔNG QUAN QUẢN TRỊ */}
          {activeTab === 'overview' && (
            <>
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {systemKpis.map(({ label, value, unit, note, icon: Icon, iconBg }) => (
                  <li
                    key={label}
                    className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {label}
                      </span>
                      <span
                        className={`flex size-9 items-center justify-center rounded-xl border-[1.5px] border-slate-800 ${iconBg}`}
                      >
                        <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-3 text-3xl font-black tracking-tight text-slate-900">
                      {value}{' '}
                      <span className="text-sm font-semibold text-slate-500">{unit}</span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-700">{note}</p>
                  </li>
                ))}
              </ul>

              {/* Truy cập nhanh các phân hệ quản lý chính */}
              <section aria-label="Phân hệ quản lý nhanh">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Truy cập nhanh phân hệ quản trị
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {quickModules.map(({ tab, title, desc, badge, icon: Icon, iconBg }) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => selectAdminTab(tab)}
                      className="group flex flex-col justify-between rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 text-left shadow-[0_2px_0_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex size-10 items-center justify-center rounded-xl border-[1.5px] border-slate-800 ${iconBg}`}
                          >
                            <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <span className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                            {badge}
                          </span>
                        </div>
                        <h3 className="mt-3.5 text-base font-bold text-slate-900 group-hover:text-[#6D28D9]">
                          {title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9]">
                        <span>Mở phân hệ</span>
                        <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <QuickActions topLearners={topLearners} recentActivities={recentActivities} />
            </>
          )}

          {/* TAB 2: QUẢN LÝ NGƯỜI DÙNG */}
          {activeTab === 'users' && (
            <div className="grid items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_360px]">
              <UsersTable
                users={users}
                actorIsRootAdmin={isRootAdmin}
                actorUid={profile.uid}
                token={token}
                onRefresh={fetchAdminDashboard}
              />
              <QuickActions topLearners={topLearners} recentActivities={recentActivities} />
            </div>
          )}

          {/* TAB 3: LỘ TRÌNH 7 CHẶNG */}
          {activeTab === 'learning-path' && <LearningPathAdminTab />}

          {/* TAB 4: TỪ VỰNG & FLASHCARD */}
          {activeTab === 'flashcard' && <FlashcardAdminView />}

          {/* TAB 5: ĐỀ THI THỬ TOPIK */}
          {activeTab === 'topik' && (
            <TopikAdminView
              onTryExamAsStudent={() => {
                if (typeof window !== 'undefined') {
                  localStorage.setItem('hango_admin_view_mode', 'student')
                  window.dispatchEvent(new Event('hango-admin-mode-change'))
                }
                router.push('/topik')
              }}
            />
          )}

          {/* TAB 6: QUẢN LÝ AI & LUYỆN TẬP */}
          {activeTab === 'ai' && (
            <section className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-violet-50 text-[#6D28D9]">
                    <MessageSquare className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Đang bật · 4 tình huống
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">AI Hội thoại nhập vai</h3>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                  <li>• Nhà hàng Hàn Quốc (gọi món, thanh toán)</li>
                  <li>• Sân bay Incheon (check-in, hành lý)</li>
                  <li>• Cửa hàng Mua sắm (chọn size, mặc cả)</li>
                  <li>• Bệnh viện &amp; Hiệu thuốc (mô tả triệu chứng)</li>
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      localStorage.setItem('hango_admin_view_mode', 'student')
                      window.dispatchEvent(new Event('hango-admin-mode-change'))
                    }
                    router.push('/ai')
                  }}
                  className="mt-4 inline-flex h-9 items-center rounded-xl border-[1.5px] border-slate-800 bg-[#7C3AED] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                >
                  Kiểm tra giao diện AI Chat →
                </button>
              </div>

              <div className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-violet-50 text-[#6D28D9]">
                    <Mic className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Web Speech + Mic
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">Tiêu chí chấm Phát âm</h3>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                  <li>• 5 nhóm chủ đề: Chào hỏi, Đời sống, Ăn uống, Mua sắm, Học tập</li>
                  <li>• So khớp từng âm tiết Hangul &amp; độ chính xác %</li>
                  <li>• Nghe lại giọng mẫu tốc độ chậm (0.85x) &amp; chuẩn (1.0x)</li>
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      localStorage.setItem('hango_admin_view_mode', 'student')
                      window.dispatchEvent(new Event('hango-admin-mode-change'))
                    }
                    router.push('/ai?tab=pronounce')
                  }}
                  className="mt-4 inline-flex h-9 items-center rounded-xl border-[1.5px] border-slate-800 bg-[#7C3AED] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                >
                  Kiểm tra Phát âm →
                </button>
              </div>

              <div className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-violet-50 text-[#6D28D9]">
                    <PenTool className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    64 lớp Hangeul
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">Mẫu Luyện viết ô ly</h3>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                  <li>• Bộ dữ liệu 64 lớp ký tự trong SQL Server (HangoDatasetDB)</li>
                  <li>• Bảng viết ô ly + nét mẫu + chấm điểm độ cân đối</li>
                  <li>• Đồng bộ trực tiếp với Chặng 1 (Hangeul) trong Lộ trình</li>
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      localStorage.setItem('hango_admin_view_mode', 'student')
                      window.dispatchEvent(new Event('hango-admin-mode-change'))
                    }
                    router.push('/ai?tab=handwriting')
                  }}
                  className="mt-4 inline-flex h-9 items-center rounded-xl border-[1.5px] border-slate-800 bg-[#7C3AED] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                >
                  Kiểm tra Luyện viết →
                </button>
              </div>
            </section>
          )}

          {/* TAB 7: CÀI ĐẶT HỆ THỐNG */}
          {activeTab === 'settings' && (
            <form
              onSubmit={saveSettings}
              className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-lg font-black text-slate-900">Cài đặt hệ thống HANGO</h2>
                  <p className="text-xs text-slate-600">
                    Thiết lập các thông số vận hành cho Pomodoro, thi thử TOPIK và mở khóa Lộ trình.
                  </p>
                </div>
                {settingsSaved && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400 bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-emerald-900">
                    <CheckCircle2 className="size-4" />
                    Đã lưu cấu hình
                  </span>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                <label className="block">
                  <span className="text-xs font-bold text-slate-700">XP mỗi phiên Pomodoro (25p)</span>
                  <input
                    type="number"
                    min={10}
                    max={500}
                    value={sysSettings.pomodoroXp}
                    onChange={(e) =>
                      setSysSettings((prev) => ({ ...prev, pomodoroXp: Number(e.target.value) || 100 }))
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-900 focus:border-[#2563EB] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-slate-700">Ngưỡng đạt TOPIK I → TOPIK II (%)</span>
                  <input
                    type="number"
                    min={50}
                    max={95}
                    value={sysSettings.topikPlacementThreshold}
                    onChange={(e) =>
                      setSysSettings((prev) => ({
                        ...prev,
                        topikPlacementThreshold: Number(e.target.value) || 70,
                      }))
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-900 focus:border-[#2563EB] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-slate-700">Số lượt nghe tối đa/câu TOPIK</span>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={sysSettings.defaultMaxListenCount}
                    onChange={(e) =>
                      setSysSettings((prev) => ({
                        ...prev,
                        defaultMaxListenCount: Number(e.target.value) || 2,
                      }))
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-900 focus:border-[#2563EB] focus:outline-none"
                  />
                </label>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Cho phép đăng ký học viên mới</p>
                    <p className="text-[11px] text-slate-500">Mở cổng đăng ký tài khoản tại trang /auth</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={sysSettings.allowNewRegistrations}
                    onChange={(e) =>
                      setSysSettings((prev) => ({ ...prev, allowNewRegistrations: e.target.checked }))
                    }
                    className="size-4 accent-[#2563EB]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Bật AI Hội thoại &amp; Phát âm</p>
                    <p className="text-[11px] text-slate-500">Cho phép học viên sử dụng AI Studio trên /ai</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={sysSettings.aiRoleplayEnabled}
                    onChange={(e) =>
                      setSysSettings((prev) => ({ ...prev, aiRoleplayEnabled: e.target.checked }))
                    }
                    className="size-4 accent-[#2563EB]"
                  />
                </label>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-5 text-xs font-bold text-white shadow-sm hover:bg-blue-600"
                >
                  <Save className="size-4" />
                  <span>Lưu cài đặt hệ thống</span>
                </button>
              </div>
            </form>
          )}

        </main>
      </div>
    </AppShell>
  )
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#EEF5FB] p-8 text-sm font-semibold text-slate-600">
          Đang tải khu vực Quản trị HANGO...
        </div>
      }
    >
      <AdminPageContent />
    </Suspense>
  )
}
