import { NextResponse } from 'next/server'
import { normalizeAiLanguage, type AiLanguageCode } from '@/lib/ai/languages'
import { checkRateLimit, getClientRateLimitKey } from '@/lib/backend/rate-limit'
import { authenticateRequest } from '@/lib/backend/user-store'
import { buildSystemPrompt, HANGO_KNOWLEDGE } from '@/components/ai-ssem/hangoKnowledge'
import { getFallbackAiSsemReply } from '@/components/ai-ssem/aiSsemFallback'
import type {
  AiReplyPayload,
  AiSsemAction,
  AiSsemActionType,
  ChatMode,
  StudyContext,
} from '@/components/ai-ssem/aiSsemTypes'

const ALLOWED_ACTIONS: Set<AiSsemActionType> = new Set([
  'start_pomodoro',
  'open_quiz',
  'open_flashcard',
  'practice_vowels',
  'save_flashcard',
])

function sanitizeActions(raw: unknown): AiSsemAction[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const cleaned: AiSsemAction[] = []
  for (let i = 0; i < raw.length && cleaned.length < 3; i++) {
    const item = raw[i] as Record<string, unknown> | null
    if (!item || typeof item !== 'object') continue
    const actionType = String(item.actionType || '') as AiSsemActionType
    const label = String(item.label || '').trim()
    if (!ALLOWED_ACTIONS.has(actionType) || !label) continue
    cleaned.push({
      id: String(item.id || `act-${Date.now()}-${i}`),
      label: label.slice(0, 60),
      actionType,
      payload: item.payload !== undefined ? String(item.payload) : undefined,
    })
  }
  return cleaned.length > 0 ? cleaned : undefined
}

async function callGeminiAiSsem(
  mode: ChatMode,
  message: string,
  context: StudyContext,
  history: Array<{ role: 'user' | 'assistant'; text: string }>,
  language: AiLanguageCode,
): Promise<AiReplyPayload | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) return null

  const systemPrompt = buildSystemPrompt(
    mode,
    JSON.stringify(context),
    JSON.stringify(HANGO_KNOWLEDGE),
    language,
  )

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    })),
    {
      role: 'user',
      parts: [{ text: message }],
    },
  ]

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8500)

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents,
          generationConfig: {
            temperature: mode === 'guide' ? 0.3 : 0.6,
            responseMimeType: 'application/json',
          },
        }),
      },
    )

    if (!res.ok) return null
    const json = await res.json()
    const rawText: string = json?.candidates?.[0]?.content?.parts?.[0]?.text || ''
    if (!rawText) return null

    const cleanedText = rawText
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim()

    const parsed = JSON.parse(cleanedText) as Record<string, unknown>
    if (!parsed || typeof parsed.text !== 'string' || !parsed.text.trim()) {
      return null
    }

    const steps = Array.isArray(parsed.steps)
      ? parsed.steps
          .map((s) => String(s || '').trim())
          .filter(Boolean)
          .slice(0, 4)
      : undefined

    return {
      text: parsed.text.trim(),
      steps: steps && steps.length > 0 ? steps : undefined,
      actions: sanitizeActions(parsed.actions),
      engine: 'gemini-ai',
    }
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function callFastApiAiSsem(
  mode: ChatMode,
  message: string,
  context: StudyContext,
  history: Array<{ role: 'user' | 'assistant'; text: string }>,
  language: AiLanguageCode,
): Promise<AiReplyPayload | null> {
  const baseUrl = (process.env.FASTAPI_AI_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 7000)

  try {
    const res = await fetch(`${baseUrl}/ai/ssem`, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode,
        message,
        context,
        language,
        history: history.slice(-6),
      }),
    })
    if (!res.ok) return null
    const data = (await res.json()) as {
      ok?: boolean
      text?: string
      steps?: unknown
      actions?: unknown
    }
    if (!data?.ok || !data.text?.trim()) return null

    const steps = Array.isArray(data.steps)
      ? data.steps.map((s) => String(s || '').trim()).filter(Boolean).slice(0, 4)
      : undefined

    return {
      text: data.text.trim(),
      steps: steps && steps.length > 0 ? steps : undefined,
      actions: sanitizeActions(data.actions),
      engine: 'gemini-ai',
    }
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * POST /api/ai-ssem
 * Trợ lý học tập AI 쌤 (2 chế độ: guide / practice) — ưu tiên Python FastAPI Microservice, tự động fallback
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      mode?: ChatMode
      message?: string
      language?: string
      context?: Partial<StudyContext>
      history?: Array<{ role: 'user' | 'assistant'; text: string }>
    }

    const mode: ChatMode = body.mode === 'practice' ? 'practice' : 'guide'
    const language = normalizeAiLanguage(body.language)
    const message = String(body.message || '').trim()
    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Vui lòng nhập câu hỏi hoặc nội dung luyện tập.' },
        { status: 400 },
      )
    }

    const context: StudyContext = {
      currentRoute: String(body.context?.currentRoute || '/'),
      levelBadge: body.context?.levelBadge,
      levelTitle: body.context?.levelTitle,
      lessonId: body.context?.lessonId,
      lessonNumber: body.context?.lessonNumber,
      lessonTitle: body.context?.lessonTitle,
      progressPercent: Number(body.context?.progressPercent) || 0,
      pendingItems: Array.isArray(body.context?.pendingItems)
        ? body.context!.pendingItems.map(String).slice(0, 5)
        : [],
      weakPoints: Array.isArray(body.context?.weakPoints)
        ? body.context!.weakPoints.map(String).slice(0, 5)
        : [],
      dueFlashcardsCount: Number(body.context?.dueFlashcardsCount) || 0,
      pomodoroStatus: body.context?.pomodoroStatus || 'idle',
      remainingSeconds: Number(body.context?.remainingSeconds) || 1500,
      userXp: body.context?.userXp,
      userStreak: body.context?.userStreak,
    }

    const history = Array.isArray(body.history) ? body.history.slice(-6) : []
    const auth = await authenticateRequest(request)
    const rateKey = getClientRateLimitKey(request, auth.ok ? auth.user.uid : null)
    const rate = checkRateLimit(`ai-ssem:${rateKey}`, 25, 60_000)
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Bạn gửi quá nhanh. Vui lòng thử lại sau ${rate.retryAfterSeconds} giây.`,
        },
        { status: 429 },
      )
    }

    let fastApiReply: AiReplyPayload | null = null
    let aiReply: AiReplyPayload | null = null
    if (auth.ok) {
      fastApiReply = await callFastApiAiSsem(mode, message, context, history, language)
      aiReply = fastApiReply ?? (await callGeminiAiSsem(mode, message, context, history, language))
    }
    const reply = aiReply ?? getFallbackAiSsemReply(mode, message, context, language)

    return NextResponse.json({
      success: true,
      service: fastApiReply ? 'python-fastapi' : 'nextjs-direct',
      ...reply,
    })
  } catch {
    return NextResponse.json(
      getFallbackAiSsemReply('guide', '', {
        currentRoute: '/',
        progressPercent: 0,
        pendingItems: [],
        weakPoints: [],
        dueFlashcardsCount: 0,
        pomodoroStatus: 'idle',
        remainingSeconds: 1500,
      }),
    )
  }
}
