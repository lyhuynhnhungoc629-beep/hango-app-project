'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  Home,
  Layers,
  LayoutDashboard,
  Lock,
  LogIn,
  LogOut,
  MessageSquare,
  Mic,
  PenTool,
  Settings,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Users,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { BackButton } from '@/components/hango/back-button'
import { cn } from '@/lib/utils'

export const GUEST_LOGIN_REQUIRED_MESSAGE =
  'Vui lòng đăng nhập hoặc đăng ký tài khoản học viên để sử dụng chức năng này'

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, profile, loading } = useAuth()
  const isAuthenticated = Boolean(user || profile)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      const target = pathname && pathname !== '/' ? pathname : '/dashboard'
      router.replace(`/auth?notice=login_required&redirect=${encodeURIComponent(target)}`)
    }
  }, [loading, isAuthenticated, pathname, router])

  if (loading) {
    return (
      <div className="relative flex min-h-screen bg-[#EEF5FB] text-slate-900">
        {/* Skeleton Sidebar */}
        <aside className="hidden w-20 shrink-0 border-r-[1.5px] border-slate-300 bg-white/90 p-4 md:flex md:flex-col lg:w-64">
          <div className="flex items-center gap-3">
            <div className="size-10 animate-pulse rounded-2xl bg-violet-200" />
            <div className="hidden flex-1 space-y-2 lg:block">
              <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
              <div className="h-2.5 w-16 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-8 space-y-2.5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-10 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        </aside>

        {/* Skeleton Main Workspace */}
        <div className="flex-1 p-4 md:p-8">
          <div className="mx-auto max-w-6xl space-y-6">
            <div className="h-32 animate-pulse rounded-2xl border-[1.5px] border-slate-200 bg-white/80 p-6">
              <div className="h-6 w-64 rounded-lg bg-slate-200" />
              <div className="mt-3 h-4 w-96 max-w-full rounded bg-slate-100" />
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {[1, 2, 3].map((card) => (
                <div
                  key={card}
                  className="h-80 animate-pulse rounded-2xl border-[1.5px] border-slate-200 bg-white/80 p-6"
                >
                  <div className="h-5 w-36 rounded bg-slate-200" />
                  <div className="mt-6 h-40 rounded-xl bg-slate-100" />
                  <div className="mt-5 h-10 rounded-xl bg-slate-200/80" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Branded HANGO Spinner Overlay */}
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="flex flex-col items-center gap-3 rounded-2xl border-[1.5px] border-slate-800 bg-white/95 px-7 py-5 shadow-xl backdrop-blur-sm">
            <div className="relative flex size-14 items-center justify-center">
              <span
                className="absolute inset-0 animate-spin rounded-full border-[3px] border-violet-200 border-t-[#7C3AED]"
                aria-hidden="true"
              />
              <span
                style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
                className="flex size-10 items-center justify-center rounded-xl text-lg font-black shadow-sm"
              >
                H
              </span>
            </div>
            <div className="text-center">
              <p className="text-sm font-black tracking-tight text-slate-900">HANGO</p>
              <p className="mt-0.5 text-xs font-semibold text-slate-500">
                Đang đồng bộ không gian học tập...
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    const target = pathname && pathname !== '/' ? pathname : '/dashboard'
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#EEF5FB] p-4">
        <section
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center rounded-2xl border-[1.5px] border-slate-800 bg-white p-8 text-center shadow-xl"
        >
          <span className="flex size-14 items-center justify-center rounded-2xl border-[1.5px] border-slate-800 bg-violet-100 text-[#7C3AED]">
            <Lock className="size-7" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-lg font-black text-slate-900">Yêu cầu đăng nhập</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {GUEST_LOGIN_REQUIRED_MESSAGE}
          </p>
          <Link
            href={`/auth?notice=login_required&redirect=${encodeURIComponent(target)}`}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-xl border border-slate-900 bg-[#7C3AED] px-6 text-sm font-bold text-white shadow-[0_2px_0_rgba(15,23,42,0.12)] hover:bg-[#6D28D9]"
          >
            Đi tới trang Đăng nhập / Đăng ký
          </Link>
        </section>
      </div>
    )
  }

  return <>{children}</>
}

interface NavItem {
  href: string
  label: string
  icon: typeof Home
  children?: Array<{ href: string; label: string; icon: typeof Home }>
}

const studentNav: NavItem[] = [
  { href: '/', label: 'Trang chủ', icon: Home },
  { href: '/learning-path', label: 'Lộ trình', icon: Layers },
  { href: '/flashcard', label: 'Flashcard', icon: BookOpen },
  { href: '/topik', label: 'Thi thử TOPIK', icon: FileText },
  {
    href: '/ai',
    label: 'Luyện tập AI',
    icon: Sparkles,
    children: [
      { href: '/ai', label: 'AI Chat', icon: MessageSquare },
      { href: '/ai?tab=pronounce', label: 'Phát âm', icon: Mic },
      { href: '/ai?tab=handwriting', label: 'Luyện viết', icon: PenTool },
    ],
  },
  { href: '/study-room', label: 'Phòng học', icon: Timer },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leaderboard', label: 'Bảng xếp hạng', icon: Trophy },
  { href: '/settings', label: 'Cài đặt', icon: Settings },
]

const adminNav: NavItem[] = [
  { href: '/admin?tab=overview', label: 'Tổng quan', icon: LayoutDashboard },
  { href: '/admin?tab=users', label: 'Người dùng', icon: Users },
  { href: '/admin?tab=learning-path', label: 'Lộ trình', icon: Layers },
  { href: '/admin?tab=flashcard', label: 'Từ vựng & Flashcard', icon: BookOpen },
  { href: '/admin?tab=topik', label: 'Đề thi thử TOPIK', icon: FileText },
  { href: '/admin?tab=ai', label: 'AI & Luyện tập', icon: Sparkles },
  { href: '/admin?tab=settings', label: 'Cài đặt hệ thống', icon: Settings },
]

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return name.slice(0, 2).toUpperCase() || 'HG'
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, profile, lockedMessage, logout } = useAuth()
  const [currentSearch, setCurrentSearch] = useState('')
  const [adminViewMode, setAdminViewMode] = useState<'admin' | 'student'>('admin')
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [aiMenuOpen, setAiMenuOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)

  const toggleAiMenu = () => {
    setAiMenuOpen((prev) => {
      const next = !prev
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('hango_ai_menu_open', next ? '1' : '0')
        } catch {
          // ignore
        }
      }
      return next
    })
  }

  useEffect(() => {
    setShowProfileMenu(false)
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('hango_ai_menu_open')
      if (saved === null) {
        setAiMenuOpen(pathname.startsWith('/ai'))
      } else {
        setAiMenuOpen(saved === '1')
      }
    }
  }, [pathname])

  useEffect(() => {
    if (!showProfileMenu) return
    const handleOutside = (e: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowProfileMenu(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [showProfileMenu])

  useEffect(() => {
    const syncUrlAndMode = () => {
      if (typeof window === 'undefined') return
      setCurrentSearch(window.location.search || '')
      const stored = localStorage.getItem('hango_admin_view_mode')
      setAdminViewMode(stored === 'student' ? 'student' : 'admin')
    }
    syncUrlAndMode()
    window.addEventListener('hango-admin-mode-change', syncUrlAndMode)
    window.addEventListener('popstate', syncUrlAndMode)
    return () => {
      window.removeEventListener('hango-admin-mode-change', syncUrlAndMode)
      window.removeEventListener('popstate', syncUrlAndMode)
    }
  }, [pathname])

  const isAuthenticated = Boolean(user || profile)
  const isAdmin = Boolean(profile?.role === 'admin' || profile?.isRootAdmin)
  const showAdminSidebar = isAdmin && (pathname.startsWith('/admin') || adminViewMode === 'admin')
  const nav = showAdminSidebar ? adminNav : studentNav

  const switchAdminViewMode = (mode: 'admin' | 'student') => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('hango_admin_view_mode', mode)
      window.dispatchEvent(new Event('hango-admin-mode-change'))
    }
    setAdminViewMode(mode)
    if (mode === 'student') {
      router.push(pathname.startsWith('/admin') ? '/' : pathname)
    } else {
      router.push('/admin?tab=overview')
    }
  }

  const displayName = profile?.displayName || user?.displayName || 'Khách'
  const level = profile?.level ?? 1
  const xp = profile?.xp ?? 0
  const finalDisplayName = isAdmin ? 'Quản trị viên' : displayName
  const finalSubtitle = isAdmin
    ? (profile?.email || user?.email || 'admin@gmail.com')
    : `Cấp ${level} · ${xp.toLocaleString('vi-VN')} XP`
  const finalInitials = getInitials(finalDisplayName)

  const handleLogout = async () => {
    await logout()
    router.replace('/auth')
  }

  const isNavActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/admin')) {
      if (!pathname.startsWith('/admin')) return false
      const params = new URLSearchParams(currentSearch)
      const activeTab = params.get('tab') || 'overview'
      const targetParams = new URLSearchParams(href.includes('?') ? href.slice(href.indexOf('?')) : '')
      const targetTab = targetParams.get('tab') || 'overview'
      return activeTab === targetTab
    }
    if (href.startsWith('/ai')) {
      if (pathname !== '/ai') return false
      const params = new URLSearchParams(currentSearch)
      const activeTab = params.get('tab')
      if (href === '/ai?tab=pronounce') return activeTab === 'pronounce'
      if (href === '/ai?tab=handwriting') return activeTab === 'handwriting'
      return !activeTab || activeTab === 'chat'
    }
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const renderSidebar = () => (
    <aside className="sticky top-0 hidden h-screen w-20 shrink-0 flex-col items-center border-r-[1.5px] border-slate-800 bg-white py-5 text-slate-800 shadow-[2px_0_0_rgba(15,23,42,0.04)] md:flex lg:w-60 lg:items-stretch lg:px-4">
      <Link
        href={showAdminSidebar ? '/admin?tab=overview' : '/'}
        className="flex items-center justify-center gap-2.5 rounded-xl px-1.5 py-1 transition-transform hover:scale-[1.02] active:scale-[0.98] lg:justify-start"
        aria-label={showAdminSidebar ? 'HANGO Quản trị' : 'HANGO trang chủ'}
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-gradient-to-br from-violet-600 to-indigo-600 text-base font-black text-white shadow-[0_2px_0_rgba(15,23,42,0.1)]">
          H
        </span>
        <span className="hidden flex-col lg:flex">
          <span className="text-xl font-black tracking-tight text-slate-900 leading-none">
            HAN<span className="text-[#7C3AED]">GO</span>
          </span>
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mt-1">
            {showAdminSidebar ? 'Quản trị hệ thống' : 'Học tiếng Hàn'}
          </span>
        </span>
      </Link>
      <nav aria-label="Ứng dụng" className="mt-7 flex flex-1 flex-col gap-1.5 overflow-y-auto pr-0.5">
        {nav.map((item) => {
          const { href, label, icon: Icon, children } = item
          if (children && children.length > 0) {
            const hasActiveChild = children.some((c) => isNavActive(c.href))
            return (
              <div key={label} className="flex flex-col">
                <button
                  type="button"
                  onClick={toggleAiMenu}
                  aria-expanded={aiMenuOpen}
                  title={label}
                  className={cn(
                    'group flex size-12 items-center justify-center gap-3 rounded-xl font-semibold transition-all duration-150 lg:h-11 lg:w-full lg:justify-start lg:px-3',
                    hasActiveChild && !aiMenuOpen
                      ? 'border-[1.5px] border-slate-800 bg-violet-50 font-bold text-[#6D28D9]'
                      : 'border border-transparent text-slate-700 hover:border-slate-300 hover:bg-slate-100/90 hover:text-slate-900',
                  )}
                >
                  <Icon
                    strokeWidth={1.75}
                    className={cn(
                      'size-5 shrink-0 transition-transform duration-150 group-hover:scale-105',
                      hasActiveChild ? 'text-[#7C3AED]' : 'text-slate-500 group-hover:text-slate-900',
                    )}
                    aria-hidden="true"
                  />
                  <span className="hidden flex-1 text-left text-sm lg:inline">{label}</span>
                  {aiMenuOpen ? (
                    <ChevronUp
                      strokeWidth={1.75}
                      className="hidden size-4 shrink-0 text-slate-500 lg:inline"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronDown
                      strokeWidth={1.75}
                      className="hidden size-4 shrink-0 text-slate-500 lg:inline"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {aiMenuOpen && (
                  <div
                    className="mt-1.5 flex flex-col gap-1"
                    style={{
                      marginLeft: 20,
                      paddingLeft: 12,
                      borderLeft: '2px solid #1e293b',
                    }}
                  >
                    {children.map((child) => {
                      const ChildIcon = child.icon
                      const childActive = isNavActive(child.href)
                      return (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => {
                            const qIndex = child.href.indexOf('?')
                            const nextSearch = qIndex >= 0 ? child.href.slice(qIndex) : ''
                            setCurrentSearch(nextSearch)
                          }}
                          aria-current={childActive ? 'page' : undefined}
                          title={child.label}
                          className={cn(
                            'group flex size-11 items-center justify-center gap-2.5 rounded-xl font-semibold transition-all duration-150 lg:h-10 lg:w-full lg:justify-start lg:px-3',
                            childActive
                              ? 'border-[1.5px] border-slate-800 bg-[#7C3AED] font-bold text-white shadow-[0_2px_0_rgba(15,23,42,0.12)] hover:bg-[#6D28D9]'
                              : 'border border-transparent text-slate-600 hover:border-slate-300 hover:bg-slate-100/90 hover:text-slate-900',
                          )}
                        >
                          <ChildIcon
                            strokeWidth={1.75}
                            className={cn(
                              'size-4 shrink-0 transition-transform duration-150 group-hover:scale-105',
                              childActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-900',
                            )}
                            aria-hidden="true"
                          />
                          <span className="hidden text-sm lg:inline">{child.label}</span>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          }

          const active = isNavActive(href)
          return (
            <Link
              key={label}
              href={href}
              onClick={() => {
                const qIndex = href.indexOf('?')
                const nextSearch = qIndex >= 0 ? href.slice(qIndex) : ''
                setCurrentSearch(nextSearch)
                if (href.startsWith('/admin') && typeof window !== 'undefined') {
                  const tab = new URLSearchParams(nextSearch).get('tab') || 'overview'
                  window.dispatchEvent(new CustomEvent('hango-admin-tab-change', { detail: tab }))
                }
              }}
              aria-current={active ? 'page' : undefined}
              title={label}
              className={cn(
                'group flex size-12 items-center justify-center gap-3 rounded-xl font-semibold transition-all duration-150 lg:h-11 lg:w-full lg:justify-start lg:px-3',
                active
                  ? 'border-[1.5px] border-slate-800 bg-[#7C3AED] text-white font-bold shadow-[0_2px_0_rgba(15,23,42,0.12)] hover:bg-[#6D28D9]'
                  : 'border border-transparent text-slate-600 hover:border-slate-300 hover:bg-slate-100/90 hover:text-slate-900',
              )}
            >
              <Icon
                strokeWidth={1.75}
                className={cn(
                  'size-5 shrink-0 transition-transform duration-150 group-hover:scale-105',
                  active ? 'text-white' : 'text-slate-500 group-hover:text-slate-900',
                )}
                aria-hidden="true"
              />
              <span className="hidden text-sm lg:inline">{label}</span>
            </Link>
          )
        })}
      </nav>
      {isAdmin && (
        <div className="mb-2.5 mt-3">
          {showAdminSidebar ? (
            <button
              type="button"
              onClick={() => switchAdminViewMode('student')}
              title="Xem như học viên"
              className="flex h-10 w-12 items-center justify-center gap-2 rounded-xl border border-amber-300 bg-[#FEF08A]/85 px-2 text-xs font-bold text-amber-950 shadow-sm transition hover:bg-[#FEF08A] lg:w-full lg:px-3"
            >
              <Eye className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden lg:inline">Xem như học viên</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => switchAdminViewMode('admin')}
              title="Quay lại Quản trị"
              className="flex h-10 w-12 items-center justify-center gap-2 rounded-xl border border-[#7C3AED] bg-[#7C3AED] px-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#6D28D9] lg:w-full lg:px-3"
            >
              <ShieldCheck className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden lg:inline">Quay lại Quản trị</span>
            </button>
          )}
        </div>
      )}
      <div ref={profileMenuRef} className="relative mt-auto">
        {isAuthenticated && showProfileMenu && (
          <div
            role="menu"
            aria-label="Menu tài khoản"
            className="absolute bottom-full left-0 z-50 mb-2 w-64 overflow-hidden rounded-2xl border-[1.5px] border-slate-800 bg-white shadow-[0_6px_0_rgba(15,23,42,0.12)] lg:bottom-0 lg:left-full lg:mb-0 lg:ml-3"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3">
              <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-slate-800 bg-gradient-to-br from-violet-500 to-[#7C3AED] text-xs font-black text-white">
                {profile?.photoURL ? (
                  <img src={profile.photoURL} alt={finalDisplayName} className="size-full object-cover" />
                ) : (
                  finalInitials
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">{finalDisplayName}</p>
                <p className="truncate text-xs text-slate-500">
                  {profile?.email || user?.email || finalSubtitle}
                </p>
              </div>
            </div>

            <div className="border-b border-slate-200 py-1.5">
              <Link
                href="/settings"
                role="menuitem"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-violet-50 hover:text-[#6D28D9]"
              >
                <Settings className="size-4 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
                <span>Cài đặt</span>
              </Link>
            </div>

            <div className="px-4 py-2.5 text-[11px] text-slate-500">
              <p>HANGO · Học tiếng Hàn &amp; TOPIK</p>
            </div>

            <div className="border-t border-slate-200 py-1.5">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setShowProfileMenu(false)
                  void handleLogout()
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50"
              >
                <LogOut className="size-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-center gap-2 rounded-2xl border-[1.5px] border-slate-800 bg-slate-50 p-2 shadow-[0_2px_0_rgba(15,23,42,0.06)] lg:justify-between lg:p-2.5">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => setShowProfileMenu((v) => !v)}
              aria-expanded={showProfileMenu}
              aria-haspopup="menu"
              title="Mở menu tài khoản"
              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
            >
              <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border-[1.5px] border-slate-800 bg-gradient-to-br from-violet-500 to-[#7C3AED] text-xs font-black text-white shadow-sm">
                {profile?.photoURL ? (
                  <img src={profile.photoURL} alt={finalDisplayName} className="size-full object-cover" />
                ) : (
                  finalInitials
                )}
              </span>
              <span className="hidden min-w-0 lg:block">
                <span className="block truncate text-sm font-bold leading-tight text-slate-900">
                  {finalDisplayName}
                </span>
                <span className="mt-0.5 block truncate text-[11px] font-semibold text-slate-500">
                  {profile?.email || user?.email || finalSubtitle}
                </span>
              </span>
            </button>
          ) : (
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border-[1.5px] border-slate-800 bg-gradient-to-br from-violet-500 to-[#7C3AED] text-xs font-black text-white shadow-sm">
                {finalInitials}
              </span>
              <span className="hidden min-w-0 lg:block">
                <span className="block truncate text-sm font-bold leading-tight text-slate-900">
                  {finalDisplayName}
                </span>
                <span className="mt-0.5 block truncate text-[11px] font-semibold text-slate-500">
                  {finalSubtitle}
                </span>
              </span>
            </div>
          )}

          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              title="Đăng xuất"
              aria-label="Đăng xuất"
              className="hidden size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 lg:flex"
            >
              <LogOut className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          ) : (
            <Link
              href="/auth"
              title="Đăng nhập"
              aria-label="Đăng nhập"
              className="hidden size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-violet-400 hover:bg-violet-50 hover:text-[#7C3AED] lg:flex"
            >
              <LogIn className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </aside>
  )

  const contentBody = (
    <div className="flex min-h-screen bg-[#EEF5FB]">
      {renderSidebar()}
      <div className="hango-grid-theme flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        {isAdmin && !showAdminSidebar && (
          <div className="mx-3 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400 bg-[#FEF9C3] px-4 py-2 text-xs font-bold text-amber-950 shadow-xs md:mx-8">
            <span className="flex items-center gap-2">
              <Eye className="size-4 text-amber-800" />
              Bạn đang xem giao diện với tư cách Học viên (Chế độ kiểm tra trải nghiệm).
            </span>
            <button
              type="button"
              onClick={() => switchAdminViewMode('admin')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900 bg-[#2563EB] px-3 py-1 text-[11px] font-bold text-white hover:bg-blue-600"
            >
              <ShieldCheck className="size-3.5" />
              Quay lại Quản trị →
            </button>
          </div>
        )}
        {lockedMessage && (
          <div
            role="alert"
            className="mx-4 mt-4 flex items-center gap-3 rounded-xl border-[1.5px] border-red-500 bg-red-50 px-4 py-3 text-sm font-semibold text-red-900 shadow-sm md:mx-8"
          >
            <AlertCircle className="size-5 shrink-0 text-red-600" />
            <span>{lockedMessage}</span>
          </div>
        )}
        {children}
      </div>
      <nav aria-label="Ứng dụng (di động)" className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-1 overflow-x-auto border-t-[1.5px] border-slate-800 bg-white/95 px-2 py-2 backdrop-blur-md shadow-lg md:hidden">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = isNavActive(href)
          return (
            <Link
              key={label}
              href={href}
              onClick={() => {
                const qIndex = href.indexOf('?')
                const nextSearch = qIndex >= 0 ? href.slice(qIndex) : ''
                setCurrentSearch(nextSearch)
                if (href.startsWith('/admin') && typeof window !== 'undefined') {
                  const tab = new URLSearchParams(nextSearch).get('tab') || 'overview'
                  window.dispatchEvent(new CustomEvent('hango-admin-tab-change', { detail: tab }))
                }
              }}
              aria-label={label}
              title={label}
              className={cn(
                'flex size-11 shrink-0 items-center justify-center rounded-xl transition-all',
                active
                  ? 'border-[1.5px] border-slate-800 bg-[#7C3AED] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
            </Link>
          )
        })}
      </nav>
    </div>
  )

  if (pathname !== '/') {
    return <RequireAuth>{contentBody}</RequireAuth>
  }

  return contentBody
}
