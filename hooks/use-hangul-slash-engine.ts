'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface SlashWordItem {
  id: string
  ko: string
  roman: string
  meaning: string
  pos?: string
}

export type FruitKind =
  | 'apple'
  | 'banana'
  | 'watermelon'
  | 'avocado'
  | 'orange'
  | 'grapes'
  | 'strawberry'
  | 'cherry'
  | 'pineapple'
  | 'peach'
  | 'lemon'
  | 'kiwi'

export type SlashGamePhase = 'intro' | 'playing' | 'summary'

export interface SlashRoundQuestion {
  target: SlashWordItem
  options: Array<{
    word: SlashWordItem
    isCorrect: boolean
    fruit: FruitKind
    lane: number
  }>
}

export interface SlashGameSummary {
  won: boolean
  score: number
  correctCount: number
  totalQuestions: number
  maxCombo: number
  wrongWords: SlashWordItem[]
}

interface ActiveFruit {
  id: string
  word: SlashWordItem
  isCorrect: boolean
  fruit: FruitKind
  lane: number
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  angle: number
  angularVel: number
  launchDelayMs: number
  launched: boolean
  sliced: boolean
  shakeMs: number
  errorHighlight: boolean
}

interface SlicedHalf {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  angle: number
  angularVel: number
  fruit: FruitKind
  side: -1 | 1
  alpha: number
}

interface JuiceParticle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  alpha: number
}

interface FloatingBanner {
  x: number
  y: number
  text: string
  color: string
  alpha: number
  vy: number
}

interface SlashTrailPoint {
  x: number
  y: number
  createdAt: number
}

const ALL_FRUITS: FruitKind[] = [
  'apple',
  'banana',
  'watermelon',
  'avocado',
  'orange',
  'grapes',
  'strawberry',
  'cherry',
  'pineapple',
  'peach',
  'lemon',
  'kiwi',
]

const FRUIT_JUICE_COLORS: Record<FruitKind, string> = {
  apple: '#FCA5A5',
  banana: '#FDE047',
  watermelon: '#F87171',
  avocado: '#A3E635',
  orange: '#FB923C',
  grapes: '#C084FC',
  strawberry: '#FB7185',
  cherry: '#F43F5E',
  pineapple: '#FBBF24',
  peach: '#FDBA74',
  lemon: '#FEF08A',
  kiwi: '#86EFAC',
}

const MAX_LIVES = 3
export const MIN_SLASH_WORDS = 4
export const MAX_SLASH_WORDS = 15
const HIT_PAUSE_MS = 600
const WRONG_PAUSE_MS = 750
const TRAIL_LIFETIME_MS = 180
const GRAVITY_BASE = 680

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function speakKoreanWord(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'ko-KR'
    const voices = window.speechSynthesis.getVoices()
    const koVoice = voices.find((v) => v.lang.includes('ko') || v.lang.includes('KR'))
    if (koVoice) utter.voice = koVoice
    utter.rate = 0.92
    window.speechSynthesis.speak(utter)
  } catch {
    // ignore speech synthesis errors
  }
}

function buildRoundQuestions(
  masteredWords: SlashWordItem[],
  allDeckWords: SlashWordItem[],
  fallbackPool: SlashWordItem[] = [],
): SlashRoundQuestion[] {
  const targets = shuffleArray(masteredWords).slice(0, MAX_SLASH_WORDS)
  const primaryPool = allDeckWords.length >= 4 ? allDeckWords : masteredWords

  return targets.map((target) => {
    const samePos = primaryPool.filter(
      (w) =>
        w.id !== target.id &&
        w.ko.trim() !== target.ko.trim() &&
        Boolean(target.pos) &&
        w.pos === target.pos,
    )
    const others = primaryPool.filter(
      (w) =>
        w.id !== target.id &&
        w.ko.trim() !== target.ko.trim() &&
        (!target.pos || w.pos !== target.pos),
    )

    const distractors: SlashWordItem[] = []
    const usedKo = new Set<string>([target.ko.trim()])

    for (const candidate of [
      ...shuffleArray(samePos),
      ...shuffleArray(others),
      ...shuffleArray(fallbackPool),
    ]) {
      if (distractors.length >= 3) break
      const key = candidate.ko.trim()
      if (!key || usedKo.has(key)) continue
      usedKo.add(key)
      distractors.push(candidate)
    }

    const chosenFruits = shuffleArray(ALL_FRUITS).slice(0, 4)
    const combined = shuffleArray([
      { word: target, isCorrect: true },
      ...distractors.map((d) => ({ word: d, isCorrect: false })),
    ])

    return {
      target,
      options: combined.map((opt, laneIdx) => ({
        word: opt.word,
        isCorrect: opt.isCorrect,
        fruit: chosenFruits[laneIdx % chosenFruits.length],
        lane: laneIdx,
      })),
    }
  })
}

function distPointToSegment(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number {
  const dx = x2 - x1
  const dy = y2 - y1
  const lenSq = dx * dx + dy * dy
  if (lenSq === 0) return Math.hypot(px - x1, py - y1)
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq
  t = Math.max(0, Math.min(1, t))
  const projX = x1 + t * dx
  const projY = y1 + t * dy
  return Math.hypot(px - projX, py - projY)
}

function drawFruitGraphic(
  ctx: CanvasRenderingContext2D,
  fruit: FruitKind,
  r: number,
  spriteMap: Partial<Record<FruitKind, HTMLImageElement>>,
  clipSide?: -1 | 1,
) {
  ctx.save()

  const drawSize = r * 2.25
  if (clipSide) {
    ctx.beginPath()
    if (clipSide === -1) {
      ctx.rect(-drawSize, -drawSize, drawSize, drawSize * 2)
    } else {
      ctx.rect(0, -drawSize, drawSize, drawSize * 2)
    }
    ctx.clip()
  }

  const img = spriteMap[fruit]
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)'
    ctx.shadowBlur = 10
    ctx.shadowOffsetY = 4
    ctx.drawImage(img, -drawSize / 2, -drawSize / 2, drawSize, drawSize)
  } else {
    ctx.beginPath()
    ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2)
    ctx.fillStyle = FRUIT_JUICE_COLORS[fruit]
    ctx.fill()
  }

  ctx.restore()
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

interface UseHangulSlashEngineParams {
  canvasRef: React.RefObject<HTMLCanvasElement | null>
  masteredWords: SlashWordItem[]
  allDeckWords: SlashWordItem[]
  fallbackDistractorPool?: SlashWordItem[]
  soundEnabled: boolean
  onGameEnd: (summary: SlashGameSummary) => void
}

export function useHangulSlashEngine({
  canvasRef,
  masteredWords,
  allDeckWords,
  fallbackDistractorPool = [],
  soundEnabled,
  onGameEnd,
}: UseHangulSlashEngineParams) {
  const [phase, setPhase] = useState<SlashGamePhase>('intro')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(
    Math.min(MAX_SLASH_WORDS, masteredWords.length),
  )
  const [currentTarget, setCurrentTarget] = useState<SlashWordItem | null>(null)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [lives, setLives] = useState(MAX_LIVES)
  const [feedbackToast, setFeedbackToast] = useState<{
    type: 'correct' | 'wrong'
    text: string
  } | null>(null)
  const [summary, setSummary] = useState<SlashGameSummary | null>(null)

  // Mutable engine refs for 60fps loop without React re-render overhead
  const phaseRef = useRef<SlashGamePhase>('intro')
  const questionsRef = useRef<SlashRoundQuestion[]>([])
  const qIndexRef = useRef(0)
  const scoreRef = useRef(0)
  const comboRef = useRef(0)
  const maxComboRef = useRef(0)
  const correctCountRef = useRef(0)
  const livesRef = useRef(MAX_LIVES)
  const wrongWordsRef = useRef<SlashWordItem[]>([])
  const soundEnabledRef = useRef(soundEnabled)
  const onGameEndRef = useRef(onGameEnd)

  const fruitsRef = useRef<ActiveFruit[]>([])
  const halvesRef = useRef<SlicedHalf[]>([])
  const particlesRef = useRef<JuiceParticle[]>([])
  const bannersRef = useRef<FloatingBanner[]>([])
  const trailRef = useRef<SlashTrailPoint[]>([])
  const fruitSpritesRef = useRef<Partial<Record<FruitKind, HTMLImageElement>>>({})

  // Preload 12 transparent fruit sticker PNGs
  useEffect(() => {
    if (typeof window === 'undefined') return
    for (const kind of ALL_FRUITS) {
      if (fruitSpritesRef.current[kind]) continue
      const img = new window.Image()
      img.src = `/images/fruits/${kind}.png`
      fruitSpritesRef.current[kind] = img
    }
  }, [])
  const pointerDownRef = useRef(false)
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null)
  const strokeHitIdsRef = useRef<Set<string>>(new Set())
  const strokeCorrectRollbackRef = useRef<{
    gainedScore: number
    prevCombo: number
    prevMaxCombo: number
  } | null>(null)
  const roundResolvedRef = useRef(false)
  const roundElapsedRef = useRef(0)
  const nextTimerRef = useRef<number | null>(null)
  const canvasSizeRef = useRef({ width: 820, height: 420 })

  useEffect(() => {
    if (phase === 'intro') {
      setTotalQuestions(Math.min(MAX_SLASH_WORDS, masteredWords.length))
    }
  }, [phase, masteredWords.length])

  useEffect(() => {
    soundEnabledRef.current = soundEnabled
  }, [soundEnabled])

  useEffect(() => {
    onGameEndRef.current = onGameEnd
  }, [onGameEnd])

  const clearNextTimer = useCallback(() => {
    if (nextTimerRef.current !== null) {
      window.clearTimeout(nextTimerRef.current)
      nextTimerRef.current = null
    }
  }, [])

  const finishGame = useCallback(
    (won: boolean) => {
      clearNextTimer()
      phaseRef.current = 'summary'
      setPhase('summary')
      setFeedbackToast(null)

      // Deduplicate wrongWords by id
      const uniqueWrong: SlashWordItem[] = []
      const seen = new Set<string>()
      for (const w of wrongWordsRef.current) {
        if (!seen.has(w.id)) {
          seen.add(w.id)
          uniqueWrong.push(w)
        }
      }

      const finalSummary: SlashGameSummary = {
        won,
        score: scoreRef.current,
        correctCount: correctCountRef.current,
        totalQuestions: questionsRef.current.length,
        maxCombo: maxComboRef.current,
        wrongWords: uniqueWrong,
      }
      setSummary(finalSummary)
      onGameEndRef.current(finalSummary)
    },
    [clearNextTimer],
  )

  const spawnRound = useCallback(
    (idx: number) => {
      clearNextTimer()
      const q = questionsRef.current[idx]
      if (!q) {
        finishGame(true)
        return
      }

      qIndexRef.current = idx
      setQuestionIndex(idx)
      setCurrentTarget(q.target)
      setFeedbackToast(null)

      roundResolvedRef.current = false
      roundElapsedRef.current = 0
      strokeHitIdsRef.current.clear()
      strokeCorrectRollbackRef.current = null
      halvesRef.current = []
      particlesRef.current = []

      const { width, height } = canvasSizeRef.current
      const laneWidth = width / 4
      const radius = Math.max(28, Math.min(36, Math.round(width * 0.043)))

      // Compute upward velocity so peak hits ~24%–32% from top regardless of canvas height
      const gravity = GRAVITY_BASE * (height / 420)
      const launchY = height + radius + 16

      // Stagger order randomized slightly or left-to-right 0.1s apart
      const delayOrder = shuffleArray([0, 1, 2, 3])

      fruitsRef.current = q.options.map((opt, i) => {
        const laneCenter = laneWidth * (opt.lane + 0.5)
        const maxJitter = Math.max(0, laneWidth * 0.08)
        const startX = laneCenter + (Math.random() * 2 - 1) * maxJitter
        const apexY = height * (0.21 + Math.random() * 0.11)
        const riseDistance = Math.max(140, launchY - apexY)
        const vy = -Math.sqrt(2 * gravity * riseDistance)
        // Very gentle horizontal drift that stays inside the lane
        const vx = (laneCenter - startX) * 0.18

        return {
          id: `fruit-${idx}-${i}-${opt.word.id}`,
          word: opt.word,
          isCorrect: opt.isCorrect,
          fruit: opt.fruit,
          lane: opt.lane,
          x: startX,
          y: launchY,
          vx,
          vy,
          radius,
          angle: (Math.random() - 0.5) * 0.4,
          angularVel: (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 1.1),
          launchDelayMs: delayOrder[i] * 100, // lệch nhịp 0.1s
          launched: false,
          sliced: false,
          shakeMs: 0,
          errorHighlight: false,
        }
      })
    },
    [clearNextTimer, finishGame],
  )

  const recordWrongAndAdvance = useCallback(
    (reasonText: string, wrongFruit?: ActiveFruit) => {
      if (roundResolvedRef.current) return
      roundResolvedRef.current = true

      const q = questionsRef.current[qIndexRef.current]
      if (q) {
        wrongWordsRef.current.push(q.target)
      }

      comboRef.current = 0
      setCombo(0)

      const nextLives = Math.max(0, livesRef.current - 1)
      livesRef.current = nextLives
      setLives(nextLives)

      setFeedbackToast({ type: 'wrong', text: reasonText })

      if (wrongFruit) {
        wrongFruit.shakeMs = 420
        wrongFruit.errorHighlight = true
        bannersRef.current.push({
          x: wrongFruit.x,
          y: wrongFruit.y - wrongFruit.radius - 10,
          text: '-1 ❤️',
          color: '#FB7185',
          alpha: 1,
          vy: -45,
        })
      }

      clearNextTimer()
      nextTimerRef.current = window.setTimeout(() => {
        if (nextLives <= 0) {
          finishGame(false)
        } else if (qIndexRef.current + 1 >= questionsRef.current.length) {
          finishGame(true)
        } else {
          spawnRound(qIndexRef.current + 1)
        }
      }, WRONG_PAUSE_MS)
    },
    [clearNextTimer, finishGame, spawnRound],
  )

  const handleCorrectHit = useCallback(
    (hitFruit: ActiveFruit) => {
      if (roundResolvedRef.current) return
      roundResolvedRef.current = true
      hitFruit.sliced = true

      const prevCombo = comboRef.current
      const prevMaxCombo = maxComboRef.current
      const nextCombo = prevCombo + 1
      comboRef.current = nextCombo
      if (nextCombo > maxComboRef.current) maxComboRef.current = nextCombo
      setCombo(nextCombo)

      const gained = 100 + Math.max(0, nextCombo - 1) * 20
      scoreRef.current += gained
      setScore(scoreRef.current)
      correctCountRef.current += 1
      strokeCorrectRollbackRef.current = {
        gainedScore: gained,
        prevCombo,
        prevMaxCombo,
      }

      setFeedbackToast({
        type: 'correct',
        text: `Chính xác! ${hitFruit.word.ko} (+${gained} điểm)`,
      })

      // Split into 2 halves
      halvesRef.current.push(
        {
          x: hitFruit.x - 6,
          y: hitFruit.y,
          vx: -115 - Math.random() * 45,
          vy: Math.min(-90, hitFruit.vy * 0.4 - 60),
          radius: hitFruit.radius,
          angle: hitFruit.angle,
          angularVel: -4.2,
          fruit: hitFruit.fruit,
          side: -1,
          alpha: 1,
        },
        {
          x: hitFruit.x + 6,
          y: hitFruit.y,
          vx: 115 + Math.random() * 45,
          vy: Math.min(-90, hitFruit.vy * 0.4 - 60),
          radius: hitFruit.radius,
          angle: hitFruit.angle,
          angularVel: 4.2,
          fruit: hitFruit.fruit,
          side: 1,
          alpha: 1,
        },
      )

      // Juice particles
      const juiceColor = FRUIT_JUICE_COLORS[hitFruit.fruit]
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2
        const spd = 70 + Math.random() * 190
        particlesRef.current.push({
          x: hitFruit.x,
          y: hitFruit.y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 40,
          radius: 3 + Math.random() * 4.5,
          color: i % 3 === 0 ? '#C084FC' : juiceColor,
          alpha: 1,
        })
      }

      // Floating score banner
      bannersRef.current.push({
        x: hitFruit.x,
        y: hitFruit.y - hitFruit.radius - 12,
        text: nextCombo >= 2 ? `+${gained}  🔥x${nextCombo}` : `+${gained}`,
        color: '#34D399',
        alpha: 1,
        vy: -55,
      })

      if (soundEnabledRef.current) {
        speakKoreanWord(hitFruit.word.ko)
      }

      clearNextTimer()
      nextTimerRef.current = window.setTimeout(() => {
        if (qIndexRef.current + 1 >= questionsRef.current.length) {
          finishGame(true)
        } else {
          spawnRound(qIndexRef.current + 1)
        }
      }, HIT_PAUSE_MS)
    },
    [clearNextTimer, finishGame, spawnRound],
  )

  const checkHitsAlongSegment = useCallback(
    (x1: number, y1: number, x2: number, y2: number, isClick: boolean) => {
      if (phaseRef.current !== 'playing') return
      // Cho phép tiếp tục bắt lỗi Multi-slash nếu cùng 1 đường kéo vừa chém trúng quả đúng rồi quẹt tiếp sang quả thứ 2
      if (roundResolvedRef.current && !strokeCorrectRollbackRef.current) return

      const hitInThisStep: ActiveFruit[] = []
      for (const f of fruitsRef.current) {
        if (!f.launched || f.sliced) continue
        // Hitbox covers fruit circle + horizontal label tag below it
        const dFruit = distPointToSegment(f.x, f.y, x1, y1, x2, y2)
        const labelCenterY = f.y + f.radius + 20
        const dLabel = distPointToSegment(f.x, labelCenterY, x1, y1, x2, y2)
        const hitRadius = isClick ? f.radius + 14 : f.radius + 8
        if (dFruit <= hitRadius || dLabel <= 28) {
          hitInThisStep.push(f)
          strokeHitIdsRef.current.add(f.id)
        }
      }

      if (hitInThisStep.length === 0) return

      // Anti-spam Multi-slash: chạm >= 2 quả cùng lúc trong 1 đường chém -> Hủy kết quả đúng (nếu có) & tính là SAI
      if (strokeHitIdsRef.current.size >= 2 || hitInThisStep.length >= 2) {
        if (strokeCorrectRollbackRef.current) {
          const rb = strokeCorrectRollbackRef.current
          scoreRef.current = Math.max(0, scoreRef.current - rb.gainedScore)
          setScore(scoreRef.current)
          comboRef.current = rb.prevCombo
          maxComboRef.current = rb.prevMaxCombo
          correctCountRef.current = Math.max(0, correctCountRef.current - 1)
          strokeCorrectRollbackRef.current = null
          roundResolvedRef.current = false
          clearNextTimer()
        }
        const wrongTarget = hitInThisStep.find((f) => !f.isCorrect) || hitInThisStep[0]
        recordWrongAndAdvance('Quẹt trúng nhiều quả cùng lúc! Hãy chém chính xác 1 quả.', wrongTarget)
        return
      }

      if (roundResolvedRef.current) return

      const onlyHit = hitInThisStep[0]
      if (onlyHit.isCorrect) {
        handleCorrectHit(onlyHit)
      } else {
        recordWrongAndAdvance(
          `Chém nhầm "${onlyHit.word.ko}" (${onlyHit.word.meaning})!`,
          onlyHit,
        )
      }
    },
    [clearNextTimer, handleCorrectHit, recordWrongAndAdvance],
  )

  const startGame = useCallback(() => {
    if (masteredWords.length < MIN_SLASH_WORDS) return
    clearNextTimer()

    const built = buildRoundQuestions(masteredWords, allDeckWords, fallbackDistractorPool)
    questionsRef.current = built
    setTotalQuestions(built.length)

    scoreRef.current = 0
    comboRef.current = 0
    maxComboRef.current = 0
    correctCountRef.current = 0
    livesRef.current = MAX_LIVES
    wrongWordsRef.current = []
    bannersRef.current = []
    trailRef.current = []
    strokeCorrectRollbackRef.current = null

    setScore(0)
    setCombo(0)
    setLives(MAX_LIVES)
    setSummary(null)
    phaseRef.current = 'playing'
    setPhase('playing')

    spawnRound(0)
  }, [allDeckWords, clearNextTimer, fallbackDistractorPool, masteredWords, spawnRound])

  // Pointer handlers bound to Canvas
  const getCanvasPoint = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }, [canvasRef])

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (phaseRef.current !== 'playing') return
      const pt = getCanvasPoint(e)
      if (!pt) return
      e.currentTarget.setPointerCapture?.(e.pointerId)
      pointerDownRef.current = true
      lastPointerRef.current = pt
      strokeHitIdsRef.current.clear()
      trailRef.current.push({ x: pt.x, y: pt.y, createdAt: performance.now() })

      // Support direct click / tap for laptop touchpad users
      checkHitsAlongSegment(pt.x, pt.y, pt.x, pt.y, true)
    },
    [checkHitsAlongSegment, getCanvasPoint],
  )

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!pointerDownRef.current || phaseRef.current !== 'playing') return
      const pt = getCanvasPoint(e)
      if (!pt) return
      const prev = lastPointerRef.current || pt
      trailRef.current.push({ x: pt.x, y: pt.y, createdAt: performance.now() })
      checkHitsAlongSegment(prev.x, prev.y, pt.x, pt.y, false)
      lastPointerRef.current = pt
    },
    [checkHitsAlongSegment, getCanvasPoint],
  )

  const handlePointerUp = useCallback(() => {
    pointerDownRef.current = false
    lastPointerRef.current = null
    strokeHitIdsRef.current.clear()
    strokeCorrectRollbackRef.current = null
  }, [])

  // ResizeObserver + 60fps Canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const updateCanvasResolution = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const w = Math.max(320, Math.floor(rect.width))
      const h = Math.max(340, Math.floor(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      canvasSizeRef.current = { width: w, height: h }
    }

    updateCanvasResolution()
    const ro = new ResizeObserver(updateCanvasResolution)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    let rafId = 0
    let lastTime = performance.now()

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      const { width, height } = canvasSizeRef.current
      const gravity = GRAVITY_BASE * (height / 420)

      // 1. Draw arena background (deep indigo-slate with subtle notebook grid)
      const grad = ctx.createLinearGradient(0, 0, 0, height)
      grad.addColorStop(0, '#131C34')
      grad.addColorStop(1, '#1A1B3A')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Subtle grid lines matching HANGO aesthetic
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)'
      ctx.lineWidth = 1
      const gridStep = 32
      for (let gx = gridStep; gx < width; gx += gridStep) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, height)
        ctx.stroke()
      }
      for (let gy = gridStep; gy < height; gy += gridStep) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(width, gy)
        ctx.stroke()
      }

      // Faint lane dividers (4 lanes)
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.12)'
      ctx.setLineDash([5, 7])
      for (let l = 1; l < 4; l++) {
        const lx = (width / 4) * l
        ctx.beginPath()
        ctx.moveTo(lx, 12)
        ctx.lineTo(lx, height - 12)
        ctx.stroke()
      }
      ctx.setLineDash([])

      if (phaseRef.current === 'playing') {
        roundElapsedRef.current += dt * 1000

        let allFallen = true
        for (const f of fruitsRef.current) {
          if (!f.launched) {
            if (roundElapsedRef.current >= f.launchDelayMs) {
              f.launched = true
            } else {
              allFallen = false
              continue
            }
          }

          if (!f.sliced) {
            f.x += f.vx * dt
            f.y += f.vy * dt
            f.vy += gravity * dt
            f.angle += f.angularVel * dt
            if (f.shakeMs > 0) f.shakeMs = Math.max(0, f.shakeMs - dt * 1000)

            // Keep inside its lane safely
            const laneLeft = (width / 4) * f.lane + f.radius + 6
            const laneRight = (width / 4) * (f.lane + 1) - f.radius - 6
            if (f.x < laneLeft) {
              f.x = laneLeft
              f.vx = Math.abs(f.vx)
            } else if (f.x > laneRight) {
              f.x = laneRight
              f.vx = -Math.abs(f.vx)
            }

            if (f.y < height + f.radius + 70) {
              allFallen = false
            }

            // Draw fruit (rotated)
            const shakeOffset =
              f.shakeMs > 0 ? Math.sin(now * 0.065) * 9 : 0

            ctx.save()
            ctx.translate(f.x + shakeOffset, f.y)
            if (f.errorHighlight) {
              ctx.beginPath()
              ctx.arc(0, 0, f.radius + 8, 0, Math.PI * 2)
              ctx.fillStyle = 'rgba(244, 63, 94, 0.28)'
              ctx.fill()
              ctx.strokeStyle = '#FB7185'
              ctx.lineWidth = 2.5
              ctx.stroke()
            }
            ctx.rotate(f.angle)
            drawFruitGraphic(ctx, f.fruit, f.radius, fruitSpritesRef.current)
            ctx.restore()

            // Draw ALWAYS-HORIZONTAL Korean Label Tag beneath fruit
            ctx.save()
            const koText = f.word.ko
            const fontSize = width < 520 ? 15 : 18
            ctx.font = `800 ${fontSize}px "Pretendard", "Noto Sans KR", "Malgun Gothic", sans-serif`
            const metrics = ctx.measureText(koText)
            const padX = 14
            const tagW = Math.min(width / 4 - 10, Math.max(66, metrics.width + padX * 2))
            const tagH = fontSize + 14
            const tagX = f.x + shakeOffset - tagW / 2
            const tagY = f.y + f.radius + 8

            // Drop shadow
            ctx.shadowColor = 'rgba(0, 0, 0, 0.45)'
            ctx.shadowBlur = 10
            ctx.shadowOffsetY = 3

            drawRoundedRect(ctx, tagX, tagY, tagW, tagH, 10)
            ctx.fillStyle = f.errorHighlight ? '#9F1239' : '#0F172A'
            ctx.fill()

            ctx.shadowBlur = 0
            ctx.shadowOffsetY = 0
            ctx.lineWidth = 2
            ctx.strokeStyle = f.errorHighlight ? '#FDA4AF' : 'rgba(167, 139, 250, 0.78)'
            ctx.stroke()

            ctx.fillStyle = '#FFFFFF'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText(koText, f.x + shakeOffset, tagY + tagH / 2 + 1, tagW - 10)
            ctx.restore()
          }
        }

        // Timeout check: all 4 fruits fell off bottom without slicing correct fruit
        if (allFallen && !roundResolvedRef.current && roundElapsedRef.current > 700) {
          const targetKo = questionsRef.current[qIndexRef.current]?.target.ko || ''
          recordWrongAndAdvance(`Bỏ lỡ! Đáp án đúng là "${targetKo}".`)
        }
      }

      // 2. Update & draw sliced halves
      for (let i = halvesRef.current.length - 1; i >= 0; i--) {
        const h = halvesRef.current[i]
        h.x += h.vx * dt
        h.y += h.vy * dt
        h.vy += gravity * dt
        h.angle += h.angularVel * dt
        h.alpha = Math.max(0, h.alpha - dt * 1.15)
        if (h.alpha <= 0 || h.y > height + 100) {
          halvesRef.current.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = h.alpha
        ctx.translate(h.x, h.y)
        ctx.rotate(h.angle)
        drawFruitGraphic(ctx, h.fruit, h.radius, fruitSpritesRef.current, h.side)
        ctx.restore()
      }

      // 3. Update & draw juice particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i]
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.vy += gravity * 0.55 * dt
        p.alpha = Math.max(0, p.alpha - dt * 1.8)
        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
        ctx.restore()
      }

      // 4. Update & draw floating score/penalty banners
      for (let i = bannersRef.current.length - 1; i >= 0; i--) {
        const b = bannersRef.current[i]
        b.y += b.vy * dt
        b.alpha = Math.max(0, b.alpha - dt * 1.25)
        if (b.alpha <= 0) {
          bannersRef.current.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = b.alpha
        ctx.font = '800 18px "Pretendard", system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillStyle = b.color
        ctx.shadowColor = 'rgba(0,0,0,0.6)'
        ctx.shadowBlur = 6
        ctx.fillText(b.text, b.x, b.y)
        ctx.restore()
      }

      // 5. Prune & draw glowing neon purple / pastel pink slash trail
      trailRef.current = trailRef.current.filter((pt) => now - pt.createdAt <= TRAIL_LIFETIME_MS)
      if (trailRef.current.length >= 2) {
        ctx.save()
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        for (let i = 1; i < trailRef.current.length; i++) {
          const p0 = trailRef.current[i - 1]
          const p1 = trailRef.current[i]
          const life = 1 - (now - p1.createdAt) / TRAIL_LIFETIME_MS
          if (life <= 0) continue

          // Outer purple-pink glow
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(168, 85, 247, ${life * 0.75})`
          ctx.lineWidth = Math.max(2, life * 14)
          ctx.shadowColor = '#EC4899'
          ctx.shadowBlur = 14
          ctx.stroke()

          // Inner bright pastel pink core
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(251, 207, 232, ${life})`
          ctx.lineWidth = Math.max(1.5, life * 5)
          ctx.shadowBlur = 0
          ctx.stroke()
        }
        ctx.restore()
      }

      rafId = window.requestAnimationFrame(renderFrame)
    }

    rafId = window.requestAnimationFrame(renderFrame)

    return () => {
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
      clearNextTimer()
    }
  }, [canvasRef, clearNextTimer, recordWrongAndAdvance])

  return {
    phase,
    questionIndex,
    totalQuestions,
    currentTarget,
    score,
    combo,
    lives,
    maxLives: MAX_LIVES,
    feedbackToast,
    summary,
    startGame,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  }
}
