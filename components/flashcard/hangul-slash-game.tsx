'use client'

import { useCallback, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  Flame,
  Heart,
  RotateCcw,
  Sparkles,
  Swords,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react'
import {
  MAX_SLASH_WORDS,
  MIN_SLASH_WORDS,
  speakKoreanWord,
  useHangulSlashEngine,
  type SlashGameSummary,
  type SlashWordItem,
} from '@/hooks/use-hangul-slash-engine'
import { cn } from '@/lib/utils'

interface HangulSlashGameProps {
  topicTitle: string
  topicTitleKo?: string
  masteredWords: SlashWordItem[]
  allDeckWords: SlashWordItem[]
  fallbackDistractorPool?: SlashWordItem[]
  onSyncWrongWords: (wrongWords: SlashWordItem[]) => void
  onBackToFlashcard: () => void
}

export function HangulSlashGame({
  topicTitle,
  topicTitleKo,
  masteredWords,
  allDeckWords,
  fallbackDistractorPool = [],
  onSyncWrongWords,
  onBackToFlashcard,
}: HangulSlashGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const handleGameEnd = useCallback(
    (result: SlashGameSummary) => {
      if (result.wrongWords.length > 0) {
        onSyncWrongWords(result.wrongWords)
      }
    },
    [onSyncWrongWords],
  )

  const {
    phase,
    questionIndex,
    totalQuestions,
    currentTarget,
    score,
    combo,
    lives,
    maxLives,
    feedbackToast,
    summary,
    startGame,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useHangulSlashEngine({
    canvasRef,
    masteredWords,
    allDeckWords,
    fallbackDistractorPool,
    soundEnabled,
    onGameEnd: handleGameEnd,
  })

  const canPlayAgain = masteredWords.length >= MIN_SLASH_WORDS
  const roundQuestionCount = Math.min(MAX_SLASH_WORDS, masteredWords.length)
  const progressPct =
    totalQuestions > 0 ? Math.round(((questionIndex + (phase === 'summary' ? 1 : 0)) / totalQuestions) * 100) : 0

  return (
    <div className="flex flex-col gap-5">
      {/* Header điều hướng + trạng thái */}
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-500/25 bg-card p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToFlashcard}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/25 bg-background px-3.5 py-2 text-xs font-bold text-foreground transition hover:border-[#7C3AED] hover:text-[#7C3AED]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Quay về Flashcard</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-fuchsia-500 text-white shadow-sm">
              <Swords className="size-4" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black tracking-tight text-foreground sm:text-lg">
                  Chém Từ Vựng (Hangul Slash)
                </h1>
                <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-bold text-[#7C3AED]">
                  {topicTitle}
                </span>
              </div>
              {topicTitleKo && (
                <p lang="ko" className="text-xs text-muted-foreground">
                  {topicTitleKo} · {masteredWords.length} từ đã thuộc hôm nay (chơi {roundQuestionCount} từ, tối đa 15)
                </p>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          aria-label={soundEnabled ? 'Tắt âm thanh phát âm' : 'Bật âm thanh phát âm'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition',
            soundEnabled
              ? 'border-violet-500/30 bg-violet-500/10 text-[#7C3AED]'
              : 'border-slate-300 bg-background text-muted-foreground',
          )}
        >
          {soundEnabled ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
        </button>
      </header>

      {/* Khung chính của trò chơi */}
      <section className="overflow-hidden rounded-2xl border-2 border-violet-500/30 bg-card shadow-lg">
        {/* Thanh HUD phía trên sân chơi */}
        <div className="border-b border-violet-500/20 bg-gradient-to-r from-violet-50 via-indigo-50/70 to-fuchsia-50/60 px-4 py-3.5 dark:from-slate-900 dark:via-indigo-950/70 dark:to-violet-950/60">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Tiến độ câu */}
            <div className="flex items-center gap-2.5">
              <span className="rounded-xl bg-[#7C3AED] px-3 py-1 text-xs font-extrabold text-white shadow-xs">
                Câu {Math.min(questionIndex + 1, Math.max(1, totalQuestions))}/{Math.max(1, totalQuestions)}
              </span>
              <div className="hidden h-2 w-28 overflow-hidden rounded-full bg-violet-200/80 sm:block">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-fuchsia-500 transition-all duration-300"
                  style={{ width: `${Math.min(100, progressPct)}%` }}
                />
              </div>
            </div>

            {/* Điểm số & Combo */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 rounded-xl border border-violet-300/60 bg-white/90 px-3 py-1 text-xs font-extrabold text-slate-800 shadow-2xs">
                <Sparkles className="size-3.5 text-[#7C3AED]" />
                <span>Điểm:</span>
                <span className="text-[#7C3AED]">{score}</span>
              </div>

              <div
                className={cn(
                  'flex items-center gap-1 rounded-xl border px-3 py-1 text-xs font-extrabold transition-all',
                  combo >= 2
                    ? 'scale-105 border-amber-400 bg-amber-100 text-amber-800 shadow-xs'
                    : 'border-slate-200 bg-white/80 text-slate-600',
                )}
              >
                <Flame className={cn('size-3.5', combo >= 2 ? 'text-orange-500' : 'text-slate-400')} />
                <span>Combo x{combo}</span>
              </div>

              {/* 3 mạng trái tim */}
              <div
                className="flex items-center gap-1 rounded-xl border border-rose-200 bg-white/90 px-2.5 py-1 shadow-2xs"
                aria-label={`Còn ${lives} trên ${maxLives} mạng`}
              >
                {Array.from({ length: maxLives }).map((_, i) => (
                  <Heart
                    key={i}
                    className={cn(
                      'size-4 transition-all duration-200',
                      i < lives
                        ? 'scale-100 fill-rose-500 text-rose-500'
                        : 'scale-90 fill-slate-200 text-slate-300',
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Nghĩa tiếng Việt cần chém */}
          <div className="mt-3 flex min-h-[52px] flex-col items-center justify-center rounded-xl border border-violet-300/70 bg-white/95 px-4 py-2 text-center shadow-2xs">
            {phase === 'playing' && currentTarget ? (
              <>
                <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600">
                  Chém từ tiếng Hàn có nghĩa là
                </span>
                <p className="mt-0.5 text-lg font-black text-slate-900 sm:text-xl">
                  {currentTarget.meaning}
                </p>
              </>
            ) : phase === 'summary' ? (
              <p className="text-sm font-extrabold text-violet-700">
                Đã kết thúc ván chơi — Xem bảng tổng kết bên dưới
              </p>
            ) : (
              <p className="text-sm font-bold text-slate-700">
                Sẵn sàng thử phản xạ tiếng Hàn với <strong>{roundQuestionCount} từ</strong> đã thuộc hôm nay (ngưỡng 4–15 từ)!
              </p>
            )}
          </div>
        </div>

        {/* Khu vực sân chơi HTML5 Canvas */}
        <div className="relative h-[430px] w-full select-none overflow-hidden sm:h-[470px]">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={cn(
              'block h-full w-full touch-none',
              phase === 'playing' ? 'cursor-crosshair' : 'cursor-default',
            )}
          />

          {/* Toast phản hồi nhanh (trúng / sai) */}
          {phase === 'playing' && feedbackToast && (
            <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center px-4">
              <div
                className={cn(
                  'rounded-full border px-4 py-1.5 text-xs font-extrabold shadow-lg backdrop-blur-sm',
                  feedbackToast.type === 'correct'
                    ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                    : 'border-rose-400/60 bg-rose-500/25 text-rose-100',
                )}
              >
                {feedbackToast.text}
              </div>
            </div>
          )}

          {/* Màn hình chờ Intro (giống mẫu tham khảo) */}
          {phase === 'intro' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0F172A]/80 px-6 text-center backdrop-blur-[2px]">
              <div className="flex items-center gap-3">
                <img src="/images/fruits/watermelon.png" alt="Dưa hấu" className="size-12 object-contain drop-shadow-md" />
                <img src="/images/fruits/apple.png" alt="Táo" className="size-12 object-contain drop-shadow-md" />
                <img src="/images/fruits/orange.png" alt="Cam" className="size-12 object-contain drop-shadow-md" />
                <img src="/images/fruits/avocado.png" alt="Bơ" className="size-12 object-contain drop-shadow-md" />
              </div>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-white">
                Chém trúng đáp án đúng!
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
                4 quả trái cây mang 4 từ tiếng Hàn sẽ bay lên theo 4 làn riêng biệt.{' '}
                <strong className="text-white">Kéo chuột / vuốt tay</strong> tạo vệt chém hoặc{' '}
                <strong className="text-white">bấm trực tiếp</strong> vào quả khớp với nghĩa tiếng Việt phía trên.
                Chém nhầm, quẹt trúng 2 quả cùng lúc hoặc để rơi mất sẽ bị trừ 1 mạng!
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-violet-200">
                <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 font-semibold">
                  {roundQuestionCount} câu hỏi (4–15 từ thuộc hôm nay)
                </span>
                <span className="rounded-full border border-rose-400/30 bg-rose-500/15 px-3 py-1 font-semibold">
                  3 mạng trái tim
                </span>
                <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 font-semibold">
                  Từ sai tự động chuyển về Cần ôn tập
                </span>
              </div>

              <button
                type="button"
                onClick={startGame}
                className="mt-6 inline-flex h-12 items-center gap-2 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-fuchsia-600 px-7 text-sm font-extrabold text-white shadow-lg shadow-violet-600/35 transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
              >
                <Swords className="size-4" />
                <span>Bắt đầu chém</span>
              </button>
            </div>
          )}

          {/* Màn hình Tổng kết (Victory / Game Over) */}
          {phase === 'summary' && summary && (
            <div className="absolute inset-0 flex items-center justify-center overflow-y-auto bg-[#0F172A]/88 p-4 backdrop-blur-xs">
              <div className="my-auto w-full max-w-xl rounded-2xl border border-violet-400/30 bg-white p-5 text-slate-900 shadow-2xl sm:p-6">
                <div className="flex flex-col items-center text-center">
                  <div
                    className={cn(
                      'flex size-14 items-center justify-center rounded-2xl shadow-md',
                      summary.won
                        ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white'
                        : 'bg-gradient-to-br from-rose-500 to-amber-500 text-white',
                    )}
                  >
                    {summary.won ? <Trophy className="size-7" /> : <AlertTriangle className="size-7" />}
                  </div>

                  <h2 className="mt-3 text-xl font-black tracking-tight text-slate-900">
                    {summary.won ? 'Xuất sắc! Hoàn thành ván chém' : 'Hết mạng rồi! Cố gắng lần sau nhé'}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Chủ đề: <strong className="text-slate-700">{topicTitle}</strong>
                  </p>
                </div>

                {/* 3 chỉ số tổng kết */}
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-3 text-center">
                    <p className="text-[11px] font-bold text-violet-600">Tổng điểm</p>
                    <p className="mt-0.5 text-xl font-black text-[#7C3AED]">{summary.score}</p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center">
                    <p className="text-[11px] font-bold text-emerald-700">Chém đúng</p>
                    <p className="mt-0.5 text-xl font-black text-emerald-600">
                      {summary.correctCount}/{summary.totalQuestions}
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-center">
                    <p className="text-[11px] font-bold text-amber-700">Combo cao nhất</p>
                    <p className="mt-0.5 text-xl font-black text-amber-600">x{summary.maxCombo}</p>
                  </div>
                </div>

                {/* Danh sách từ chém sai / bỏ lỡ + thông báo đồng bộ ngược */}
                {summary.wrongWords.length > 0 ? (
                  <div className="mt-4 rounded-xl border border-amber-300/80 bg-amber-50/70 p-3.5">
                    <p className="text-xs font-extrabold text-amber-900">
                      Từ cần ôn lại ({summary.wrongWords.length} từ)
                    </p>
                    <p className="mt-0.5 text-[11px] text-amber-800">
                      Các từ này đã được tự động gỡ trạng thái &ldquo;Đã thuộc&rdquo; và chuyển lại vào danh sách cần ôn tập.
                    </p>

                    <ul className="mt-2.5 max-h-36 space-y-1.5 overflow-y-auto pr-1">
                      {summary.wrongWords.map((w) => (
                        <li
                          key={w.id}
                          className="flex items-center justify-between gap-2 rounded-lg border border-amber-200/80 bg-white px-3 py-2 text-xs"
                        >
                          <div className="min-w-0">
                            <span lang="ko" className="font-extrabold text-slate-900">
                              {w.ko}
                            </span>
                            {w.roman && (
                              <span className="ml-1.5 text-[11px] text-slate-400">[{w.roman}]</span>
                            )}
                            <span className="mx-1.5 text-slate-300">—</span>
                            <span className="font-semibold text-violet-700">{w.meaning}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakKoreanWord(w.ko)}
                            aria-label={`Nghe phát âm ${w.ko}`}
                            className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-[#7C3AED] transition hover:bg-[#7C3AED] hover:text-white"
                          >
                            <Volume2 className="size-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-center text-xs font-bold text-emerald-800">
                    Tuyệt đối 100%! Bạn không chém sai từ nào trong ván này.
                  </div>
                )}

                {/* Nút hành động */}
                <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={onBackToFlashcard}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-slate-700 transition hover:border-violet-400 hover:text-[#7C3AED]"
                  >
                    <ArrowLeft className="size-3.5" />
                    <span>Quay về Flashcard</span>
                  </button>

                  <button
                    type="button"
                    disabled={!canPlayAgain}
                    onClick={startGame}
                    title={
                      !canPlayAgain
                        ? 'Cần ít nhất 4 từ Đã thuộc hôm nay để chơi tiếp (một số từ vừa chuyển lại sang Cần ôn tập)'
                        : 'Chơi lại ván mới'
                    }
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#7C3AED] px-5 text-xs font-extrabold text-white shadow-sm shadow-violet-500/30 transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <RotateCcw className="size-3.5" />
                    <span>
                      {canPlayAgain ? 'Chơi lại' : `Cần thêm từ thuộc hôm nay (${masteredWords.length}/4)`}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
