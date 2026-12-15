'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Eraser, Eye, EyeOff, Undo2, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface OlyCharItem {
  char: string
  roman?: string
  meaning?: string
  wordSource?: string
}

type Point = { x: number; y: number }
type Stroke = Point[]

const SIZE = 260

export function InlineOlyPad({
  items,
  onSpeak,
}: {
  items: OlyCharItem[]
  onSpeak?: (text: string) => void
}) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [showGuide, setShowGuide] = useState(true)
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [currentStroke, setCurrentStroke] = useState<Stroke>([])
  const [drawing, setDrawing] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const safeIdx = selectedIdx < items.length ? selectedIdx : 0
  const active = items[safeIdx]

  const itemsKey = items.map((item) => item.char).join('|')

  useEffect(() => {
    setSelectedIdx(0)
    setStrokes([])
    setCurrentStroke([])
  }, [itemsKey])

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, SIZE, SIZE)

    // Lưới ô ly chữ thập & đường chéo
    ctx.save()
    ctx.strokeStyle = '#CBD5E1'
    ctx.lineWidth = 1
    ctx.setLineDash([5, 5])
    ctx.beginPath()
    ctx.moveTo(SIZE / 2, 0)
    ctx.lineTo(SIZE / 2, SIZE)
    ctx.moveTo(0, SIZE / 2)
    ctx.lineTo(SIZE, SIZE / 2)
    ctx.moveTo(0, 0)
    ctx.lineTo(SIZE, SIZE)
    ctx.moveTo(SIZE, 0)
    ctx.lineTo(0, SIZE)
    ctx.stroke()

    ctx.setLineDash([])
    ctx.strokeStyle = '#94A3B8'
    ctx.lineWidth = 1.5
    ctx.strokeRect(16, 16, SIZE - 32, SIZE - 32)
    ctx.restore()

    // Chữ mẫu mờ để tô theo
    if (showGuide) {
      ctx.save()
      ctx.fillStyle = 'rgba(124, 58, 237, 0.22)'
      ctx.font = '800 165px "Noto Sans KR", "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(active.char, SIZE / 2, SIZE / 2 + 6)
      ctx.restore()
    }

    // Nét vẽ của người học
    ctx.save()
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#0F172A'
    ctx.lineWidth = 11

    const all = currentStroke.length > 0 ? [...strokes, currentStroke] : strokes
    for (const s of all) {
      if (s.length === 0) continue
      ctx.beginPath()
      ctx.moveTo(s[0].x, s[0].y)
      if (s.length === 1) {
        ctx.lineTo(s[0].x + 0.1, s[0].y + 0.1)
      } else {
        for (let i = 1; i < s.length; i++) {
          ctx.lineTo(s[i].x, s[i].y)
        }
      }
      ctx.stroke()
    }
    ctx.restore()
  }, [active, currentStroke, showGuide, strokes])

  useEffect(() => {
    redraw()
  }, [redraw])

  if (!active) return null

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point | null => {
    const canvas = canvasRef.current ?? e.currentTarget
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return null
    return {
      x: ((e.clientX - rect.left) / rect.width) * SIZE,
      y: ((e.clientY - rect.top) / rect.height) * SIZE,
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      e.currentTarget?.setPointerCapture(e.pointerId)
    } catch {
      // Ignore pointer capture errors on synthetic or touch events
    }
    const pt = getPoint(e)
    if (!pt) return
    setDrawing(true)
    setCurrentStroke([pt])
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return
    e.preventDefault()
    const pt = getPoint(e)
    if (!pt) return
    setCurrentStroke((prev) => [...prev, pt])
  }

  const handlePointerUp = () => {
    if (!drawing) return
    setDrawing(false)
    if (currentStroke.length > 0) {
      setStrokes((prev) => [...prev, currentStroke])
      setCurrentStroke([])
    }
  }

  return (
    <div className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-black text-slate-900">
            Tập tô chữ trực tiếp trên bảng ô ly ({items.length} chữ của bài học)
          </h4>
          <p className="mt-0.5 text-xs text-slate-600">
            Chọn từng chữ bên dưới rồi dùng chuột hoặc ngón tay tô trực tiếp vào ô ly (không cần mở trang khác).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {onSpeak && (
            <button
              type="button"
              onClick={() => onSpeak(active.wordSource || active.char)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Volume2 className="size-3.5 text-[#7C3AED]" strokeWidth={1.75} />
              Nghe âm
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {showGuide ? (
              <EyeOff className="size-3.5 text-slate-500" strokeWidth={1.75} />
            ) : (
              <Eye className="size-3.5 text-[#7C3AED]" strokeWidth={1.75} />
            )}
            {showGuide ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}
          </button>
          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <Undo2 className="size-3.5" strokeWidth={1.75} />
            Hoàn tác
          </button>
          <button
            type="button"
            onClick={() => {
              setStrokes([])
              setCurrentStroke([])
            }}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-rose-50 px-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
          >
            <Eraser className="size-3.5" strokeWidth={1.75} />
            Xóa
          </button>
        </div>
      </div>

      {/* Chọn chữ trong bài học */}
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <button
            key={`${item.char}-${idx}`}
            type="button"
            onClick={() => {
              setSelectedIdx(idx)
              setStrokes([])
              setCurrentStroke([])
            }}
            className={cn(
              'flex min-w-12 flex-col items-center justify-center rounded-xl border-[1.5px] px-3 py-1.5 transition',
              idx === safeIdx
                ? 'border-slate-900 bg-[#7C3AED] text-white shadow-[0_2px_0_rgba(15,23,42,0.12)]'
                : 'border-slate-300 bg-slate-50 text-slate-900 hover:border-slate-800 hover:bg-white',
            )}
          >
            <span lang="ko" className="text-xl font-black leading-none">
              {item.char}
            </span>
            {item.roman && (
              <span className={cn('mt-1 text-[10px] font-bold', idx === safeIdx ? 'text-violet-100' : 'text-slate-500')}>
                {item.roman}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Khu vực bảng ô ly + thông tin chữ */}
      <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="size-[260px] shrink-0 cursor-crosshair touch-none rounded-2xl border-2 border-slate-800 bg-white shadow-sm"
        />

        <div className="flex flex-1 flex-col gap-2.5 text-xs text-slate-700">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <span
              lang="ko"
              className="flex size-14 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-slate-800 bg-violet-50 text-3xl font-black text-slate-900"
            >
              {active.char}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-black text-slate-900">
                Chữ đang tập: <span lang="ko">{active.char}</span>
                {active.roman ? <span className="ml-2 text-[#6D28D9]">[{active.roman}]</span> : null}
              </p>
              {active.wordSource && (
                <p className="mt-0.5 text-xs font-semibold text-slate-600">
                  Trong từ: <strong lang="ko" className="text-slate-900">{active.wordSource}</strong>
                </p>
              )}
              {active.meaning && (
                <p className="mt-0.5 text-xs text-slate-500">{active.meaning}</p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 leading-relaxed text-slate-600">
            <p className="font-bold text-slate-800">Quy tắc viết chuẩn Hangeul:</p>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              <li>Viết nét ngang từ <strong>trái sang phải</strong>, nét sổ từ <strong>trên xuống dưới</strong>.</li>
              <li>Giữ nét chữ cân đối trong khung hình vuông ở giữa ô ly.</li>
              <li>Nếu muốn luyện viết chấm điểm AI chi tiết, bấm nút <strong>Mở Bảng Ô Ly Luyện Viết AI</strong> ở góc trên.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
