'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Activity,
  AlertTriangle,
  BookOpenCheck,
  Check,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react'
import type { BookGrammarItem, BookVocabItem } from '@/lib/hango-books-data'
import { cn } from '@/lib/utils'

interface GrammarDetailCardProps {
  grammar: BookGrammarItem
  bookLevel: number
  lessonWords?: BookVocabItem[]
  onSpeak: (text: string) => void
}

function buildGrammarMeta(g: BookGrammarItem, bookLevel: number) {
  const p = g.pattern
  const definition =
    g.definition ||
    `Cấu trúc "${g.pattern}" dùng để diễn đạt ý nghĩa "${g.meaningVi}". ${g.usage}`

  let scope = g.scope
  if (!scope) {
    if (bookLevel <= 2) {
      scope = p.includes('ㅂ/습니다') || p.includes('입니다') || p.includes('께서')
        ? 'Phù hợp với tình huống trang trọng, lịch sự, thuyết trình hoặc giao tiếp với người lớn tuổi.'
        : 'Phù hợp với hội thoại thân mật, lịch sự hằng ngày trong đời sống và giao tiếp cơ bản.'
    } else if (bookLevel <= 4) {
      scope = p.includes('에 따르면') || p.includes('인해') || p.includes('나타났다')
        ? 'Thường dùng trong văn viết, báo chí, phân tích số liệu và bài thi viết TOPIK II (Câu 53).'
        : 'Dùng linh hoạt trong cả giao tiếp trung cấp, thảo luận công việc và bài đọc hiểu TOPIK II.'
    } else {
      scope =
        'Dùng trong văn phong học thuật, nghị luận xã hội, báo cáo chuyên ngành và bài luận TOPIK II (Câu 54).'
    }
  }

  let note = g.note
  if (!note) {
    if (p.includes('(으)')) {
      note = 'Gốc từ kết thúc bằng nguyên âm hoặc patchim ㄹ → dùng dạng không có 으; kết thúc bằng phụ âm khác → dùng dạng có 으.'
    } else if (p.includes('은/는')) {
      note = 'Danh từ có patchim gắn "은"; danh từ không có patchim gắn "는".'
    } else if (p.includes('이/가')) {
      note = 'Danh từ có patchim gắn "이"; danh từ không có patchim gắn "가".'
    } else if (p.includes('을/를')) {
      note = 'Danh từ có patchim gắn "을"; danh từ không có patchim gắn "를".'
    } else if (p.includes('아/어') || p.includes('았/었')) {
      note = 'Gốc có nguyên âm cuối ㅏ/ㅗ → chia với 아; các nguyên âm khác → chia với 어; động từ 하다 → 해.'
    } else if (p.includes('와/과')) {
      note = 'Danh từ đứng trước có patchim dùng "과"; không có patchim dùng "와".'
    } else {
      note = 'Chú ý chia đúng thì (hiện tại / quá khứ / tương lai) và giữ mức độ kính ngữ đồng nhất trong toàn câu.'
    }
  }

  return { definition, scope, note }
}

function buildExamplesAndExercises(g: BookGrammarItem, lessonWords: BookVocabItem[] = []) {
  const list: Array<{ ko: string; vi: string }> = []

  if (g.examples && g.examples.length > 0) {
    list.push(...g.examples)
  } else {
    // Tách câu nếu exampleKo chứa 2 câu ngắn
    const koParts = g.exampleKo
      .split(/(?<=[.?!])\s+/)
      .map((s) => s.trim())
      .filter(Boolean)
    const viParts = g.exampleVi
      .split(/(?<=[.?!])\s+/)
      .map((s) => s.trim())
      .filter(Boolean)

    if (koParts.length >= 2 && koParts.length === viParts.length) {
      koParts.forEach((ko, idx) => list.push({ ko, vi: viParts[idx] }))
    } else {
      list.push({ ko: g.exampleKo, vi: g.exampleVi })
    }
  }

  // Bổ sung thêm câu ví dụ thực tế từ chính bài học đó để đủ 3-4 câu ví dụ & bài tập
  for (const w of lessonWords) {
    if (w.exampleKo && w.exampleVi && !list.some((x) => x.ko === w.exampleKo)) {
      list.push({ ko: w.exampleKo, vi: w.exampleVi })
    }
    if (list.length >= 4) break
  }

  return list
}

function normalizeAnswer(text: string) {
  return text
    .toLowerCase()
    .replace(/[.,?!~"'()\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function computeMultisetF1(userTokens: string[], expectedTokens: string[]): number {
  if (userTokens.length === 0 || expectedTokens.length === 0) return 0
  const freq = new Map<string, number>()
  for (const t of userTokens) {
    freq.set(t, (freq.get(t) || 0) + 1)
  }
  let hits = 0
  for (const t of expectedTokens) {
    const c = freq.get(t) || 0
    if (c > 0) {
      hits++
      freq.set(t, c - 1)
    }
  }
  return Math.round(((2 * hits) / (userTokens.length + expectedTokens.length)) * 100)
}

function evaluateTranslation(userInput: string, expected: string, isKoreanTarget: boolean) {
  const u = normalizeAnswer(userInput)
  const e = normalizeAnswer(expected)
  if (!u) return { ok: false, score: 0, label: 'Bạn chưa nhập câu trả lời.' }
  if (u === e) return { ok: true, score: 100, label: 'Chính xác hoàn toàn!' }

  if (isKoreanTarget) {
    const uChars = u.replace(/\s+/g, '').split('')
    const eChars = e.replace(/\s+/g, '').split('')
    const pct = computeMultisetF1(uChars, eChars)
    return {
      ok: pct >= 70,
      score: pct,
      label: pct >= 70 ? `Khá chuẩn (${pct}%)` : `Chưa khớp lắm (${pct}%), xem đáp án mẫu bên dưới nhé.`,
    }
  }

  const uWords = u.split(' ').filter(Boolean)
  const eWords = e.split(' ').filter(Boolean)
  const pct = computeMultisetF1(uWords, eWords)
  return {
    ok: pct >= 60,
    score: pct,
    label: pct >= 60 ? `Đúng ý chính (${pct}%)` : `Cần chỉnh thêm (${pct}%), đối chiếu với đáp án mẫu nhé.`,
  }
}

export function GrammarDetailCard({
  grammar,
  bookLevel,
  lessonWords = [],
  onSpeak,
}: GrammarDetailCardProps) {
  const { definition, scope, note } = useMemo(
    () => buildGrammarMeta(grammar, bookLevel),
    [grammar, bookLevel],
  )
  const allExamples = useMemo(
    () => buildExamplesAndExercises(grammar, lessonWords),
    [grammar, lessonWords],
  )

  const [exerciseDir, setExerciseDir] = useState<'ko2vi' | 'vi2ko'>('ko2vi')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [results, setResults] = useState<
    Record<string, { ok: boolean; score: number; label: string }>
  >({})

  const exerciseItems = allExamples
  const answeredCount = exerciseItems.filter((_, idx) => Boolean(results[`${exerciseDir}-${idx}`])).length

  return (
    <div className="flex flex-col gap-4 rounded-2xl border-[1.5px] border-slate-800 bg-[#EEF5FB]/60 p-4 md:p-5">
      {/* 4 khối chuẩn: Cấu trúc, Định nghĩa, Phạm vi sử dụng, Ghi chú */}
      <div className="grid gap-3 md:grid-cols-2">
        {/* 1. Cấu trúc */}
        <div className="rounded-xl border-[1.5px] border-slate-800 bg-white p-4 shadow-[0_2px_0_rgba(15,23,42,0.08)]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-slate-800 bg-violet-100 px-2.5 py-0.5 text-xs font-black text-slate-900">
            <Activity className="size-3.5 text-[#7C3AED]" strokeWidth={2} />
            Cấu trúc
          </span>
          <p lang="ko" className="mt-2.5 text-base font-black text-slate-900">
            {grammar.pattern}
          </p>
          <p className="mt-1 text-xs font-bold text-emerald-700">→ {grammar.meaningVi}</p>
        </div>

        {/* 2. Định nghĩa */}
        <div className="rounded-xl border-[1.5px] border-slate-800 bg-white p-4 shadow-[0_2px_0_rgba(15,23,42,0.08)]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-slate-800 bg-sky-100 px-2.5 py-0.5 text-xs font-black text-slate-900">
            <BookOpenCheck className="size-3.5 text-sky-700" strokeWidth={2} />
            Định nghĩa
          </span>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 md:text-sm">
            {definition}
          </p>
        </div>

        {/* 3. Phạm vi sử dụng */}
        <div className="rounded-xl border-[1.5px] border-slate-800 bg-white p-4 shadow-[0_2px_0_rgba(15,23,42,0.08)]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-slate-800 bg-emerald-100 px-2.5 py-0.5 text-xs font-black text-slate-900">
            <Target className="size-3.5 text-emerald-700" strokeWidth={2} />
            Phạm vi sử dụng
          </span>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 md:text-sm">{scope}</p>
        </div>

        {/* 4. Ghi chú */}
        <div className="rounded-xl border-[1.5px] border-slate-800 bg-white p-4 shadow-[0_2px_0_rgba(15,23,42,0.08)]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-slate-800 bg-[#FEF08A] px-2.5 py-0.5 text-xs font-black text-amber-950">
            <AlertTriangle className="size-3.5 text-amber-800" strokeWidth={2} />
            Ghi chú
          </span>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 md:text-sm">{note}</p>
        </div>
      </div>

      {/* Phần Ví dụ */}
      <div className="mt-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="inline-block rounded-md bg-sky-100 px-2.5 py-0.5 text-sm font-black text-slate-900">
            Ví dụ
          </h4>
          <Link
            href="/ai"
            className="inline-flex h-8 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-900 bg-orange-500 px-3 text-xs font-bold text-white shadow-[0_2px_0_rgba(15,23,42,0.12)] transition hover:bg-orange-600"
          >
            <Sparkles className="size-3.5" strokeWidth={2} />
            <span>Hỏi đáp cùng AI</span>
          </Link>
        </div>

        <div className="mt-2.5 flex flex-col gap-2.5">
          {allExamples.slice(0, 3).map((ex, idx) => (
            <div
              key={`${ex.ko}-${idx}`}
              className="overflow-hidden rounded-xl border-[1.5px] border-slate-800 bg-white shadow-[0_2px_0_rgba(15,23,42,0.06)]"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-slate-800 bg-white text-xs font-black text-slate-900">
                    {idx + 1}
                  </span>
                  <p lang="ko" className="text-sm font-black text-slate-900 md:text-base">
                    {ex.ko}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(ex.ko)}
                  aria-label="Nghe câu ví dụ"
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-slate-800 bg-white text-slate-700 transition hover:bg-violet-50 hover:text-[#7C3AED]"
                >
                  <Volume2 className="size-4" strokeWidth={1.75} />
                </button>
              </div>
              <div className="border-t border-slate-200 bg-emerald-50/70 px-4 py-2 text-xs font-semibold text-slate-700">
                → {ex.vi}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Phần Bài tập tương tác (한 → Việt & Việt → 한) */}
      <div className="mt-2 border-t border-slate-300 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="inline-block rounded-md bg-sky-100 px-2.5 py-0.5 text-sm font-black text-slate-900">
            Bài tập
          </h4>
          <span className="rounded-lg border-[1.5px] border-slate-800 bg-white px-3 py-1 text-xs font-bold text-slate-800">
            Đã trả lời {answeredCount}/{exerciseItems.length} câu
          </span>
        </div>

        <div className="mt-3 inline-flex overflow-hidden rounded-xl border-[1.5px] border-slate-900 bg-white shadow-[0_2px_0_rgba(15,23,42,0.08)]">
          <button
            type="button"
            onClick={() => setExerciseDir('ko2vi')}
            className={cn(
              'px-3.5 py-2 text-xs font-bold transition',
              exerciseDir === 'ko2vi'
                ? 'bg-[#2563EB] text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50',
            )}
          >
            한 → Việt ({exerciseItems.length})
          </button>
          <button
            type="button"
            onClick={() => setExerciseDir('vi2ko')}
            className={cn(
              'border-l-[1.5px] border-slate-900 px-3.5 py-2 text-xs font-bold transition',
              exerciseDir === 'vi2ko'
                ? 'bg-[#2563EB] text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50',
            )}
          >
            Việt → 한 ({exerciseItems.length})
          </button>
        </div>

        <div className="mt-3 rounded-xl border-[1.5px] border-slate-800 bg-white/90 px-4 py-2.5 text-xs text-slate-700">
          {exerciseDir === 'ko2vi'
            ? 'Đọc câu tiếng Hàn, gõ bản dịch tiếng Việt vào ô rồi bấm "Kiểm tra" để đối chiếu đáp án mẫu.'
            : 'Đọc câu tiếng Việt, gõ câu tiếng Hàn áp dụng ngữ pháp vừa học rồi bấm "Kiểm tra".'}
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {exerciseItems.map((ex, idx) => {
            const key = `${exerciseDir}-${idx}`
            const val = answers[key] || ''
            const res = results[key]
            const promptText = exerciseDir === 'ko2vi' ? ex.ko : ex.vi
            const expectedText = exerciseDir === 'ko2vi' ? ex.vi : ex.ko

            return (
              <div
                key={key}
                className="rounded-xl border-[1.5px] border-slate-800 bg-white p-4 shadow-[0_2px_0_rgba(15,23,42,0.06)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-slate-800 bg-[#FEF08A] text-xs font-black text-amber-950">
                      {idx + 1}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {exerciseDir === 'ko2vi' ? '한국어' : 'Tiếng Việt'}
                    </span>
                  </div>
                  {exerciseDir === 'ko2vi' && (
                    <button
                      type="button"
                      onClick={() => onSpeak(ex.ko)}
                      aria-label="Nghe câu hỏi"
                      className="flex size-8 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-slate-800 bg-white text-slate-700 hover:bg-violet-50 hover:text-[#7C3AED]"
                    >
                      <Volume2 className="size-4" strokeWidth={1.75} />
                    </button>
                  )}
                </div>

                <p
                  lang={exerciseDir === 'ko2vi' ? 'ko' : 'vi'}
                  className="mt-2.5 text-base font-black text-slate-900"
                >
                  {promptText}
                </p>

                <label className="mt-3 block">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {exerciseDir === 'ko2vi'
                      ? 'Bản dịch của bạn (Tiếng Việt)'
                      : 'Câu trả lời của bạn (Tiếng Hàn)'}
                  </span>
                  <textarea
                    rows={2}
                    lang={exerciseDir === 'vi2ko' ? 'ko' : 'vi'}
                    value={val}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    placeholder={
                      exerciseDir === 'ko2vi'
                        ? 'Gõ bản dịch tiếng Việt ở đây...'
                        : 'Gõ câu tiếng Hàn ở đây...'
                    }
                    className="mt-1.5 w-full rounded-xl border-[1.5px] border-slate-800 bg-white p-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C3AED] focus:outline-none"
                  />
                </label>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const evaluated = evaluateTranslation(
                        val,
                        expectedText,
                        exerciseDir === 'vi2ko',
                      )
                      setResults((prev) => ({ ...prev, [key]: evaluated }))
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border-[1.5px] border-slate-900 bg-[#2563EB] px-4 text-xs font-bold text-white shadow-[0_2px_0_rgba(15,23,42,0.1)] transition hover:bg-blue-600"
                  >
                    <Check className="size-3.5" strokeWidth={2.25} />
                    <span>Kiểm tra</span>
                  </button>
                </div>

                {res && (
                  <div
                    className={cn(
                      'mt-3 rounded-xl border p-3 text-xs',
                      res.ok
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-amber-300 bg-amber-50 text-amber-950',
                    )}
                  >
                    <p className="font-bold">{res.label}</p>
                    <p className="mt-1 text-slate-700">
                      Đáp án mẫu:{' '}
                      <strong lang={exerciseDir === 'vi2ko' ? 'ko' : 'vi'} className="text-slate-900">
                        {expectedText}
                      </strong>
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
