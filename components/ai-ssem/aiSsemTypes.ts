export type ChatMode = 'guide' | 'practice'

export type AiSsemActionType =
  | 'start_pomodoro'
  | 'open_quiz'
  | 'open_flashcard'
  | 'practice_vowels'
  | 'save_flashcard'

export interface AiSsemAction {
  id: string
  label: string
  actionType: AiSsemActionType
  payload?: string
}

export interface StudyContext {
  currentRoute: string
  levelBadge?: string
  levelTitle?: string
  lessonId?: number
  lessonNumber?: number
  lessonTitle?: string
  progressPercent: number
  pendingItems: string[]
  weakPoints: string[]
  dueFlashcardsCount: number
  pomodoroStatus: 'idle' | 'running' | 'paused' | 'break'
  remainingSeconds: number
  userXp?: number
  userStreak?: number
}

export interface AiReplyPayload {
  text: string
  steps?: string[]
  actions?: AiSsemAction[]
  engine?: 'gemini-ai' | 'rule-fallback'
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  mode: ChatMode
  text: string
  steps?: string[]
  actions?: AiSsemAction[]
  timestamp: string
  engine?: 'gemini-ai' | 'rule-fallback'
}
