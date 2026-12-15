export type AiLanguageCode = 'vi' | 'en' | 'ko' | 'ja' | 'zh'

export interface AiLanguageOption {
  code: AiLanguageCode
  label: string
  shortLabel: string
  promptName: string
  speechLocale: string
}

export const AI_LANGUAGES: AiLanguageOption[] = [
  {
    code: 'vi',
    label: 'Tiếng Việt',
    shortLabel: 'VI',
    promptName: 'Vietnamese',
    speechLocale: 'vi-VN',
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    promptName: 'English',
    speechLocale: 'en-US',
  },
  {
    code: 'ko',
    label: '한국어 (Korean)',
    shortLabel: 'KO',
    promptName: 'Korean',
    speechLocale: 'ko-KR',
  },
  {
    code: 'ja',
    label: '日本語 (Japanese)',
    shortLabel: 'JA',
    promptName: 'Japanese',
    speechLocale: 'ja-JP',
  },
  {
    code: 'zh',
    label: '中文 (Chinese)',
    shortLabel: 'ZH',
    promptName: 'Simplified Chinese',
    speechLocale: 'zh-CN',
  },
]

export function normalizeAiLanguage(code?: string | null): AiLanguageCode {
  const normalized = String(code || '').trim().toLowerCase()
  if (normalized === 'en' || normalized === 'ko' || normalized === 'ja' || normalized === 'zh') {
    return normalized
  }
  return 'vi'
}

export function getAiLanguageMeta(code?: string | null): AiLanguageOption {
  const valid = normalizeAiLanguage(code)
  return AI_LANGUAGES.find((item) => item.code === valid) || AI_LANGUAGES[0]
}
