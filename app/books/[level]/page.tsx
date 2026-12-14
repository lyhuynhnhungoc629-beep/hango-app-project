'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Languages,
  Volume2,
} from 'lucide-react'
import { AppShell } from '@/components/hango/app-shell'
import { GrammarDetailCard } from '@/components/books/grammar-detail-card'
import { getHangoBook } from '@/lib/hango-books-data'
import { cn } from '@/lib/utils'

function speakKorean(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'ko-KR'
    utter.rate = 0.9
    window.speechSynthesis.speak(utter)
  } catch {
    // ignore
  }
}

export default function BookDetailPage({
  params,
}: {
  params: Promise<{ level: string }>
}) {
  const { level } = use(params)
  const book = getHangoBook(Number(level))
  const [skillTab, setSkillTab] = useState<'vocab' | 'grammar'>('vocab')
  const [openLessonId, setOpenLessonId] = useState<string | null>(null)

  if (!book) {
    return (
      <AppShell>
        <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center p-6 text-center">
          <h1 className="text-xl font-black text-slate-900">Không tìm thấy tài liệu</h1>
          <Link
            href="/"
            className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-800 bg-[#7C3AED] px-4 text-xs font-bold text-white"
          >
            <ChevronLeft className="size-4" />
            Quay về Trang chủ
          </Link>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="min-h-screen w-full px-3 py-6 text-slate-900 md:px-8">
        <main className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          {/* Nút quay lại Trang chủ */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm font-bold text-slate-700 transition hover:text-[#7C3AED]"
            >
              <ChevronLeft className="size-4" strokeWidth={2} />
              <span>Trang chủ</span>
            </Link>
          </div>

          {/* Header thông tin quyển sách giống ảnh mẫu */}
          <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_3px_0_rgba(15,23,42,0.08)] md:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="w-32 shrink-0 overflow-hidden rounded-2xl border-[1.5px] border-slate-800 shadow-[0_3px_0_rgba(15,23,42,0.12)] sm:w-36">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border-[1.5px] border-slate-900 bg-[#2563EB] px-2.5 py-0.5 text-xs font-black text-white">
                    {book.topikBadge}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {book.vocabLessons.length} bài từ vựng · {book.grammarLessons.length} bài ngữ pháp
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <img
                    src="/images/mascot/hango-cheer.png"
                    alt="Linh vật HANGO"
                    className="h-14 w-auto shrink-0 object-contain drop-shadow-sm"
                  />
                  <h1 className="rounded-lg bg-[#FEF08A] px-3 py-1 text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                    {book.title}
                  </h1>
                </div>

                <p className="mt-2 text-sm font-bold text-slate-800">{book.bookName}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 md:text-sm">
                  {book.fullDesc}
                </p>
              </div>
            </div>
          </section>

          {/* Thanh chọn KỸ NĂNG: Từ vựng · 어휘 | Ngữ pháp · 문법 */}
          <section className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-black uppercase tracking-wider text-slate-600">
              KỸ NĂNG:
            </span>
            <button
              type="button"
              onClick={() => {
                setSkillTab('vocab')
                setOpenLessonId(null)
              }}
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-xl border-[1.5px] border-slate-900 px-4 text-xs font-bold transition shadow-[0_2px_0_rgba(15,23,42,0.1)] md:text-sm',
                skillTab === 'vocab'
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-white text-slate-800 hover:bg-slate-50',
              )}
            >
              <Languages className="size-4" strokeWidth={1.75} />
              <span>Từ vựng · 어휘</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSkillTab('grammar')
                setOpenLessonId(null)
              }}
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-xl border-[1.5px] border-slate-900 px-4 text-xs font-bold transition shadow-[0_2px_0_rgba(15,23,42,0.1)] md:text-sm',
                skillTab === 'grammar'
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-white text-slate-800 hover:bg-slate-50',
              )}
            >
              <BookOpen className="size-4" strokeWidth={1.75} />
              <span>Ngữ pháp · 문법</span>
            </button>
          </section>

          {/* Danh sách BÀI HỌC */}
          <section aria-label="Danh sách bài học" className="flex flex-col gap-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-600">
              BÀI HỌC ({skillTab === 'vocab' ? book.vocabLessons.length : book.grammarLessons.length})
            </h2>

            {skillTab === 'vocab'
              ? book.vocabLessons.map((lesson) => {
                  const isOpen = openLessonId === lesson.id
                  return (
                    <div
                      key={lesson.id}
                      className="overflow-hidden rounded-2xl border-[1.5px] border-slate-800 bg-white shadow-[0_2px_0_rgba(15,23,42,0.08)]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenLessonId(isOpen ? null : lesson.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-slate-50 text-sm font-black text-slate-900">
                            {lesson.number}
                          </span>
                          <div>
                            <p lang="ko" className="text-base font-black text-slate-900">
                              {lesson.titleKo}
                            </p>
                            <p className="mt-0.5 text-xs font-medium text-slate-600">
                              {lesson.titleVi} · {lesson.words.length} từ
                            </p>
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="size-5 shrink-0 text-slate-500" strokeWidth={2} />
                        ) : (
                          <ChevronRight className="size-5 shrink-0 text-slate-400" strokeWidth={2} />
                        )}
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-200 bg-slate-50/70 p-4">
                          <div className="grid gap-2.5 sm:grid-cols-2">
                            {lesson.words.map((w) => (
                              <div
                                key={w.ko}
                                className="flex flex-col justify-between rounded-xl border border-slate-300 bg-white p-3.5"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <p lang="ko" className="text-lg font-black text-slate-900">
                                      {w.ko}
                                    </p>
                                    <p className="text-xs font-semibold text-[#6D28D9]">[{w.roman}]</p>
                                    <p className="mt-1 text-sm font-bold text-slate-800">{w.vi}</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => speakKorean(w.ko)}
                                    aria-label={`Nghe phát âm ${w.ko}`}
                                    className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-violet-50 text-[#7C3AED] transition hover:bg-[#7C3AED] hover:text-white"
                                  >
                                    <Volume2 className="size-4" strokeWidth={1.75} />
                                  </button>
                                </div>
                                {w.exampleKo && (
                                  <div className="mt-2.5 border-t border-slate-100 pt-2 text-xs">
                                    <p lang="ko" className="font-semibold text-slate-800">
                                      {w.exampleKo}
                                    </p>
                                    {w.exampleVi && (
                                      <p className="mt-0.5 text-slate-500">{w.exampleVi}</p>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })
              : book.grammarLessons.map((lesson) => {
                  const isOpen = openLessonId === lesson.id
                  return (
                    <div
                      key={lesson.id}
                      className="overflow-hidden rounded-2xl border-[1.5px] border-slate-800 bg-white shadow-[0_2px_0_rgba(15,23,42,0.08)]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenLessonId(isOpen ? null : lesson.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-slate-50 text-sm font-black text-slate-900">
                            {lesson.number}
                          </span>
                          <div>
                            <p lang="ko" className="text-base font-black text-slate-900">
                              {lesson.titleKo}
                            </p>
                            <p className="mt-0.5 text-xs font-medium text-slate-600">
                              {lesson.titleVi} · {lesson.patterns.length} mẫu ngữ pháp
                            </p>
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="size-5 shrink-0 text-slate-500" strokeWidth={2} />
                        ) : (
                          <ChevronRight className="size-5 shrink-0 text-slate-400" strokeWidth={2} />
                        )}
                      </button>

                      {isOpen && (
                        <div className="flex flex-col gap-5 border-t border-slate-200 bg-slate-50/70 p-4">
                          {lesson.patterns.map((g) => (
                            <GrammarDetailCard
                              key={g.pattern}
                              grammar={g}
                              bookLevel={book.level}
                              lessonWords={book.vocabLessons[lesson.number - 1]?.words || []}
                              onSpeak={speakKorean}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
          </section>
        </main>
      </div>
    </AppShell>
  )
}
