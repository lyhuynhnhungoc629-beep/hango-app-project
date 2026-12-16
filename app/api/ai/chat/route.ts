import { NextResponse } from 'next/server'
import { getAiLanguageMeta, normalizeAiLanguage, type AiLanguageCode } from '@/lib/ai/languages'
import { checkRateLimit, getClientRateLimitKey } from '@/lib/backend/rate-limit'
import { authenticateRequest } from '@/lib/backend/user-store'
import {
  ROLEPLAY_SCENARIOS,
  generateRichRoleplayReply,
  type RoleplayReplyResult,
} from '@/lib/ai/roleplay-bank'

async function callGeminiRoleplay(
  scenarioId: string,
  message: string,
  history: Array<{ role: string; ko: string }>,
  language: AiLanguageCode,
): Promise<RoleplayReplyResult | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) return null

  const meta = ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0]
  const langMeta = getAiLanguageMeta(language)
  const systemPrompt = `Bạn đang đóng vai: ${meta.aiRole} trong tình huống "${meta.title}" (trình độ ${meta.level}) trên ứng dụng học tiếng Hàn HANGO.
Hãy trả lời tự nhiên bằng tiếng Hàn, kèm bản dịch và giải thích/góp ý sửa lỗi ngữ pháp bằng ${langMeta.promptName} (${langMeta.label}), cùng 2–3 gợi ý câu trả lời tiếp theo sát mạch hội thoại.
Nếu học viên nhắn bằng ${langMeta.promptName} hoặc ngôn ngữ khác, vẫn phản hồi bằng tiếng Hàn phù hợp ngữ cảnh và giải thích rõ bằng ${langMeta.promptName}.
CHỈ trả về JSON hợp lệ theo cấu trúc:
{
  "reply": { "ko": "Câu trả lời tiếng Hàn tự nhiên", "vi": "Bản dịch bằng ${langMeta.promptName}" },
  "tip": { "text": "Góp ý sửa lỗi ngắn bằng ${langMeta.promptName} (bỏ field tip nếu câu đã chuẩn)", "wrong": "câu sai", "right": "câu sửa" },
  "suggestions": [
    { "ko": "Gợi ý 1 tiếng Hàn", "vi": "Nghĩa bằng ${langMeta.promptName}" },
    { "ko": "Gợi ý 2 tiếng Hàn", "vi": "Nghĩa bằng ${langMeta.promptName}" }
  ]
}`

  const contents = [
    ...history.slice(-6).map((h) => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.ko }],
    })),
    { role: 'user', parts: [{ text: message }] },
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
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.65,
            responseMimeType: 'application/json',
          },
        }),
      },
    )
    if (!res.ok) return null
    const json = await res.json()
    const raw = String(json?.candidates?.[0]?.content?.parts?.[0]?.text || '')
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim()
    if (!raw) return null

    const parsed = JSON.parse(raw) as {
      reply?: { ko?: string; vi?: string }
      tip?: { text?: string; wrong?: string; right?: string }
      suggestions?: Array<{ ko?: string; vi?: string }>
    }
    if (!parsed.reply?.ko) return null

    const suggestions = Array.isArray(parsed.suggestions)
      ? parsed.suggestions
          .filter((s) => s?.ko && s?.vi)
          .slice(0, 3)
          .map((s) => ({ ko: String(s.ko), vi: String(s.vi) }))
      : meta.quickReplies

    return {
      reply: {
        ko: String(parsed.reply.ko).trim(),
        vi: String(parsed.reply.vi || '').trim(),
      },
      tip: parsed.tip?.text
        ? {
            text: String(parsed.tip.text).trim(),
            wrong: parsed.tip.wrong ? String(parsed.tip.wrong).trim() : undefined,
            right: parsed.tip.right ? String(parsed.tip.right).trim() : undefined,
          }
        : undefined,
      suggestions: suggestions.length > 0 ? suggestions : meta.quickReplies,
      engine: 'gemini-ai',
    }
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function callFastApiRoleplay(
  scenarioId: string,
  message: string,
  history: Array<{ role: string; ko: string }>,
  language: AiLanguageCode,
): Promise<RoleplayReplyResult | null> {
  const baseUrl = (process.env.FASTAPI_AI_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')
  const meta = ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0]
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 7000)

  try {
    const res = await fetch(`${baseUrl}/ai/chat`, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scenario: scenarioId,
        scenarioTitle: meta.title,
        aiRole: meta.aiRole,
        userMessage: message,
        learnerLevel: meta.level,
        language,
        history: history.slice(-6).map((h) => ({ role: h.role, text: h.ko })),
      }),
    })
    if (!res.ok) return null
    const data = (await res.json()) as {
      ok?: boolean
      reply?: string
      translation?: string
      grammarTip?: string
      suggestions?: string[]
    }
    if (!data?.ok || !data.reply) return null

    const suggestions = Array.isArray(data.suggestions)
      ? data.suggestions
          .filter((s) => typeof s === 'string' && s.trim())
          .slice(0, 3)
          .map((s) => ({ ko: s.trim(), vi: 'Gợi ý từ Python FastAPI AI' }))
      : meta.quickReplies

    return {
      reply: {
        ko: data.reply.trim(),
        vi: String(data.translation || '').trim(),
      },
      tip: data.grammarTip?.trim()
        ? { text: data.grammarTip.trim() }
        : undefined,
      suggestions: suggestions.length > 0 ? suggestions : meta.quickReplies,
      engine: 'gemini-ai',
    }
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      scenarioId?: string
      message?: string
      language?: string
      history?: Array<{ role: string; ko: string }>
    }
    const scenarioId = String(body.scenarioId || 'restaurant')
    const language = normalizeAiLanguage(body.language)
    const message = String(body.message || '').trim()
    if (!message) {
      return NextResponse.json({ success: false, error: 'Thiếu nội dung tin nhắn.' }, { status: 400 })
    }

    const history = Array.isArray(body.history) ? body.history : []
    const auth = await authenticateRequest(request)
    const rateKey = getClientRateLimitKey(request, auth.ok ? auth.user.uid : null)
    const rate = checkRateLimit(`ai-chat:${rateKey}`, 25, 60_000)
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Bạn gửi quá nhanh. Vui lòng thử lại sau ${rate.retryAfterSeconds} giây.`,
        },
        { status: 429 },
      )
    }

    // Chỉ gọi Gemini / FastAPI khi đã xác thực; khách chưa đăng nhập dùng bộ phản hồi cục bộ để bảo vệ quota API
    let fastApiRes: RoleplayReplyResult | null = null
    let aiRes: RoleplayReplyResult | null = null
    if (auth.ok) {
      fastApiRes = await callFastApiRoleplay(scenarioId, message, history, language)
      aiRes = fastApiRes ?? (await callGeminiRoleplay(scenarioId, message, history, language))
    }
    const result = aiRes ?? generateRichRoleplayReply(scenarioId, message, history.length, language)

    return NextResponse.json({
      success: true,
      service: fastApiRes ? 'python-fastapi' : 'nextjs-direct',
      ...result,
    })
  } catch {
    return NextResponse.json({
      success: true,
      ...generateRichRoleplayReply('restaurant', '', 0),
    })
  }
}
