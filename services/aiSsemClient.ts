import type { AiReplyPayload, ChatMessage, ChatMode, StudyContext } from '@/components/ai-ssem/aiSsemTypes'
import { getFallbackAiSsemReply } from '@/components/ai-ssem/aiSsemFallback'
import type { AiLanguageCode } from '@/lib/ai/languages'

export async function fetchAiSsemReply(params: {
  mode: ChatMode
  message: string
  context: StudyContext
  history: Pick<ChatMessage, 'role' | 'text'>[]
  language?: AiLanguageCode
  token?: string | null
}): Promise<AiReplyPayload> {
  try {
    const res = await fetch('/api/ai-ssem', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(params.token ? { Authorization: `Bearer ${params.token}` } : {}),
      },
      body: JSON.stringify({
        mode: params.mode,
        message: params.message,
        context: params.context,
        language: params.language || 'vi',
        history: params.history.slice(-6),
      }),
    })

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }

    const data = await res.json()
    if (!data || typeof data.text !== 'string') {
      throw new Error('Invalid AI payload')
    }

    return {
      text: data.text,
      steps: Array.isArray(data.steps) ? data.steps : undefined,
      actions: Array.isArray(data.actions) ? data.actions.slice(0, 3) : undefined,
      engine: data.engine === 'gemini-ai' ? 'gemini-ai' : 'rule-fallback',
    }
  } catch {
    return getFallbackAiSsemReply(params.mode, params.message, params.context, params.language || 'vi')
  }
}
