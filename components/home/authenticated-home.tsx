'use client'

import Link from 'next/link'
import {
  Brain,
  ChevronRight,
  Clock,
  Flame,
  ShieldCheck,
  Trophy,
} from 'lucide-react'
import { AppShell } from '@/components/hango/app-shell'
import { ProfileBanner } from '@/components/dashboard/profile-banner'
import { useAuth } from '@/lib/auth-context'
import { HANGO_BOOKS } from '@/lib/hango-books-data'

const reviewWords = [
  { ko: '사과', vi: 'Quả táo', level: 'TOPIK I' },
  { ko: '친구', vi: 'Bạn bè', level: 'TOPIK I' },
  { ko: '날씨', vi: 'Thời tiết', level: 'TOPIK I' },
  { ko: '공부하다', vi: 'Học tập', level: 'TOPIK I' },
  { ko: '행복하다', vi: 'Hạnh phúc', level: 'TOPIK I' },
]

export function AuthenticatedHome() {
  const { profile } = useAuth()
  const isAdmin = Boolean(profile?.role === 'admin' || profile?.isRootAdmin)

  const totalStudyMinutes = profile?.totalStudyMinutes ?? 0
  const learnedVocabCount = profile?.learnedVocabCount ?? 0
  const xp = profile?.xp ?? 0
  const streak = profile?.streak ?? 0

  const quickStats = [
    {
      label: 'Tổng thời gian học',
      value: `${totalStudyMinutes} phút`,
      sub: `Cấp độ hiện tại: Cấp ${profile?.level ?? 1}`,
      icon: Clock,
      iconBg: 'bg-[#3B82F6] text-white',
    },
    {
      label: 'Từ vựng đã học (SRS)',
      value: `${learnedVocabCount} từ`,
      sub: 'Đồng bộ thời gian thực',
      icon: Brain,
      iconBg: 'bg-[#8B5CF6] text-white',
    },
    {
      label: 'Tổng điểm tích lũy',
      value: `${xp.toLocaleString('vi-VN')} XP`,
      sub: `Vai trò: ${isAdmin ? 'Quản trị viên' : 'Học viên'}`,
      icon: Trophy,
      iconBg: 'bg-[#F59E0B] text-slate-950',
    },
    {
      label: 'Chuỗi ngày học',
      value: `${streak} ngày`,
      sub: 'Duy trì liên tiếp',
      icon: Flame,
      iconBg: 'bg-[#22C55E] text-slate-950',
    },
  ]

  return (
    <AppShell>
      <div className="min-h-screen w-full px-3 py-6 text-slate-900 md:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          {/* Header Trang chủ đồng bộ Hình 1 */}
          <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="/images/mascot/hango-hangul.png"
                  alt="Linh vật HANGO 한글"
                  className="h-24 w-auto shrink-0 object-contain drop-shadow-sm"
                />
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                    Hôm nay bạn muốn học gì?
                  </h1>
                  <p className="mt-1.5 max-w-3xl text-sm font-normal leading-relaxed text-slate-600">
                    Chọn nhanh một phân hệ học tập bên dưới để tiếp tục lộ trình tiếng Hàn từ Hangeul đến TOPIK II.
                  </p>
                </div>
              </div>

              {isAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-800 bg-[#FEF08A] px-3.5 text-xs font-bold text-amber-950 shadow-sm transition hover:bg-amber-200"
                >
                  <ShieldCheck className="size-4 text-amber-800" aria-hidden="true" />
                  <span>Trang Quản trị Hệ thống (Admin)</span>
                </Link>
              )}
            </div>
          </section>

          <ProfileBanner />

          {/* 4 chỉ số tóm tắt nhanh */}
          <section aria-label="Tóm tắt nhanh">
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickStats.map(({ label, value, sub, icon: Icon, iconBg }) => (
                <li
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
                >
                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)] ${iconBg}`}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">{label}</p>
                    <p className="mt-0.5 text-2xl font-black text-slate-900">{value}</p>
                    <p className="text-xs font-semibold text-emerald-700">{sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Bộ 6 quyển tài liệu HANGO TOPIK 1–6 (Giáo trình Tiếng Hàn Tổng Hợp) */}
          <section
            aria-labelledby="hango-books-heading"
            className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-l-4 border-[#7C3AED] pl-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/mascot/hango-cheer.png"
                  alt="Linh vật HANGO"
                  className="h-16 w-auto shrink-0 object-contain drop-shadow-sm"
                />
                <div>
                  <h2 id="hango-books-heading" className="text-xl font-black tracking-tight text-slate-900 md:text-2xl">
                    HANGO TOPIK 1–6
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 md:text-sm">
                    Tổng hợp từ vựng &amp; ngữ pháp từ 6 quyển Giáo trình Tiếng Hàn Tổng Hợp · chia chủ đề, tách nhỏ để học cuốn chiếu.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-5"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
                gap: '14px',
              }}
            >
              {HANGO_BOOKS.map((book) => (
                <Link
                  key={book.level}
                  href={`/books/${book.level}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-slate-800 bg-white shadow-[0_2px_0_rgba(15,23,42,0.1)] transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative w-full overflow-hidden bg-white p-2 pb-1.5">
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="aspect-[5/7] w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t-[1.5px] border-slate-800 bg-white p-2.5">
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover:text-[#7C3AED]">
                        {book.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-600">
                        {book.shortDesc}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-[#6D28D9]">
                      <span>{book.vocabLessons.length} bài</span>
                      <ChevronRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Từ vựng cần ôn hôm nay */}
          <section
            aria-labelledby="home-review-title"
            className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6"
          >
            <div className="flex items-center justify-between">
              <h2 id="home-review-title" className="text-base font-extrabold text-slate-900 md:text-lg">
                Từ vựng gợi ý ôn tập hôm nay
              </h2>
              <Link
                href="/flashcard"
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-800 bg-[#2563EB] px-3 text-xs font-bold text-white shadow-sm hover:bg-blue-600"
              >
                <span>Khám phá chủ đề</span>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {reviewWords.map((w) => (
                <li
                  key={w.ko}
                  className="flex flex-col justify-between rounded-xl border-[1.5px] border-slate-800 bg-slate-50/70 p-4"
                >
                  <div>
                    <span className="inline-block rounded-md border border-amber-400 bg-[#FEF08A] px-2 py-0.5 text-[11px] font-bold text-amber-950">
                      {w.level}
                    </span>
                    <p lang="ko" className="mt-2.5 text-2xl font-black text-slate-900">
                      {w.ko}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-600">{w.vi}</p>
                  </div>
                  <Link
                    href="/flashcard"
                    className="mt-4 inline-flex h-8 items-center justify-center rounded-lg border border-slate-800 bg-white text-xs font-bold text-slate-800 transition-colors hover:bg-[#2563EB] hover:text-white"
                  >
                    Ôn ngay
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </AppShell>
  )
}
