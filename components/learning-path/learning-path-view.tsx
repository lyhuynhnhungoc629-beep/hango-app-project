'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Database,
  FileText,
  Flag,
  Headphones,
  Layers,
  Loader2,
  Lock,
  PenTool,
  Plus,
  Printer,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Sparkles,
  Timer,
  Unlock,
  Users,
  Volume2,
  X,
  Zap,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { usePomodoro } from '@/lib/pomodoro-context'
import { InlineOlyPad, type OlyCharItem } from '@/components/learning-path/inline-oly-pad'
import { cn } from '@/lib/utils'
import { AdminCurriculumModal } from './admin-curriculum-modal'
import { StudentTrackingModal, type StudentTrackingItem } from './student-tracking-modal'

type UnlockStatus = 'Locked' | 'Available' | 'InProgress' | 'Completed'
type ViewMode = 'all' | 'stage' | 'lesson'

interface LevelItem {
  levelId: number
  levelCode: string
  badgeText: string
  badgeColor: string
  title: string
  topikLevel: string
  textbookName: string
  description: string
  skills: string[]
  displayOrder: number
  topicsCount: number
  lessonsCount: number
  unlockStatus: UnlockStatus
  unlockStatusLabelVi: string
  completedLessonsCount: number
  progressPercent: number
  unlockRule: {
    requiredCompletedLessonsPercent: number
    minAverageQuizScorePercent: number
  }
}

interface ContentSourceItem {
  SourceId: number
  SourceCode: string
  SourceName: string
  DatasetOrApiName: string
  SourceUrl: string
  DataType: string
  VerifiedRecordCount: number
  DataFormat: string
  TargetLevels: string
  LicenseName: string
  AuthorOrOrganization: string
  TargetTable: string
  AvailabilityStatus: string
  Notes: string | null
}

interface TopicLessonActivityTag {
  title: string
  activityType: string
  displayOrder: number
}

interface TopicLessonItem {
  lessonId: number
  lessonCode: string
  lessonNumber: number
  title: string
  subtitle: string
  learningObjective: string
  estimatedMinutes: number
  displayOrder: number
  status?: string
  isAiCompiled: boolean
  needsExpertReview: boolean
  unlockStatus: UnlockStatus
  unlockStatusLabelVi: string
  completedRequiredActivities: number
  totalRequiredActivities: number
  bestQuizScorePercent: number
  quizAttemptsCount: number
  progressPercent: number
  activities?: TopicLessonActivityTag[]
}

interface TopicItem {
  topicId: number
  topicCode: string
  title: string
  description: string
  displayOrder: number
  lessonsCount: number
  lessons: TopicLessonItem[]
}

interface LessonDetailData {
  lesson: {
    lessonId: number
    lessonCode: string
    lessonNumber: number
    levelId: number
    levelDisplayOrder?: number
    levelTitle: string
    levelBadge: string
    totalLessonsInLevel?: number
    topicId: number
    topicTitle: string
    title: string
    subtitle: string
    learningObjective: string
    estimatedMinutes: number
    isAiCompiled: boolean
    needsExpertReview: boolean
    unlockStatus: UnlockStatus
    unlockStatusLabelVi: string
    completedRequiredActivities: number
    totalRequiredActivities: number
    bestQuizScorePercent: number
    quizAttemptsCount: number
    progressPercent: number
    canTakeFinalQuiz: boolean
    completionRule: {
      requireAllMandatoryActivities: boolean
      requireFinalQuizPass: boolean
      minQuizPassPercent: number
      allowUnlimitedRetakes: boolean
    }
  }
  sections: Array<{
    sectionId: number
    sectionCode: string
    sectionType: string
    title: string
    contentMd: string
    examples: Array<{ ko: string; roman?: string; vi: string }>
    displayOrder: number
  }>
  previousKnowledge?: {
    jamos: Array<{ ko: string; roman?: string; vi: string; lessonNumber: number; lessonTitle: string }>
    vocabularies: Array<{
      vocabId: number
      vocabCode: string
      ko: string
      hanja: string | null
      roman: string
      vi: string
      pos: string
      exKo: string
      exVi: string
      topikLevel: string
    }>
  }
  vocabularies: Array<{
    vocabId: number
    vocabCode: string
    ko: string
    hanja: string | null
    roman: string
    vi: string
    pos: string
    exKo: string
    exVi: string
    topikLevel: string
  }>
  grammars: Array<{
    grammarId: number
    grammarCode: string
    pattern: string
    meaningVi: string
    usage: string
    conjugation: string
    exKo: string
    exVi: string
  }>
  resources: Array<{
    resourceId: number
    resourceCode: string
    resourceType: string
    title: string
    description: string
    resourceUrl: string
    targetChars: string[]
  }>
  activities: Array<{
    activityId: number
    activityCode: string
    activityType: string
    title: string
    description: string
    isRequired: boolean
    exerciseId: number | null
    resourceId: number | null
    displayOrder: number
    xpReward: number
    isCompleted: boolean
    scorePercent: number | null
    completedAt: string | null
  }>
  exercises: Array<{
    exerciseId: number
    exerciseCode: string
    exerciseType: string
    title: string
    description: string
    passingScorePercent: number
    timeLimitSeconds: number
    questions: Array<{
      questionId: number
      questionCode: string
      questionType: string
      promptText: string
      koreanHighlight: string | null
      points: number
      displayOrder: number
      options: Array<{
        optionId: number
        optionLabel: string
        optionText: string
      }>
    }>
  }>
}

function getBadgeStyle(color: string) {
  switch (color) {
    case 'emerald':
      return 'bg-[#22C55E] text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'blue':
      return 'bg-[#3B82F6] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'sky':
      return 'bg-[#06B6D4] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'amber':
      return 'bg-[#F59E0B] text-slate-950 border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'violet':
      return 'bg-[#8B5CF6] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'rose':
      return 'bg-[#EC4899] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    case 'red':
      return 'bg-[#EF4444] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
    default:
      return 'bg-[#2563EB] text-white border-2 border-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.15)]'
  }
}

function getStatusBadgeStyle(status: UnlockStatus) {
  switch (status) {
    case 'Completed':
      return 'border-emerald-500 bg-emerald-100 text-emerald-900'
    case 'InProgress':
      return 'border-blue-600 bg-[#2563EB] text-white shadow-sm'
    case 'Available':
      return 'border-slate-800 bg-white text-slate-800 hover:bg-slate-50'
    default:
      return 'border-slate-400 bg-slate-100 text-slate-500'
  }
}

function getSkillIcon(skill: string) {
  if (skill.includes('Từ vựng')) return BookOpen
  if (skill.includes('Nghe')) return Headphones
  if (skill.includes('viết')) return PenTool
  if (skill.includes('kiểm tra')) return ClipboardCheck
  return FileText
}

function formatEstimatedTime(minutes: number) {
  if (minutes === 70) return '~1g10'
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return m > 0 ? `~${h}g${m}` : `~${h} giờ`
  }
  return `~${minutes} phút`
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const cleaned = text.replace(/sáng제/g, 'sáng chế')
  const parts = cleaned.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-extrabold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="mx-0.5 rounded-md border border-violet-200 bg-violet-50 px-1.5 py-0.5 font-mono text-[12px] font-bold text-violet-950"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

function TheoryMarkdownRenderer({ content }: { content: string }) {
  const lines = content
    .replace(/\r\n/g, '\n')
    .split('\n')
    .flatMap((line) =>
      /\|[\s:\-]{2,}\|/.test(line) && /\|\s+\|/.test(line)
        ? line.replace(/\|\s+\|/g, '|\n|').split('\n')
        : [line],
    )
  const blocks: React.ReactNode[] = []
  let i = 0

  const isTableRow = (line: string) => /^\s*\|.*\|\s*$/.test(line)
  const isSeparatorRow = (line: string) =>
    /^\s*\|[\s:|\-]+\|\s*$/.test(line) && line.includes('--')
  const splitRow = (line: string) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((c) => c.trim())

  while (i < lines.length) {
    const raw = lines[i]
    const trimmed = raw.trim()

    if (!trimmed) {
      i++
      continue
    }

    // 1. Heading (##, ###, ####)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/)
    if (headingMatch) {
      const level = headingMatch[1].length
      const titleText = headingMatch[2]
      blocks.push(
        <div
          key={`h-${i}`}
          className={cn(
            'mt-4 first:mt-0 border-l-4 border-[#2563EB] bg-white/80 py-1.5 pl-3 pr-2 rounded-r-lg',
            level <= 2 ? 'text-base font-black text-slate-900' : 'text-sm font-extrabold text-slate-900',
          )}
        >
          {renderInlineMarkdown(titleText)}
        </div>,
      )
      i++
      continue
    }

    // 2. Markdown Table
    if (isTableRow(trimmed) && i + 1 < lines.length && isSeparatorRow(lines[i + 1])) {
      const headers = splitRow(trimmed)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && isTableRow(lines[i].trim())) {
        rows.push(splitRow(lines[i]))
        i++
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-3 overflow-x-auto rounded-xl border border-slate-300 bg-white shadow-xs"
        >
          <table className="w-full border-collapse text-left text-xs md:text-sm">
            <thead>
              <tr className="border-b border-slate-300 bg-violet-50 text-violet-950">
                {headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-3.5 py-2.5 font-extrabold whitespace-nowrap">
                    {renderInlineMarkdown(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                  {headers.map((_, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 align-top text-slate-700 leading-relaxed">
                      {renderInlineMarkdown(r[cIdx] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }

    // 3. Blockquote (> ...)
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i++
      }
      blocks.push(
        <div
          key={`qt-${i}`}
          className="my-2.5 rounded-xl border border-amber-300 bg-amber-50/90 px-4 py-3 text-xs leading-relaxed text-amber-950 md:text-sm"
        >
          {quoteLines.map((ql, qIdx) => (
            <p key={qIdx}>{renderInlineMarkdown(ql)}</p>
          ))}
        </div>,
      )
      continue
    }

    // 4. Bullet list (- or *)
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''))
        i++
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-2 space-y-1.5 pl-1 text-xs leading-relaxed text-slate-700 md:text-sm">
          {items.map((it, idx) => (
            <li key={idx} className="flex items-start gap-2 rounded-lg bg-white/70 px-3 py-1.5 border border-slate-200/80">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
              <span>{renderInlineMarkdown(it)}</span>
            </li>
          ))}
        </ul>,
      )
      continue
    }

    // 5. Ordered list (1. 2. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: { num: string; text: string }[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const m = lines[i].trim().match(/^(\d+)\.\s+(.+)$/)
        if (m) items.push({ num: m[1], text: m[2] })
        i++
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-2 space-y-1.5 pl-1 text-xs leading-relaxed text-slate-700 md:text-sm">
          {items.map((it, idx) => (
            <li key={idx} className="flex items-start gap-2.5 rounded-lg bg-white/70 px-3 py-1.5 border border-slate-200/80">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-blue-100 text-[11px] font-black text-[#2563EB]">
                {it.num}
              </span>
              <span>{renderInlineMarkdown(it.text)}</span>
            </li>
          ))}
        </ol>,
      )
      continue
    }

    // 6. Regular paragraph (always advance at least 1 line to prevent infinite loops)
    const paraLines: string[] = [lines[i].trim()]
    i++
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^#{1,4}\s+/.test(lines[i].trim()) &&
      !(isTableRow(lines[i].trim()) && i + 1 < lines.length && isSeparatorRow(lines[i + 1])) &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>')
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    blocks.push(
      <p key={`p-${i}`} className="my-1.5 text-xs leading-relaxed text-slate-700 md:text-sm">
        {renderInlineMarkdown(paraLines.join(' '))}
      </p>,
    )
  }

  return <div className="space-y-1">{blocks}</div>
}

function getStepperButtonMeta(activityType: string, rawTitle: string) {
  switch (activityType) {
    case 'warmup_quiz':
      return { label: 'Kiểm tra đầu buổi', icon: Zap }
    case 'theory':
      return { label: 'Học', icon: BookOpen }
    case 'vocabulary':
      return { label: 'Từ vựng', icon: BookOpen }
    case 'grammar':
      return { label: 'Ngữ pháp', icon: FileText }
    case 'flashcard':
      return { label: 'Flashcard', icon: Layers }
    case 'practice_quiz':
      return { label: 'Trắc nghiệm', icon: Zap }
    case 'writing_sheet':
      return { label: 'File viết', icon: PenTool }
    case 'final_test':
      return { label: 'Bài kiểm tra', icon: ClipboardCheck }
    default:
      return { label: rawTitle, icon: BookOpen }
  }
}

// Chuyển nguyên âm/phụ âm đơn sang âm tiết phát âm chuẩn khi người dùng bấm vào thẻ chữ
const JAMO_SPEAK_MAP: Record<string, string> = {
  ㅏ: '아',
  ㅑ: '야',
  ㅓ: '어',
  ㅕ: '여',
  ㅗ: '오',
  ㅛ: '요',
  ㅜ: '우',
  ㅠ: '유',
  ㅡ: '으',
  ㅣ: '이',
  ㅐ: '애',
  ㅒ: '얘',
  ㅔ: '에',
  ㅖ: '예',
  ㅘ: '와',
  ㅙ: '왜',
  ㅚ: '외',
  ㅝ: '워',
  ㅞ: '웨',
  ㅟ: '위',
  ㅢ: '의',
  ㄱ: '가',
  ㄴ: '나',
  ㄷ: '다',
  ㄹ: '라',
  ㅁ: '마',
  ㅂ: '바',
  ㅅ: '사',
  ㅇ: '아',
  ㅈ: '자',
  ㅊ: '차',
  ㅋ: '카',
  ㅌ: '타',
  ㅍ: '파',
  ㅎ: '하',
  ㄲ: '까',
  ㄸ: '따',
  ㅃ: '빠',
  ㅆ: '싸',
  ㅉ: '짜',
}

const CHAR_FOLDER_MAP: Record<string, string> = {
  가: 'ga',
  나: 'na',
  다: 'da',
  라: 'ra',
  마: 'ma',
  바: 'ba',
  사: 'sa',
  아: 'a',
  자: 'ja',
  차: 'cha',
  카: 'ka',
  타: 'ta',
  파: 'pa',
  하: 'ha',
  구: 'gu',
  기: 'gi',
  고: 'go',
  개: 'gae',
  네: 'ne',
  과: 'gwa',
  외: 'oe',
  워: 'wo',
  위: 'wi',
  의: 'ui',
  각: 'gak',
  간: 'gan',
  갈: 'gal',
  감: 'gam',
  강: 'gang',
  한: 'han',
  글: 'geul',
}

export function LearningPathView() {
  const { token, profile, refreshProfile } = useAuth()
  const {
    startFocusForLesson,
    activeLessonFocus,
    completeActiveGoal,
    running: pomodoroRunning,
    left: pomodoroLeft,
  } = usePomodoro()
  const deepLinkHandledRef = useRef(false)
  const isAdmin = Boolean(profile?.role === 'admin' || profile?.isRootAdmin)

  const [viewMode, setViewMode] = useState<ViewMode>('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pathTitle, setPathTitle] = useState('Lộ trình học tiếng Hàn')
  const [pathDescription, setPathDescription] = useState('')
  const [journey, setJourney] = useState<{
    currentLevelId: number
    currentLevelBadge: string
    currentLevelTitle: string
    currentLessonId: number
    currentLessonCode: string
    currentLessonTitle: string
    completedLessonsCount: number
    totalPublishedLessons: number
    overallProgressPercent: number
    totalXpEarned: number
  } | null>(null)
  const [levels, setLevels] = useState<LevelItem[]>([])
  const [contentSources, setContentSources] = useState<ContentSourceItem[]>([])

  // Quản lý Chặng đang chọn (View 2: Stage Detail Alternating Spine)
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1)
  const [levelTopicsMap, setLevelTopicsMap] = useState<Record<number, TopicItem[]>>({})
  const [loadingLevelId, setLoadingLevelId] = useState<number | null>(null)
  const [stageSubView, setStageSubView] = useState<'spine' | 'topics'>('spine')

  // Quản lý Buổi học đang mở (View 3: Lesson Detail Stepper View)
  const [activeLessonData, setActiveLessonData] = useState<LessonDetailData | null>(null)
  const [loadingLesson, setLoadingLesson] = useState(false)
  const [lessonError, setLessonError] = useState<string | null>(null)
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0)
  const [selectedJamoIndex, setSelectedJamoIndex] = useState<number | null>(null)
  const [completingActivityId, setCompletingActivityId] = useState<number | null>(null)
  const [flashcardIndex, setFlashcardIndex] = useState(0)
  const [flashcardFlipped, setFlashcardFlipped] = useState(false)

  // Trắc nghiệm luyện tập nhanh (Practice Quiz & Warmup Quiz)
  const [practiceIdx, setPracticeIdx] = useState(0)
  const [practicePickedOption, setPracticePickedOption] = useState<string | null>(null)
  const [practiceScore, setPracticeScore] = useState(0)
  const [practiceMode, setPracticeMode] = useState<'read' | 'listen' | 'typing'>('read')
  const [typingInput, setTypingInput] = useState('')
  const [typingResult, setTypingResult] = useState<'correct' | 'wrong' | null>(null)

  // Luyện viết giấy ô vuông 원고지 cho Chặng 2-7
  const [wongojiText, setWongojiText] = useState('')

  // Kiểm tra trình độ đầu vào (Placement Test)
  const [showPlacementModal, setShowPlacementModal] = useState(false)
  const [placementQuickQuiz, setPlacementQuickQuiz] = useState(false)
  const [unlockedBanner, setUnlockedBanner] = useState<string | null>(null)
  const [placementIdx, setPlacementIdx] = useState(0)
  const [placementScore, setPlacementScore] = useState(0)
  const [placementPicked, setPlacementPicked] = useState<number | null>(null)
  const [placementDone, setPlacementDone] = useState(false)

  // Bài kiểm tra cuối buổi (Final Test)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [submittingQuiz, setSubmittingQuiz] = useState(false)
  const [quizResult, setQuizResult] = useState<{
    scorePercent: number
    passingScorePercent: number
    correctCount: number
    totalQuestions: number
    passed: boolean
    message: string
    unlockedNextLessonId: number | null
    unlockedNextLessonTitle: string | null
    questionsReview: Array<{
      questionId: number
      promptText: string
      selectedOptionId: number | null
      correctOptionId: number | null
      correctOptionLabel: string
      correctOptionText: string
      isCorrect: boolean
      explanationVi: string
    }>
  } | null>(null)

  // Quản lý Nguồn dữ liệu & Admin Modals
  const [showSourcesPanel, setShowSourcesPanel] = useState(false)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const [showStudentTrackingModal, setShowStudentTrackingModal] = useState(false)
  const [inspectingStudent, setInspectingStudent] = useState<StudentTrackingItem | null>(null)
  const showStudentProgress = !isAdmin || Boolean(inspectingStudent)

  const speakKorean = (rawText: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const clean = rawText.trim()
    const spoken = JAMO_SPEAK_MAP[clean] || clean
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(spoken)
    utter.lang = 'ko-KR'
    utter.rate = 0.85
    window.speechSynthesis.speak(utter)
  }

  const fetchLevelDetail = useCallback(
    async (levelId: number, targetUid?: string) => {
      if (!token) return
      setLoadingLevelId(levelId)
      try {
        const uidParam = targetUid !== undefined ? (targetUid ? `?uid=${encodeURIComponent(targetUid)}` : '') : inspectingStudent?.uid ? `?uid=${encodeURIComponent(inspectingStudent.uid)}` : ''
        const res = await fetch(`/api/learning-levels/${levelId}${uidParam}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const json = await res.json()
        if (res.ok && json.success && Array.isArray(json.topics)) {
          setLevelTopicsMap((prev) => ({ ...prev, [levelId]: json.topics }))
        }
      } catch {
        // ignore
      } finally {
        setLoadingLevelId(null)
      }
    },
    [token, inspectingStudent],
  )

  const fetchLearningPath = useCallback(
    async (targetUid?: string) => {
      if (!token) return
      setLoading(true)
      setError(null)
      try {
        const uidParam = targetUid !== undefined ? (targetUid ? `?uid=${encodeURIComponent(targetUid)}` : '') : inspectingStudent?.uid ? `?uid=${encodeURIComponent(inspectingStudent.uid)}` : ''
        const res = await fetch(`/api/learning-path${uidParam}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const json = await res.json()
        if (!res.ok || !json.success) {
          setError(json.error || 'Không thể tải lộ trình học từ SQL Server.')
          return
        }
        setPathTitle(json.path?.title || 'Lộ trình học tiếng Hàn')
        setPathDescription(json.path?.description || '')
        setJourney(json.journey || null)
        setLevels(json.levels || [])
        setContentSources(json.contentSources || [])

        const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
        const unlockedParam = urlParams?.get('unlockedLevel')
        const unlockedId = unlockedParam ? Number(unlockedParam) : NaN
        const matchedUnlocked = Number.isFinite(unlockedId)
          ? (json.levels || []).find((lv: LevelItem) => lv.levelId === unlockedId)
          : null

        const initialLevelId = matchedUnlocked?.levelId || json.journey?.currentLevelId || json.levels?.[0]?.levelId || 1
        setSelectedLevelId(initialLevelId)
        void fetchLevelDetail(initialLevelId, targetUid)

        if (matchedUnlocked) {
          setUnlockedBanner(
            `🎉 Đã mở khóa ${matchedUnlocked.title} (${matchedUnlocked.badgeText}) dựa trên kết quả thi thử TOPIK của bạn!`,
          )
        } else if (
          !isAdmin &&
          !inspectingStudent &&
          profile?.uid &&
          typeof window !== 'undefined' &&
          (json.journey?.completedLessonsCount ?? 0) === 0 &&
          !localStorage.getItem(`hango_placement_done_${profile.uid}`) &&
          !sessionStorage.getItem(`hango_placement_dismissed_${profile.uid}`)
        ) {
          setPlacementQuickQuiz(false)
          setShowPlacementModal(true)
        }
      } catch {
        setError('Không thể kết nối tới máy chủ lộ trình học.')
      } finally {
        setLoading(false)
      }
    },
    [token, inspectingStudent, fetchLevelDetail],
  )

  useEffect(() => {
    void fetchLearningPath()
  }, [fetchLearningPath])

  // Tự động bật modal kiểm tra đầu vào cho học viên mới sau khi cả journey và profile.uid đã tải xong
  useEffect(() => {
    if (
      isAdmin ||
      inspectingStudent ||
      !profile?.uid ||
      !journey ||
      unlockedBanner ||
      typeof window === 'undefined'
    ) {
      return
    }
    if (
      (journey.completedLessonsCount ?? 0) === 0 &&
      !localStorage.getItem(`hango_placement_done_${profile.uid}`) &&
      !sessionStorage.getItem(`hango_placement_dismissed_${profile.uid}`)
    ) {
      setPlacementQuickQuiz(false)
      setShowPlacementModal(true)
    }
  }, [journey, profile?.uid, isAdmin, inspectingStudent, unlockedBanner])

  const handleOpenStage = async (levelId: number) => {
    setSelectedLevelId(levelId)
    setLessonError(null)
    setViewMode('stage')
    if (!levelTopicsMap[levelId]) {
      await fetchLevelDetail(levelId)
    }
  }

  const handleOpenLesson = async (
    lessonIdOrCode: number | string,
    preferredActivityType?: string,
  ) => {
    if (!token) return
    setLoadingLesson(true)
    setLessonError(null)
    setQuizResult(null)
    setSelectedAnswers({})
    setFlashcardIndex(0)
    setFlashcardFlipped(false)
    setSelectedJamoIndex(null)
    setPracticeIdx(0)
    setPracticePickedOption(null)
    setPracticeScore(0)
    setWongojiText('')

    try {
      const uidParam = inspectingStudent ? `?uid=${encodeURIComponent(inspectingStudent.uid)}` : ''
      const res = await fetch(`/api/lessons/${encodeURIComponent(String(lessonIdOrCode))}${uidParam}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setLessonError(json.error || 'Buổi học chưa được mở khóa.')
        return
      }
      const detail = json as LessonDetailData
      setActiveLessonData(detail)
      setSelectedLevelId(detail.lesson.levelId)
      if (!levelTopicsMap[detail.lesson.levelId]) {
        void fetchLevelDetail(detail.lesson.levelId)
      }

      // Chọn bước học đầu tiên là bước "Học" (theory) hoặc theo preferredActivityType
      const acts = detail.activities || []
      if (preferredActivityType) {
        const foundIdx = acts.findIndex((a) => a.activityType === preferredActivityType)
        setActiveStepIndex(foundIdx >= 0 ? foundIdx : 0)
      } else {
        const theoryIdx = acts.findIndex((a) => a.activityType === 'theory')
        setActiveStepIndex(theoryIdx >= 0 ? theoryIdx : 0)
      }
      setViewMode('lesson')
    } catch {
      setLessonError('Lỗi khi tải nội dung buổi học.')
    } finally {
      setLoadingLesson(false)
    }
  }

  const handleContinueLearning = async () => {
    if (!token) return
    try {
      const res = await fetch('/api/learning-progress/continue', {
        headers: { Authorization: `Bearer ${token}` },
      })
      const json = await res.json()
      if (res.ok && json.success && json.data?.lessonId) {
        const target = json.data
        setSelectedLevelId(target.levelId)
        await fetchLevelDetail(target.levelId)
        await handleOpenLesson(target.lessonId, target.activityType)
      }
    } catch {
      // ignore
    }
  }

  // Hỗ trợ mở thẳng buổi học từ Phòng học Pomodoro hoặc AI 쌤 (/learning-path?lessonId=...&activity=...)
  useEffect(() => {
    if (!token || typeof window === 'undefined') return
    if (!deepLinkHandledRef.current) {
      const urlParams = new URLSearchParams(window.location.search)
      const lessonIdParam = urlParams.get('lessonId')
      if (lessonIdParam) {
        const lessonIdNum = Number(lessonIdParam)
        if (Number.isFinite(lessonIdNum) && lessonIdNum > 0) {
          deepLinkHandledRef.current = true
          const activityParam = urlParams.get('activity') || undefined
          void handleOpenLesson(lessonIdNum, activityParam)
        }
      }
    }

    const onDeepLinkEvent = (e: Event) => {
      const ce = e as CustomEvent<{ lessonId?: number; activity?: string }>
      const lid = Number(ce.detail?.lessonId)
      if (Number.isFinite(lid) && lid > 0) {
        void handleOpenLesson(lid, ce.detail?.activity || undefined)
      }
    }
    window.addEventListener('hango:open-lesson-deeplink', onDeepLinkEvent)
    return () => window.removeEventListener('hango:open-lesson-deeplink', onDeepLinkEvent)
  }, [token])

  const handleCompleteActivity = async (activityId: number, moveToNextStep = false) => {
    if (!token || !activeLessonData) return
    setCompletingActivityId(activityId)
    setLessonError(null)
    const isPreview = Boolean(isAdmin || inspectingStudent)
    try {
      const res = await fetch('/api/learning-progress/activities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          lessonId: activeLessonData.lesson.lessonId,
          activityId,
          timeSpentSeconds: 60,
          preview: isPreview,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setLessonError(json.error || 'Không thể cập nhật tiến độ hoạt động.')
        return
      }

      // Cập nhật lại dữ liệu buổi học từ SQL Server
      const uidParam = inspectingStudent ? `?uid=${encodeURIComponent(inspectingStudent.uid)}` : ''
      const lessonRes = await fetch(`/api/lessons/${activeLessonData.lesson.lessonId}${uidParam}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const lessonJson = await lessonRes.json()
      if (lessonRes.ok && lessonJson.success) {
        setActiveLessonData(lessonJson as LessonDetailData)
      }

      if (moveToNextStep && activeStepIndex < activeLessonData.activities.length - 1) {
        setActiveStepIndex((prev) => prev + 1)
      }

      if (!isPreview) {
        await fetchLevelDetail(activeLessonData.lesson.levelId)
        await fetchLearningPath()
        void refreshProfile()
      }
    } finally {
      setCompletingActivityId(null)
    }
  }

  const handleNextStepButton = async () => {
    if (!activeLessonData) return
    const currentAct = activeLessonData.activities[activeStepIndex]
    if (
      currentAct &&
      !currentAct.isCompleted &&
      currentAct.activityType !== 'final_test'
    ) {
      await handleCompleteActivity(currentAct.activityId, true)
      return
    }
    if (activeStepIndex < activeLessonData.activities.length - 1) {
      setActiveStepIndex((prev) => prev + 1)
    }
  }

  // Reset trạng thái câu hỏi dùng chung (warmup_quiz / practice_quiz) mỗi khi đổi bước học
  useEffect(() => {
    setPracticeIdx(0)
    setPracticePickedOption(null)
    setPracticeScore(0)
    setTypingInput('')
    setTypingResult(null)
  }, [activeStepIndex])

  const handleSubmitQuiz = async (exerciseId: number) => {
    if (!token || !activeLessonData) return
    setSubmittingQuiz(true)
    setLessonError(null)
    const isPreview = Boolean(isAdmin || inspectingStudent)
    try {
      const res = await fetch(`/api/exercises/${exerciseId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          answers: selectedAnswers,
          durationSeconds: 90,
          preview: isPreview,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setLessonError(json.error || 'Không thể nộp bài kiểm tra.')
        return
      }
      setQuizResult({
        passed: Boolean(json.passed),
        scorePercent: Number(json.scorePercent || 0),
        passingScorePercent: Number(json.passThreshold || json.passingScorePercent || 80),
        correctCount: Number(json.correctCount || 0),
        totalQuestions: Number(json.totalQuestions || 0),
        message:
          json.message ||
          (json.passed
            ? 'Chúc mừng! Bạn đã hoàn thành bài kiểm tra cuối buổi.'
            : 'Bạn chưa đạt điểm yêu cầu (tối thiểu 80%). Hãy ôn tập và làm lại nhé!'),
        unlockedNextLessonId: json.unlockedNextLesson?.lessonId ?? json.progression?.unlockedNextLessonId ?? null,
        unlockedNextLessonTitle: json.unlockedNextLesson?.title ?? json.progression?.unlockedNextLessonTitle ?? null,
        questionsReview: Array.isArray(json.details)
          ? json.details
          : Array.isArray(json.questionsReview)
            ? json.questionsReview
            : [],
      })

      // Cập nhật lại dữ liệu buổi học từ SQL Server
      const uidParam = inspectingStudent ? `?uid=${encodeURIComponent(inspectingStudent.uid)}` : ''
      const lessonRes = await fetch(`/api/lessons/${activeLessonData.lesson.lessonId}${uidParam}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const lessonJson = await lessonRes.json()
      if (lessonRes.ok && lessonJson.success) {
        setActiveLessonData(lessonJson as LessonDetailData)
      }

      if (!isPreview) {
        if (json.passed && profile?.uid && typeof window !== 'undefined') {
          try {
            const goalsKey = `hango_study_goals_v2_${profile.uid}`
            const raw = localStorage.getItem(goalsKey)
            if (raw) {
              const list = JSON.parse(raw) as Array<{ id: number; lessonId?: number; done: boolean }>
              if (Array.isArray(list)) {
                const updated = list.map((g) =>
                  g.lessonId === activeLessonData.lesson.lessonId ? { ...g, done: true } : g,
                )
                localStorage.setItem(goalsKey, JSON.stringify(updated))
                window.dispatchEvent(new CustomEvent('hango:goals-updated', { detail: updated }))
              }
            }
          } catch {
            // ignore
          }
          if (activeLessonFocus?.lessonId === activeLessonData.lesson.lessonId) {
            completeActiveGoal()
          }
        }
        await fetchLevelDetail(activeLessonData.lesson.levelId)
        await fetchLearningPath()
        void refreshProfile()
      }
    } catch {
      setLessonError('Lỗi khi nộp bài kiểm tra.')
    } finally {
      setSubmittingQuiz(false)
    }
  }

  // Dữ liệu Chặng đang xem ở View 2
  const selectedLevel = useMemo(
    () => levels.find((l) => l.levelId === selectedLevelId) || levels[0] || null,
    [levels, selectedLevelId],
  )

  const selectedStageTopics = useMemo(
    () => (selectedLevel ? levelTopicsMap[selectedLevel.levelId] || [] : []),
    [selectedLevel, levelTopicsMap],
  )

  const selectedStageLessons = useMemo(() => {
    const all: Array<TopicLessonItem & { topicTitle: string }> = []
    for (const tp of selectedStageTopics) {
      for (const ls of tp.lessons) {
        all.push({ ...ls, topicTitle: tp.title })
      }
    }
    return all.sort((a, b) => a.lessonNumber - b.lessonNumber)
  }, [selectedStageTopics])

  // Dữ liệu Thẻ chữ cái (jamo_cards) & Thẻ Flashcard của Buổi học đang xem ở View 3
  const jamoSection = useMemo(
    () => activeLessonData?.sections.find((s) => s.sectionType === 'jamo_cards') || null,
    [activeLessonData],
  )

  const theorySections = useMemo(
    () => activeLessonData?.sections.filter((s) => s.sectionType !== 'jamo_cards') || [],
    [activeLessonData],
  )

  // Danh sách chữ cái / âm tiết luyện viết riêng của từng buổi học (áp dụng cho cả 7 chặng)
  const lessonWritingItems = useMemo<OlyCharItem[]>(() => {
    if (!activeLessonData) return []
    if (jamoSection && jamoSection.examples.length > 0) {
      return jamoSection.examples.map((ex) => ({
        char: ex.ko,
        roman: ex.roman,
        meaning: ex.vi,
      }))
    }
    const items: OlyCharItem[] = []
    const seen = new Set<string>()
    for (const v of activeLessonData.vocabularies) {
      for (const ch of Array.from(v.ko || '')) {
        const code = ch.charCodeAt(0)
        const isHangul = (code >= 0xac00 && code <= 0xd7a3) || (code >= 0x3131 && code <= 0x318e)
        if (!isHangul || seen.has(ch)) continue
        seen.add(ch)
        items.push({
          char: ch,
          roman: v.roman || undefined,
          meaning: v.vi,
          wordSource: v.ko,
        })
        if (items.length >= 10) return items
      }
    }
    return items
  }, [activeLessonData, jamoSection])

const CHO_ROMAN = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h']
const JUNG_ROMAN = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i']
const JONG_ROMAN = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'p', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't']

function romanizeHangul(text: string): string {
  const words = text.trim().split(/\s+/)
  return words
    .map((word) => {
      const syllables: string[] = []
      for (const ch of Array.from(word)) {
        const code = ch.charCodeAt(0)
        if (code >= 0xac00 && code <= 0xd7a3) {
          const offset = code - 0xac00
          const cho = Math.floor(offset / 588)
          const jung = Math.floor((offset % 588) / 28)
          const jong = offset % 28
          syllables.push(`${CHO_ROMAN[cho]}${JUNG_ROMAN[jung]}${JONG_ROMAN[jong]}`)
        }
      }
      return syllables.join('-')
    })
    .filter(Boolean)
    .join(' ')
}

  const combinedFlashcards = useMemo(() => {
    if (!activeLessonData) return []
    const cards: Array<{
      front: string
      roman: string
      backTitle: string
      backSub: string
      typeLabel: string
      isVocab: boolean
    }> = []
    if (jamoSection?.examples) {
      for (const j of jamoSection.examples) {
        cards.push({
          front: j.ko,
          roman: j.roman || '',
          backTitle: `Âm đọc: ${j.roman || j.ko}`,
          backSub: j.vi,
          typeLabel: 'Chữ cái Hangeul',
          isVocab: false,
        })
      }
    }
    for (const v of activeLessonData.vocabularies) {
      const cleanRoman = (v.roman || '').trim() || romanizeHangul(v.ko)
      cards.push({
        front: v.ko,
        roman: cleanRoman,
        backTitle: v.vi,
        backSub: v.exKo ? `${v.exKo} — ${v.exVi}` : v.pos,
        typeLabel: 'Từ vựng ứng dụng',
        isVocab: true,
      })
    }
    return cards
  }, [activeLessonData, jamoSection])

  // Hàm tạo câu hỏi phản xạ từ danh sách chữ cái, từ vựng và ngữ pháp
  const buildPracticeQuestions = (
    jamos: Array<{ ko: string; roman?: string; vi: string }>,
    vocabularies: Array<{ ko: string; roman: string; vi: string; exKo: string; exVi: string }>,
    grammars: Array<{ pattern: string; meaningVi: string; usage: string; exKo: string; exVi: string }> = [],
  ) => {
    const list: Array<{
      prompt: string
      highlight: string
      correctText: string
      options: string[]
      explanation: string
    }> = []

    for (let i = 0; i < jamos.length; i++) {
      const target = jamos[i]
      const distractors = jamos
        .filter((_, idx) => idx !== i)
        .map((x) => x.roman || x.vi)
        .filter((val, idx, arr) => val !== (target.roman || target.vi) && arr.indexOf(val) === idx)
        .slice(0, 3)
      while (distractors.length < 3) {
        const fallback = ['a', 'eo · ơ', 'o · ô', 'u', 'eu · ư', 'i'][distractors.length]
        if (!distractors.includes(fallback) && fallback !== target.roman) {
          distractors.push(fallback)
        } else {
          distractors.push(`âm #${distractors.length + 1}`)
        }
      }
      const opts = [target.roman || target.vi, ...distractors].sort((a, b) =>
        a.localeCompare(b),
      )
      list.push({
        prompt: `Chữ cái "${target.ko}" có âm đọc chuẩn là gì?`,
        highlight: target.ko,
        correctText: target.roman || target.vi,
        options: opts,
        explanation: target.vi,
      })
    }

    const fallbackMeanings = [
      'Thư viện / Trường học',
      'Thời tiết hôm nay',
      'Kế hoạch cuối tuần',
      'Phương tiện giao thông',
      'Kinh tế và xã hội',
      'Văn hóa truyền thống',
    ]

    for (let i = 0; i < vocabularies.length; i++) {
      const v = vocabularies[i]
      const distractors = vocabularies
        .filter((_, idx) => idx !== i)
        .map((x) => x.vi)
        .filter((val, idx, arr) => val !== v.vi && arr.indexOf(val) === idx)
        .slice(0, 3)
      for (const fb of fallbackMeanings) {
        if (distractors.length >= 3) break
        if (fb !== v.vi && !distractors.includes(fb)) {
          distractors.push(fb)
        }
      }
      const opts = [v.vi, ...distractors].sort((a, b) => a.localeCompare(b))
      list.push({
        prompt: `Từ tiếng Hàn "${v.ko}"${v.roman ? ` (${v.roman})` : ''} có nghĩa tiếng Việt là gì?`,
        highlight: v.ko,
        correctText: v.vi,
        options: opts,
        explanation: `${v.ko}${v.roman ? ` [${v.roman}]` : ''}: ${v.vi}.${v.exKo ? ` Ví dụ: ${v.exKo} (${v.exVi})` : ''}`,
      })
    }

    const fallbackGrammarMeanings = [
      'Diễn tả sự phủ định',
      'Diễn tả hành động đã kết thúc trong quá khứ',
      'Diễn tả sự so sánh hơn kém',
      'Diễn tả lời khuyên hoặc mệnh lệnh nhẹ',
    ]

    for (let i = 0; i < grammars.length; i++) {
      const g = grammars[i]
      const distractors = grammars
        .filter((_, idx) => idx !== i)
        .map((x) => x.meaningVi)
        .filter((val, idx, arr) => val !== g.meaningVi && arr.indexOf(val) === idx)
        .slice(0, 3)
      for (const fb of fallbackGrammarMeanings) {
        if (distractors.length >= 3) break
        if (fb !== g.meaningVi && !distractors.includes(fb)) {
          distractors.push(fb)
        }
      }
      const opts = [g.meaningVi, ...distractors].sort((a, b) => a.localeCompare(b))
      list.push({
        prompt: `Mẫu ngữ pháp "${g.pattern}" dùng để diễn tả ý nghĩa nào?`,
        highlight: g.pattern,
        correctText: g.meaningVi,
        options: opts,
        explanation: `${g.pattern}: ${g.usage} Ví dụ: ${g.exKo} (${g.exVi})`,
      })
    }

    return list
  }

  // Danh sách câu hỏi phản xạ nhanh cho bước "Trắc nghiệm" (kiến thức buổi hiện tại)
  const interactivePracticeQuestions = useMemo(() => {
    if (!activeLessonData) return []
    return buildPracticeQuestions(
      jamoSection?.examples || [],
      activeLessonData.vocabularies,
      activeLessonData.grammars,
    )
  }, [activeLessonData, jamoSection])

  // Danh sách câu hỏi cho bước "Kiểm tra đầu buổi" (kiến thức đã học từ các buổi trước)
  const warmupPracticeQuestions = useMemo(() => {
    if (!activeLessonData?.previousKnowledge) return []
    return buildPracticeQuestions(
      activeLessonData.previousKnowledge.jamos || [],
      activeLessonData.previousKnowledge.vocabularies || [],
    )
  }, [activeLessonData])

  if (loading && levels.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 p-8 text-sm text-muted-foreground">
        <Loader2 className="size-7 animate-spin text-primary" />
        <span>Đang tải 7 chặng và tiến độ cá nhân...</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-[#EEF5FB] bg-[linear-gradient(to_right,#D8E6F5_1px,transparent_1px),linear-gradient(to_bottom,#D8E6F5_1px,transparent_1px)] bg-[size:24px_24px] px-3 py-6 text-slate-900 md:px-8">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        {/* Thông báo lỗi nếu học viên bấm vào buổi học hoặc chặng chưa mở khóa */}
        {lessonError && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border-[1.5px] border-amber-500 bg-amber-50 p-4 text-sm text-amber-950 shadow-sm">
            <div className="flex items-center gap-3">
              <Lock className="size-5 shrink-0 text-amber-600" />
              <span className="font-semibold">{lessonError}</span>
            </div>
            <button
              type="button"
              onClick={() => setLessonError(null)}
              className="rounded-lg bg-amber-200/80 px-3 py-1 text-xs font-bold text-amber-950 hover:bg-amber-300"
            >
              Đóng
            </button>
          </div>
        )}

        {/* =====================================================================
            VIEW 1: TẤT CẢ LỘ TRÌNH (7 CHẶNG VERTICAL TIMELINE - HÌNH 1 & 2)
        ===================================================================== */}
        {viewMode === 'all' && (
          <>
            {/* 1.1 Header Lộ trình học tiếng Hàn */}
            <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/mascot/hango-roadmap.png"
                    alt="Linh vật HANGO Lộ trình"
                    className="h-24 w-auto shrink-0 object-contain drop-shadow-sm"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                        {pathTitle}
                      </h1>
                    </div>
                    <p className="mt-1.5 max-w-3xl text-sm font-normal leading-relaxed text-slate-600">
                      {(
                        pathDescription ||
                        'Một con đường liền mạch từ bảng chữ cái Hangeul đến TOPIK II. Mỗi chặng TOPIK bám sát giáo trình chuẩn, kèm luyện Nghe · Đọc · Viết, Flashcard từ vựng, Luyện viết chữ Hàn và bài kiểm tra mở khóa tuần tự.'
                      )
                        .replace(/\s*\(PE92\)/gi, '')
                        .replace(/Luyện viết PE92/gi, 'Luyện viết chữ Hàn')
                        .replace(/PE92/gi, 'chữ Hàn')
                        .replace(/Flashcard SRS/gi, 'Flashcard từ vựng')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPlacementQuickQuiz(false)
                      setPlacementIdx(0)
                      setPlacementScore(0)
                      setPlacementPicked(null)
                      setPlacementDone(false)
                      setShowPlacementModal(true)
                    }}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-800 bg-violet-100 px-3.5 text-xs font-bold text-violet-950 shadow-sm transition hover:bg-violet-200"
                  >
                    <img
                      src="/images/stickers/exam-i.png"
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-auto shrink-0 object-contain"
                    />
                    <span>Kiểm tra đầu vào</span>
                  </button>
                  {isAdmin && (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowAdminModal(true)}
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-800 bg-[#FEF08A] px-3.5 text-xs font-bold text-amber-950 shadow-sm transition hover:bg-amber-200"
                      >
                        <Settings2 className="size-4 text-amber-800" />
                        <span>Quản lý Lộ trình (Admin)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowStudentTrackingModal(true)}
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-800 bg-[#DCFCE7] px-3.5 text-xs font-bold text-emerald-950 shadow-sm transition hover:bg-emerald-200"
                      >
                        <Users className="size-4 text-emerald-800" />
                      <span>Theo dõi học viên</span>
                    </button>
                    </>
                  )}
                </div>
              </div>

              {showSourcesPanel && (
                <div className="mt-5 overflow-x-auto rounded-xl border border-slate-800 bg-slate-50 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900">
                      Thống kê Nguồn dữ liệu Giáo trình & Giấy phép trong SQL Server (dbo.ContentSources)
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowSourcesPanel(false)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                    >
                      Đóng
                    </button>
                  </div>
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-300 text-slate-600">
                        <th className="py-2 pr-3">Tên nguồn</th>
                        <th className="py-2 pr-3">Loại dữ liệu</th>
                        <th className="py-2 pr-3">Số bản ghi thực tế</th>
                        <th className="py-2 pr-3">Định dạng</th>
                        <th className="py-2 pr-3">Giấy phép</th>
                        <th className="py-2 pr-3">Bảng đích</th>
                        <th className="py-2">Tình trạng</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {contentSources.map((src) => (
                        <tr key={src.SourceCode} className="align-top">
                          <td className="py-2.5 pr-3 font-semibold text-slate-900">
                            <div>{src.SourceName}</div>
                            <div className="mt-0.5 text-[11px] font-normal text-slate-500">
                              {src.DatasetOrApiName}
                            </div>
                          </td>
                          <td className="py-2.5 pr-3 text-slate-600">{src.DataType}</td>
                          <td className="py-2.5 pr-3 font-mono font-bold text-emerald-700">
                            {src.VerifiedRecordCount.toLocaleString('vi-VN')}
                          </td>
                          <td className="py-2.5 pr-3 text-slate-600">{src.DataFormat}</td>
                          <td className="py-2.5 pr-3 font-semibold text-amber-800">{src.LicenseName}</td>
                          <td className="py-2.5 pr-3 font-mono text-sky-800">{src.TargetTable}</td>
                          <td className="py-2.5 text-slate-600">{src.AvailabilityStatus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Banner Thông báo Admin đang theo dõi tiến độ học viên cụ thể */}
            {inspectingStudent && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-emerald-600 bg-emerald-50 p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-emerald-600 bg-emerald-200 text-emerald-900">
                    <Users className="size-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        Chế độ Quản trị viên
                      </span>
                      <span className="rounded-full bg-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-900">
                        Đang xem tiến độ thực tế học viên
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {inspectingStudent.displayName}{' '}
                      <span className="font-normal text-slate-600">({inspectingStudent.email})</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowStudentTrackingModal(true)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-800 bg-white px-3.5 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
                  >
                    <Users className="size-3.5" />
                    <span>Chọn học viên khác</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInspectingStudent(null)
                      void fetchLearningPath('')
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-800 bg-white px-3.5 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
                  >
                    <X className="size-3.5" />
                    <span>Thoát xem học viên</span>
                  </button>
                </div>
              </div>
            )}

            {/* 1.2 Khu vực "Hành trình của bạn 🚩" (Ẩn trên giao diện Admin; chỉ hiển thị cho Học viên) */}
            {showStudentProgress && journey && (
              <section
                aria-label="Hành trình của bạn"
                className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-extrabold text-slate-900 md:text-lg">
                        Hành trình của bạn
                      </h2>
                      <Flag className="size-4 fill-rose-500 text-rose-500" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      Bạn đang ở{' '}
                      <strong className="font-bold text-slate-900">
                        {journey.currentLevelBadge} · {journey.currentLevelTitle}.
                      </strong>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleContinueLearning}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-600"
                  >
                    <span>Tiếp tục học</span>
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div className="h-3 flex-1 overflow-hidden rounded-full border border-slate-800 bg-white">
                    <div
                      className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                      style={{
                        width: `${Math.max(journey.overallProgressPercent > 0 ? 3 : 0, journey.overallProgressPercent)}%`,
                      }}
                    />
                  </div>
                  <span className="shrink-0 text-xs font-bold text-slate-900">
                    {journey.overallProgressPercent}% toàn lộ trình
                  </span>
                </div>
              </section>
            )}

            {error && (
              <div className="flex items-center gap-3 rounded-xl border border-red-500 bg-red-50 p-4 text-sm text-red-900">
                <AlertCircle className="size-5 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            {/* Banner thông báo vừa mở khóa lộ trình từ kết quả thi thử TOPIK */}
            {unlockedBanner && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-emerald-600 bg-emerald-50 px-5 py-3.5 text-xs font-bold text-emerald-950 shadow-sm">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/mascot/hango-cheer.png"
                    alt="Linh vật HANGO chúc mừng"
                    className="h-12 w-auto shrink-0 object-contain"
                  />
                  <span>{unlockedBanner}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setUnlockedBanner(null)}
                  className="rounded-lg border border-emerald-400 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  Đã hiểu
                </button>
              </div>
            )}

            {/* 1.3 Hành trình dọc 7 chặng (Vertical Timeline chuẩn Hình 1 & 2) */}
            <section aria-label="Danh sách 7 chặng lộ trình" className="relative flex flex-col gap-6">
              {levels.map((lv, idx) => {
                const isLast = idx === levels.length - 1
                return (
                  <div key={lv.levelCode} className="relative flex items-stretch gap-4 md:gap-6">
                    {/* Cột trái: Biểu tượng chặng (한글, 1급..6급) + Đường nối dọc */}
                    <div className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => handleOpenStage(lv.levelId)}
                        className={cn(
                          'flex size-14 shrink-0 items-center justify-center rounded-2xl text-base font-black transition-transform hover:scale-105 md:size-16 md:text-lg',
                          getBadgeStyle(lv.badgeColor),
                        )}
                        title={`Xem chi tiết chặng ${lv.title}`}
                      >
                        {lv.badgeText}
                      </button>
                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className="my-1.5 w-1 flex-1 rounded-full bg-[#60A5FA]"
                        />
                      )}
                    </div>

                    {/* Cột phải: Thẻ thông tin chặng */}
                    <div className="min-w-0 flex-1">
                      <div
                        onClick={() => handleOpenStage(lv.levelId)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            void handleOpenStage(lv.levelId)
                          }
                        }}
                        className="cursor-pointer rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] transition-all hover:shadow-md md:p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-lg font-extrabold text-slate-900 md:text-xl">
                                {lv.title}
                              </h3>
                              <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2.5 py-0.5 text-xs font-bold text-amber-950">
                                {lv.topikLevel}
                              </span>
                              {lv.displayOrder > 1 && (
                                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400 bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                                  <BookOpen className="size-3.5" aria-hidden="true" />
                                  {lv.textbookName}
                                </span>
                              )}
                              <span className="text-xs font-semibold text-slate-500">
                                {lv.lessonsCount} buổi
                              </span>
                            </div>
                            <p className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600">{lv.description}</p>
                          </div>

                          {/* Nút Trạng thái & Nút (>) mở Chi tiết Chặng */}
                          <div className="flex items-center gap-2">
                            {showStudentProgress ? (
                              <>
                                {lv.unlockStatus === 'InProgress' ? (
                                  <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#2563EB] px-3.5 text-xs font-bold text-white shadow-sm">
                                    Đang học
                                  </span>
                                ) : (
                                  <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-800 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
                                    {lv.unlockStatus === 'Completed' ? '✓ Đã học' : 'Vào học'}
                                  </span>
                                )}
                              </>
                            ) : (
                              <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-800 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
                                Xem nội dung
                              </span>
                            )}

                            <span
                              className={cn(
                                'flex size-8 items-center justify-center rounded-lg border border-slate-800 transition-colors',
                                showStudentProgress && lv.unlockStatus === 'InProgress'
                                  ? 'bg-white text-slate-900'
                                  : 'bg-[#2563EB] text-white',
                              )}
                              aria-hidden="true"
                            >
                              <ChevronRight className="size-4" />
                            </span>
                          </div>
                        </div>

                        {/* Các thẻ kỹ năng (Từ vựng, Nghe hiểu, Ngữ pháp, Luyện đề, Ôn tập & kiểm tra) */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {lv.skills.map((skill) => {
                            const Icon = getSkillIcon(skill)
                            return (
                              <span
                                key={skill}
                                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                              >
                                <Icon className="size-3.5 text-slate-600" aria-hidden="true" />
                                {skill}
                              </span>
                            )
                          })}
                        </div>

                        {/* Thanh tiến độ từng chặng (chỉ hiển thị cho Học viên) */}
                        {showStudentProgress && (
                          <div className="mt-4 flex items-center gap-3">
                            <div className="h-2 flex-1 overflow-hidden rounded-full border border-slate-800 bg-slate-100">
                              <div
                                className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                                style={{
                                  width: `${Math.max(lv.progressPercent > 0 ? 3 : 0, lv.progressPercent)}%`,
                                }}
                              />
                            </div>
                            <span className="shrink-0 text-xs font-medium text-slate-500">
                              {lv.completedLessonsCount === 0 && lv.progressPercent === 0
                                ? 'Chưa bắt đầu'
                                : `${lv.completedLessonsCount}/${lv.lessonsCount} buổi (${lv.progressPercent}%)`}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </section>
          </>
        )}

      {/* =====================================================================
          VIEW 2: MÀN HÌNH CHI TIẾT CHẶNG (TIMELINE TRỤC GIỮA SO LE TRÁI/PHẢI - HÌNH 3 & 4)
      ===================================================================== */}
      {viewMode === 'stage' && selectedLevel && (
        <div className="flex flex-col gap-6">
          {/* Nút quay lại Tất cả lộ trình */}
          <div>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
            >
              <ChevronLeft className="size-4" />
              <span>Tất cả lộ trình</span>
            </button>
          </div>

          {/* Header Chặng (Hình 3: [한글] Bảng chữ cái Hangeul [Nhập môn]) */}
          <section className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  'flex size-14 shrink-0 items-center justify-center rounded-2xl border-2 text-xl font-black shadow-[0_2px_0_rgba(15,23,42,0.12)] md:size-16',
                  getBadgeStyle(selectedLevel.badgeColor),
                )}
              >
                {selectedLevel.badgeText}
              </div>
              <img
                src="/images/mascot/hango-goal.png"
                alt="Mục tiêu TOPIK 6급"
                className="h-20 w-auto shrink-0 object-contain drop-shadow-sm"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-black text-slate-900 md:text-3xl">
                    {selectedLevel.title}
                  </h1>
                  <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2.5 py-0.5 text-xs font-bold text-amber-950">
                    {selectedLevel.topikLevel}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-normal text-slate-600">
                  {selectedLevel.description}
                </p>
              </div>
            </div>

            {/* Chuyển đổi nhanh giữa các chặng hoặc xem theo chủ đề */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setStageSubView((prev) => (prev === 'spine' ? 'topics' : 'spine'))
                }
                className="rounded-xl border border-slate-800 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                {stageSubView === 'spine'
                  ? `Xem theo ${selectedLevel.topicsCount} chủ đề`
                  : `Xem hành trình ${selectedLevel.lessonsCount} buổi`}
              </button>
            </div>
          </section>

          {/* Hộp tiến độ Chặng (Chỉ hiển thị cho Học viên) */}
          {showStudentProgress && (
            <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {selectedLevel.lessonsCount} buổi học
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Đã hoàn thành{' '}
                    <strong className="font-bold text-slate-900">
                      {selectedLevel.completedLessonsCount}/{selectedLevel.lessonsCount}
                    </strong>{' '}
                    buổi trong chặng này.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const nextLesson =
                      selectedStageLessons.find(
                        (l) => l.unlockStatus === 'InProgress' || l.unlockStatus === 'Available',
                      ) || selectedStageLessons[0]
                    if (nextLesson) {
                      void handleOpenLesson(nextLesson.lessonId)
                    }
                  }}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-600"
                >
                  <span>Tiếp tục học</span>
                  <ChevronRight className="size-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="h-3 flex-1 overflow-hidden rounded-full border border-slate-800 bg-white">
                  <div
                    className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                    style={{
                      width: `${Math.max(selectedLevel.progressPercent > 0 ? 3 : 0, selectedLevel.progressPercent)}%`,
                    }}
                  />
                </div>
                <span className="shrink-0 text-xs font-bold text-slate-900">
                  {selectedLevel.progressPercent}%
                </span>
              </div>
            </section>
          )}

          {loadingLevelId === selectedLevel.levelId ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
              <Loader2 className="size-5 animate-spin text-[#2563EB]" />
              <span>Đang tải danh sách buổi học...</span>
            </div>
          ) : stageSubView === 'topics' ? (
            /* Chế độ xem gom theo Chủ đề (Topics) */
            <div className="flex flex-col gap-4">
              {selectedStageTopics.map((tp) => (
                <div
                  key={tp.topicCode}
                  className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">{tp.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-600">{tp.description}</p>
                    </div>
                    <span className="rounded-full border border-slate-800 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800">
                      {tp.lessonsCount} buổi học
                    </span>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {tp.lessons.map((les) => (
                      <button
                        key={les.lessonCode}
                        type="button"
                        onClick={() => handleOpenLesson(les.lessonId)}
                        className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-50 p-4 text-left transition-all hover:border-[#2563EB]"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-[#FEF08A] border border-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-amber-950">
                              Buổi {les.lessonNumber}
                            </span>
                            {showStudentProgress && (
                              <span className="text-xs text-slate-500">
                                {les.unlockStatusLabelVi}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-sm font-bold text-slate-900">{les.title}</p>
                        </div>
                        <ChevronRight className="size-4 shrink-0 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Chế độ Mặc định: Hành trình Trục giữa So le Trái/Phải chuẩn Hình 3 & 4 */
            <section
              aria-label={`Danh sách ${selectedStageLessons.length} buổi học`}
              className="relative py-2"
            >
              <div className="flex flex-col gap-6">
                {selectedStageLessons.map((les, idx) => {
                  const isOdd = les.lessonNumber % 2 === 1
                  const isActive =
                    les.unlockStatus === 'InProgress' ||
                    (idx === 0 && les.unlockStatus === 'Available')
                  const isCompleted = les.unlockStatus === 'Completed'
                  const isLocked = les.unlockStatus === 'Locked' && !isAdmin
                  const isListeningLesson =
                    les.title.toLowerCase().includes('tổng ôn') || les.lessonNumber === 9
                  const categoryLabel = isListeningLesson ? 'Nghe hiểu' : 'Từ vựng'

                  const activityPills =
                    les.activities && les.activities.length > 0
                      ? les.activities.map((a) => a.title)
                      : ['Học', 'Flashcard', 'Trắc nghiệm', 'Bài kiểm tra']

                  const cardNode = (
                    <div
                      onClick={() => handleOpenLesson(les.lessonId)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          void handleOpenLesson(les.lessonId)
                        }
                      }}
                      className={cn(
                        'group relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-[1.5px] border-slate-800 bg-white p-4 shadow-[0_2px_0_rgba(15,23,42,0.06)] transition-all hover:border-blue-500 hover:shadow-md md:p-5',
                        isActive && 'border-2 border-blue-600 shadow-md',
                        isCompleted && 'border-emerald-600',
                      )}
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3.5">
                        {/* Icon trái (Quyển sách hoặc Tai nghe) */}
                        <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-50 text-slate-800">
                          {isListeningLesson ? (
                            <Headphones className="size-5 text-slate-800" />
                          ) : (
                            <BookOpen className="size-5 text-slate-800" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          {/* Hàng badge: [Buổi X] + [Đang học] */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2 py-0.5 text-xs font-bold text-amber-950">
                              Buổi {les.lessonNumber}
                            </span>
                            {showStudentProgress && isActive && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-2.5 py-0.5 text-xs font-bold text-white shadow-sm">
                                Đang học
                              </span>
                            )}
                            {showStudentProgress && isCompleted && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400 bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                                ✓ Đã hoàn thành
                              </span>
                            )}
                            {isLocked && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                                <Lock className="size-3" />
                                Chưa mở khóa
                              </span>
                            )}
                          </div>

                          {/* Tiêu đề buổi học */}
                          <h3 className="mt-1 text-sm font-extrabold text-slate-900 md:text-base">
                            {les.title}
                          </h3>

                          {/* Nhãn phân loại (Từ vựng / Nghe hiểu) */}
                          <p className="mt-0.5 text-xs font-semibold text-slate-500">{categoryLabel}</p>

                          {/* Hàng Pills: [⏱ ~30 phút] [Học (5 chữ)] [Flashcard] [Trắc nghiệm] [Bài kiểm tra] [Phiếu luyện viết] */}
                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-2.5 py-0.5 text-xs font-medium text-white">
                              <Clock className="size-3" />
                              {formatEstimatedTime(les.estimatedMinutes)}
                            </span>
                            {activityPills.map((pillTitle, pIdx) => (
                              <span
                                key={pIdx}
                                className="rounded-md border border-slate-700/80 bg-white px-2 py-0.5 text-xs font-medium text-slate-800"
                              >
                                {pillTitle}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Nút mũi tên phải [>] */}
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-white text-slate-800 transition-colors group-hover:bg-slate-100">
                        <ChevronRight className="size-4" />
                      </span>
                    </div>
                  )

                  return (
                    <div
                      key={les.lessonCode}
                      className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]"
                    >
                      {/* Cột trái (Dành cho Buổi lẻ: 1, 3, 5, 7, 9) */}
                      <div className={cn(!isOdd && 'hidden md:block')}>
                        {isOdd ? cardNode : <div />}
                      </div>

                      {/* Cột Trục giữa (Số thứ tự 1..9 + đường kẻ dọc) */}
                      <div className="hidden flex-col items-center self-stretch md:flex">
                        <div className="flex items-center">
                          {isOdd && <div className="h-0.5 w-5 bg-slate-500" />}
                          <button
                            type="button"
                            onClick={() => handleOpenLesson(les.lessonId)}
                            className={cn(
                              'flex size-10 items-center justify-center rounded-lg border-2 border-slate-900 text-sm font-black shadow-sm transition-transform hover:scale-105',
                              showStudentProgress && isActive
                                ? 'bg-[#2563EB] text-white'
                                : showStudentProgress && isCompleted
                                  ? 'bg-[#22C55E] text-slate-950'
                                  : 'bg-white text-slate-900',
                            )}
                          >
                            {les.lessonNumber}
                          </button>
                          {!isOdd && <div className="h-0.5 w-5 bg-slate-500" />}
                        </div>
                        <div className="my-1 w-0.5 flex-1 bg-slate-400" />
                      </div>

                      {/* Cột phải (Dành cho Buổi chẵn: 2, 4, 6, 8; trên mobile hiển thị luôn) */}
                      <div className={cn(isOdd && 'hidden md:block')}>
                        {!isOdd ? cardNode : <div />}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Hộp Cột mốc Hoàn thành Chặng ở đáy trục (Hình 4: "🏁 9 buổi · Hoàn thành chặng Bảng chữ cái Hangeul") */}
              <div className="mt-6 flex justify-center">
                <div className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-dashed border-slate-400 bg-white/90 px-6 py-3.5 text-xs font-bold text-slate-700 shadow-sm">
                  <Flag className="size-4 text-emerald-600" />
                  <span>
                    {selectedLevel.lessonsCount} buổi · Hoàn thành chặng {selectedLevel.title}
                  </span>
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      {/* =====================================================================
          VIEW 3: MÀN HÌNH CHI TIẾT BUỔI HỌC (STEPPER NGANG + THẺ CHỮ PHÁT ÂM - HÌNH 5)
      ===================================================================== */}
      {viewMode === 'lesson' && (
        <div className="flex flex-col gap-5">
          {/* Nút quay lại Chặng */}
          <div>
            <button
              type="button"
              onClick={() => setViewMode('stage')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
            >
              <ChevronLeft className="size-4" />
              <span>
                Chặng {activeLessonData?.lesson.levelTitle || selectedLevel?.title || 'Bảng chữ cái Hangeul'}
              </span>
            </button>
          </div>

          {/* Banner Chế độ Xem trước dành cho Quản trị viên */}
          {(isAdmin || inspectingStudent) && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-amber-500 bg-amber-50 p-3.5 shadow-sm text-amber-950">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-amber-200 text-amber-800">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-900">
                      Chế độ Xem trước của Quản trị viên (Admin Preview Mode)
                    </span>
                    <span className="rounded bg-amber-200 px-2 py-0.5 text-[10px] font-extrabold uppercase text-amber-950">
                      Bảo vệ dữ liệu
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-800 mt-0.5">
                    Bạn có thể trải nghiệm toàn bộ bài giảng, Flashcard và bài kiểm tra. Khi nộp bài, hệ thống sẽ chấm điểm chi tiết nhưng <strong>KHÔNG</strong> ghi đè tiến độ thật hay cộng điểm XP ảo.
                  </p>
                </div>
              </div>
            </div>
          )}

          {loadingLesson || !activeLessonData ? (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-white p-12 text-sm text-slate-500 shadow-sm">
              <Loader2 className="size-6 animate-spin text-[#2563EB]" />
              <span>Đang tải nội dung buổi học...</span>
            </div>
          ) : (
            <>
              {/* 3.1 Thẻ Header Buổi học + Thanh Stepper Hoạt động Ngang (Chuẩn Hình 5) */}
              <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-lg border-2 border-slate-900 bg-[#22C55E] text-xs font-black text-slate-950 shadow-sm">
                      {activeLessonData.lesson.levelBadge}
                    </span>
                    <span className="rounded-md border border-amber-400 bg-[#FEF08A] px-2.5 py-1 text-xs font-bold text-amber-950">
                      Buổi {activeLessonData.lesson.lessonNumber}/
                      {activeLessonData.lesson.totalLessonsInLevel ||
                        selectedLevel?.lessonsCount ||
                        9}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(() => {
                      const isThisTracked =
                        activeLessonFocus?.lessonId === activeLessonData.lesson.lessonId
                      const pm = String(Math.floor(pomodoroLeft / 60)).padStart(2, '0')
                      const ps = String(pomodoroLeft % 60).padStart(2, '0')
                      return (
                        <button
                          type="button"
                          onClick={() => {
                            startFocusForLesson({
                              lessonId: activeLessonData.lesson.lessonId,
                              lessonNumber: activeLessonData.lesson.lessonNumber,
                              lessonTitle: `Buổi ${activeLessonData.lesson.lessonNumber}: ${activeLessonData.lesson.title}`,
                              stageTitle: activeLessonData.lesson.levelTitle,
                              href: `/learning-path?lessonId=${activeLessonData.lesson.lessonId}`,
                            })
                          }}
                          style={
                            isThisTracked && pomodoroRunning
                              ? { backgroundColor: '#7C3AED', color: '#FFFFFF', borderColor: '#5B21B6' }
                              : { backgroundColor: '#F5F3FF', color: '#5B21B6', borderColor: '#C4B5FD' }
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold shadow-sm hover:opacity-90 transition"
                          title="Theo dõi buổi học này bằng đồng hồ Pomodoro"
                        >
                          <Timer className="size-3.5" />
                          {isThisTracked && pomodoroRunning
                            ? `Pomodoro ${pm}:${ps}`
                            : 'Bật Pomodoro (25p)'}
                        </button>
                      )
                    })()}
                    {showStudentProgress && (
                      <span className="rounded-full border border-emerald-400 bg-[#DCFCE7] px-3 py-0.5 text-xs font-bold text-emerald-900">
                        {activeLessonData.lesson.unlockStatusLabelVi} (
                        {activeLessonData.lesson.progressPercent}%)
                      </span>
                    )}
                  </div>
                </div>

                <h1 className="mt-3 text-xl font-black text-slate-900 md:text-2xl tracking-tight">
                  {activeLessonData.lesson.title}
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-600 md:text-sm">
                  {activeLessonData.lesson.subtitle} ·{' '}
                  {formatEstimatedTime(activeLessonData.lesson.estimatedMinutes)}
                </p>

                {/* Hàng Stepper Ngang: [📖 Học ✓] [🗂 Flashcard ✓] [⚡ Trắc nghiệm ✓] [✏️ File viết ✓] [📋 Bài kiểm tra ✓] */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {activeLessonData.activities.map((act, idx) => {
                    const meta = getStepperButtonMeta(act.activityType, act.title)
                    const Icon = meta.icon
                    const isCurrent = activeStepIndex === idx
                    return (
                      <button
                        key={act.activityId}
                        type="button"
                        onClick={() => setActiveStepIndex(idx)}
                        className={cn(
                          'inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-bold transition-all shadow-sm',
                          isCurrent
                            ? 'border-slate-900 bg-[#2563EB] text-white shadow'
                            : 'border-slate-800 bg-white text-slate-800 hover:bg-slate-50',
                        )}
                      >
                        <Icon className="size-4" />
                        <span>{meta.label}</span>
                        {act.isCompleted && (
                          <CheckCircle2
                            className={cn(
                              'size-4',
                              isCurrent ? 'text-emerald-300' : 'text-emerald-600',
                            )}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </section>

              {/* 3.2 Thẻ Nội dung Tương tác theo từng Bước (Step Content Card) */}
              {(() => {
                const currentAct =
                  activeLessonData.activities[activeStepIndex] ||
                  activeLessonData.activities[0]
                const stepType = currentAct?.activityType || 'theory'

                return (
                  <section className="rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 shadow-[0_2px_0_rgba(15,23,42,0.06)] md:p-6">
                    {/* BƯỚC "HỌC" (theory): Lưới thẻ chữ cái Hangeul bấm nghe âm đọc (Chuẩn Hình 5) + Lý thuyết & Từ vựng */}
                    {(stepType === 'theory' || stepType === 'grammar' || stepType === 'vocabulary') && (
                      <div className="flex flex-col gap-6">
                        {jamoSection && jamoSection.examples.length > 0 && (
                          <div>
                            <div className="text-xs font-medium text-slate-600 md:text-sm leading-relaxed">
                              <TheoryMarkdownRenderer
                                content={
                                  jamoSection.contentMd ||
                                  'Bấm vào từng chữ để nghe âm đọc. Học thuộc mặt chữ + cách đọc rồi thử Flashcard / Trắc nghiệm, hoặc mở File viết để in phiếu tập chữ.'
                                }
                              />
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
                              {jamoSection.examples.map((item, jIdx) => {
                                const isSelected = selectedJamoIndex === jIdx
                                return (
                                  <button
                                    key={jIdx}
                                    type="button"
                                    onClick={() => {
                                      setSelectedJamoIndex(jIdx)
                                      speakKorean(item.ko)
                                    }}
                                    className={cn(
                                      'flex min-h-32 flex-col items-center justify-center rounded-2xl border-[1.5px] border-slate-800 bg-white p-5 text-center transition-all hover:bg-blue-50/70 shadow-sm',
                                      isSelected
                                        ? 'border-2 border-[#2563EB] bg-blue-50 shadow-md'
                                        : 'hover:border-blue-500',
                                    )}
                                  >
                                    <span
                                      lang="ko"
                                      className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl"
                                    >
                                      {item.ko}
                                    </span>
                                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                                      <Volume2 className="size-3.5 text-[#2563EB]" />
                                      <span>{item.roman}</span>
                                    </span>
                                  </button>
                                )
                              })}
                            </div>

                            {/* Gợi ý khẩu hình & phát âm chi tiết khi bấm vào 1 chữ */}
                            {selectedJamoIndex !== null &&
                              jamoSection.examples[selectedJamoIndex] && (
                                <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-blue-400 bg-blue-50 p-4 text-xs text-blue-950">
                                  <div>
                                    <span className="font-extrabold text-slate-900">
                                      Chữ {jamoSection.examples[selectedJamoIndex].ko} [
                                      {jamoSection.examples[selectedJamoIndex].roman}]:
                                    </span>{' '}
                                    <span className="text-slate-700">{jamoSection.examples[selectedJamoIndex].vi}</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      speakKorean(jamoSection.examples[selectedJamoIndex].ko)
                                    }
                                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-900 bg-[#2563EB] px-3 py-1.5 font-bold text-white hover:bg-blue-600 shadow-sm"
                                  >
                                    <Volume2 className="size-4" />
                                    Nghe lại
                                  </button>
                                </div>
                              )}
                          </div>
                        )}

                        {/* Phần Lý thuyết chi tiết & Từ vựng ứng dụng của buổi học */}
                        {theorySections.map((sec) => (
                          <div
                            key={sec.sectionId}
                            className="rounded-xl border border-slate-300 bg-slate-50 p-5 text-slate-900"
                          >
                            <h3 className="text-sm font-extrabold text-slate-900">{sec.title}</h3>
                            <div className="mt-3">
                              <TheoryMarkdownRenderer content={sec.contentMd} />
                            </div>
                          </div>
                        ))}

                        {activeLessonData.grammars.length > 0 && (
                          <div className="rounded-xl border border-slate-300 bg-slate-50 p-5 text-slate-900">
                            <h3 className="text-sm font-extrabold text-emerald-900">
                              Cấu trúc Ngữ pháp trọng tâm
                            </h3>
                            <div className="mt-3 grid gap-3">
                              {activeLessonData.grammars.map((gr) => (
                                <div
                                  key={gr.grammarId}
                                  className="rounded-xl border border-slate-800 bg-white p-4 shadow-sm"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-base font-extrabold text-slate-900">
                                      {gr.pattern}
                                    </span>
                                    <span className="rounded-lg border border-emerald-400 bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                                      {gr.meaningVi}
                                    </span>
                                  </div>
                                  <p className="mt-1.5 text-xs text-slate-600">{gr.usage}</p>
                                  {gr.conjugation && (
                                    <p className="mt-1 text-xs text-violet-800">
                                      <strong>Cách chia:</strong> {gr.conjugation}
                                    </p>
                                  )}
                                  <p className="mt-2 text-xs font-semibold text-slate-900">
                                    예: {gr.exKo} →{' '}
                                    <span className="text-slate-600">{gr.exVi}</span>
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeLessonData.vocabularies.length > 0 && (
                          <div>
                            <h3 className="text-sm font-extrabold text-slate-900">
                              Từ vựng ghép vần ứng dụng ({activeLessonData.vocabularies.length} từ)
                            </h3>
                            <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                              {activeLessonData.vocabularies.map((v) => (
                                <button
                                  key={v.vocabId}
                                  type="button"
                                  onClick={() => speakKorean(v.ko)}
                                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-white p-3.5 text-left transition-colors hover:border-[#2563EB] shadow-sm"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <span lang="ko" className="text-xl font-black text-slate-900">
                                      {v.ko}
                                    </span>
                                    <Volume2 className="size-4 text-[#2563EB]" />
                                  </div>
                                  <p className="mt-1 text-xs font-bold text-emerald-800">{v.vi}</p>
                                  {v.hanja && (
                                    <span className="mt-1 inline-flex w-fit items-center rounded-md border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                                      漢 {v.hanja}
                                    </span>
                                  )}
                                  <p className="mt-0.5 text-[11px] text-slate-500">
                                    [{v.roman}] · {v.exKo}
                                  </p>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* BƯỚC "FLASHCARD": Lật thẻ 3D chữ cái + từ vựng */}
                    {stepType === 'flashcard' && (
                      <div className="flex flex-col items-center py-4">
                        {combinedFlashcards.length === 0 ? (
                          <p className="text-sm text-slate-500">
                            Không có thẻ Flashcard trong buổi học này.
                          </p>
                        ) : (
                          (() => {
                            const safeIdx =
                              ((flashcardIndex % combinedFlashcards.length) +
                                combinedFlashcards.length) %
                              combinedFlashcards.length
                            const card = combinedFlashcards[safeIdx]
                            return (
                              <div className="w-full max-w-lg">
                                <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500">
                                  <span>{card.typeLabel}</span>
                                  <span>
                                    Thẻ {safeIdx + 1} / {combinedFlashcards.length}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setFlashcardFlipped((f) => !f)}
                                  className="flex min-h-60 w-full flex-col items-center justify-center rounded-2xl border-2 border-slate-800 bg-white p-8 text-center shadow-md transition-transform hover:scale-[1.01]"
                                >
                                  {!flashcardFlipped ? (
                                    <>
                                      <span className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
                                        Bấm vào thẻ để lật xem đáp án
                                      </span>
                                      <p lang="ko" className="mt-5 text-5xl font-black text-slate-900 md:text-6xl">
                                        {card.front}
                                      </p>
                                      {card.isVocab && card.roman && (
                                        <p className="mt-3 text-lg font-bold text-[#6D28D9]">
                                          {card.roman}
                                        </p>
                                      )}
                                    </>
                                  ) : (
                                    <>
                                      <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                                        Cách đọc & Ý nghĩa
                                      </span>
                                      <p className="mt-3 text-2xl font-black text-[#2563EB]">
                                        {card.backTitle}
                                      </p>
                                      <p className="mt-2 text-sm text-slate-700 font-medium">{card.backSub}</p>
                                    </>
                                  )}
                                </button>

                                <div className="mt-4 flex items-center justify-between gap-3">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setFlashcardFlipped(false)
                                      setFlashcardIndex((i) => i - 1)
                                    }}
                                    className="h-10 flex-1 rounded-xl border border-slate-800 bg-white text-xs font-bold text-slate-800 hover:bg-slate-50 shadow-sm"
                                  >
                                    ← Thẻ trước
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => speakKorean(card.front)}
                                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-900 bg-[#2563EB] px-5 text-xs font-bold text-white hover:bg-blue-600 shadow-sm"
                                  >
                                    <Volume2 className="size-4" />
                                    Nghe âm đọc
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setFlashcardFlipped(false)
                                      setFlashcardIndex((i) => i + 1)
                                    }}
                                    className="h-10 flex-1 rounded-xl border border-slate-800 bg-white text-xs font-bold text-slate-800 hover:bg-slate-50 shadow-sm"
                                  >
                                    Thẻ tiếp →
                                  </button>
                                </div>
                              </div>
                            )
                          })()
                        )}
                      </div>
                    )}

                    {/* BƯỚC "KIỂM TRA ĐẦU BUỔI" (warmup_quiz - kiến thức buổi trước) HOẶC "TRẮC NGHIỆM" (practice_quiz - buổi hiện tại) */}
                    {(stepType === 'warmup_quiz' || stepType === 'practice_quiz') && (() => {
                      const activeQuestions =
                        stepType === 'warmup_quiz'
                          ? warmupPracticeQuestions
                          : interactivePracticeQuestions
                      return (
                      <div className="flex flex-col gap-5">
                        {activeQuestions.length === 0 ? (
                          <p className="text-sm text-slate-500">
                            Bạn đã sẵn sàng! Hãy bấm &ldquo;Bước tiếp theo&rdquo; để tiếp tục.
                          </p>
                        ) : (
                          (() => {
                            const safeQIdx =
                              ((practiceIdx % activeQuestions.length) +
                                activeQuestions.length) %
                              activeQuestions.length
                            const q = activeQuestions[safeQIdx]
                            return (
                              <div className="mx-auto w-full max-w-2xl">
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-semibold">
                                  <span className="font-bold text-[#2563EB]">
                                    {stepType === 'warmup_quiz'
                                      ? '⚡ Khởi động kiểm tra đầu buổi (Ôn tập kiến thức từ các buổi trước)'
                                      : '⚡ Luyện phản xạ Trắc nghiệm mặt chữ & từ vựng'}
                                  </span>
                                  <span>
                                    Câu {safeQIdx + 1}/{activeQuestions.length} · Đúng:{' '}
                                    <strong className="text-emerald-700">{practiceScore}</strong>
                                  </span>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-2">
                                  {[
                                    { id: 'read' as const, label: '📖 Đọc & Chọn' },
                                    { id: 'listen' as const, label: '🎧 Nghe & Chọn' },
                                    { id: 'typing' as const, label: '⌨️ Gõ tiếng Hàn' },
                                  ].map((m) => (
                                    <button
                                      key={m.id}
                                      type="button"
                                      onClick={() => {
                                        setPracticeMode(m.id)
                                        setPracticePickedOption(null)
                                        setTypingInput('')
                                        setTypingResult(null)
                                        if (m.id === 'listen') speakKorean(q.highlight)
                                      }}
                                      className={cn(
                                        'rounded-lg border px-3 py-1.5 text-xs font-bold transition',
                                        practiceMode === m.id
                                          ? 'border-slate-900 bg-slate-900 text-white'
                                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                                      )}
                                    >
                                      {m.label}
                                    </button>
                                  ))}
                                </div>

                                <div className="mt-3 rounded-2xl border border-slate-800 bg-white p-6 text-center shadow-sm">
                                  <button
                                    type="button"
                                    onClick={() => speakKorean(q.highlight)}
                                    className="mx-auto inline-flex items-center gap-2 rounded-2xl border border-blue-400 bg-blue-50 px-6 py-4 text-4xl font-black text-slate-900 hover:bg-blue-100 transition shadow-sm"
                                  >
                                    {practiceMode === 'listen' && !practicePickedOption ? (
                                      <span className="text-base font-bold text-[#2563EB]">
                                        🔊 Bấm để nghe phát âm
                                      </span>
                                    ) : practiceMode === 'typing' && !typingResult ? (
                                      <span className="text-lg font-bold text-slate-800">
                                        {q.correctText}
                                      </span>
                                    ) : (
                                      <span lang="ko">{q.highlight}</span>
                                    )}
                                    <Volume2 className="size-5 text-[#2563EB]" />
                                  </button>
                                  <p className="mt-4 text-sm font-bold text-slate-900">
                                    {practiceMode === 'typing'
                                      ? `Hãy gõ chữ tiếng Hàn tương ứng với "${q.correctText}":`
                                      : practiceMode === 'listen'
                                        ? 'Nghe âm thanh và chọn đáp án đúng:'
                                        : q.prompt}
                                  </p>

                                  {practiceMode === 'typing' ? (
                                    <div className="mx-auto mt-4 flex max-w-md flex-col gap-3">
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          lang="ko"
                                          value={typingInput}
                                          onChange={(e) => setTypingInput(e.target.value)}
                                          placeholder="Nhập chữ tiếng Hàn..."
                                          disabled={typingResult !== null}
                                          className="flex-1 rounded-xl border border-slate-800 px-4 py-2.5 text-center text-lg font-bold text-slate-900 outline-none focus:border-[#2563EB]"
                                        />
                                        <button
                                          type="button"
                                          disabled={!typingInput.trim() || typingResult !== null}
                                          onClick={() => {
                                            const ok = typingInput.trim() === q.highlight.trim()
                                            setTypingResult(ok ? 'correct' : 'wrong')
                                            setPracticePickedOption(ok ? q.correctText : '__wrong__')
                                            if (ok) setPracticeScore((s) => s + 1)
                                          }}
                                          className="rounded-xl border border-slate-900 bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-600 disabled:opacity-40"
                                        >
                                          Kiểm tra
                                        </button>
                                      </div>
                                      {typingResult && (
                                        <p className={cn('text-xs font-bold', typingResult === 'correct' ? 'text-emerald-700' : 'text-red-600')}>
                                          {typingResult === 'correct'
                                            ? '✓ Chính xác!'
                                            : `✗ Chưa đúng. Đáp án chuẩn là: ${q.highlight}`}
                                        </p>
                                      )}
                                    </div>
                                  ) : (
                                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                    {q.options.map((opt) => {
                                      const picked = practicePickedOption === opt
                                      const isCorrect = opt === q.correctText
                                      return (
                                        <button
                                          key={opt}
                                          type="button"
                                          onClick={() => {
                                            if (practicePickedOption) return
                                            setPracticePickedOption(opt)
                                            if (opt === q.correctText) {
                                              setPracticeScore((s) => s + 1)
                                            }
                                          }}
                                          className={cn(
                                            'rounded-xl border p-3.5 text-sm font-bold transition-all shadow-sm',
                                            practicePickedOption
                                              ? isCorrect
                                                ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                                                : picked
                                                  ? 'border-red-500 bg-red-100 text-red-900'
                                                  : 'border-slate-300 bg-slate-100 text-slate-400'
                                              : 'border-slate-800 bg-white text-slate-900 hover:border-[#2563EB]',
                                          )}
                                        >
                                          {opt}
                                        </button>
                                      )
                                    })}
                                  </div>
                                  )}

                                  {practicePickedOption && (
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-left text-xs">
                                      <div>
                                        <p className="font-bold text-emerald-800">
                                          Đáp án đúng: {q.correctText}
                                        </p>
                                        <p className="mt-0.5 text-slate-600">
                                          {q.explanation}
                                        </p>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setPracticePickedOption(null)
                                          setTypingInput('')
                                          setTypingResult(null)
                                          setPracticeIdx((i) => i + 1)
                                        }}
                                        className="rounded-lg border border-slate-900 bg-[#2563EB] px-4 py-2 font-bold text-white hover:bg-blue-600 shadow-sm"
                                      >
                                        Câu tiếp theo →
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )
                          })()
                        )}
                      </div>
                    )
                    })()}

                    {/* BƯỚC "FILE VIẾT" (writing_sheet): Tập tô ô ly trực tiếp + Phiếu in + 원고지 cho tất cả 7 chặng */}
                    {stepType === 'writing_sheet' && (
                      <div className="flex flex-col gap-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="text-base font-extrabold text-slate-900">
                              Luyện viết tô chữ ô ly — {activeLessonData.lesson.title}
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-600">
                              Bạn có thể tô chữ trực tiếp trên bảng ô ly ngay bên dưới, in phiếu ra giấy, hoặc mở Bảng Ô Ly Luyện Viết AI (đã lọc riêng chữ của bài này).
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (typeof document === 'undefined' || lessonWritingItems.length === 0) return
                                const escapeHtml = (s: string) =>
                                  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                                const rowsHtml = lessonWritingItems
                                  .slice(0, 8)
                                  .map(
                                    (item) => `
                                    <tr>
                                      <td class="col-sample"><div class="box sample">${escapeHtml(item.char)}</div></td>
                                      <td class="col-hint">${escapeHtml(item.wordSource || item.roman || '')}</td>
                                      <td><div class="box trace">${escapeHtml(item.char)}</div></td>
                                      <td><div class="box trace">${escapeHtml(item.char)}</div></td>
                                      <td><div class="box blank"></div></td>
                                      <td><div class="box blank"></div></td>
                                      <td><div class="box blank"></div></td>
                                    </tr>`,
                                  )
                                  .join('')

                                const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <title>Phiếu mẫu ô ly — ${escapeHtml(activeLessonData.lesson.title)}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: "Nunito", "Segoe UI", "Malgun Gothic", sans-serif; color: #0f172a; margin: 0; padding: 0; }
    .header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 16px; }
    .title { font-size: 16px; font-weight: 800; }
    .brand { font-size: 12px; font-weight: 800; color: #6d28d9; }
    table { width: 100%; border-collapse: collapse; }
    th { font-size: 11px; color: #475569; text-align: center; padding: 8px 6px; border-bottom: 1.5px solid #cbd5e1; }
    th.left { text-align: left; }
    td { padding: 10px 6px; text-align: center; border-bottom: 1px solid #e2e8f0; vertical-align: middle; }
    td.col-sample, td.col-hint { text-align: left; }
    td.col-hint { font-size: 12px; font-weight: 700; color: #2563eb; }
    .box { width: 54px; height: 54px; margin: 0 auto; display: inline-flex; align-items: center; justify-content: center; border-radius: 10px; font-size: 26px; font-weight: 900; font-family: "Malgun Gothic", "Noto Sans KR", sans-serif; }
    .box.sample { border: 1.5px solid #0f172a; background: #eff6ff; color: #0f172a; }
    .box.trace { border: 1.5px dashed #94a3b8; background: #f8fafc; color: #cbd5e1; }
    .box.blank { border: 1.5px dashed #cbd5e1; background: #ffffff; }
  </style>
</head>
<body>
  <div class="header">
    <div class="title">Phiếu luyện viết tô chữ ô ly — ${escapeHtml(activeLessonData.lesson.title)}</div>
    <div class="brand">HANGO · Học tiếng Hàn</div>
  </div>
  <table>
    <thead>
      <tr>
        <th class="left">Chữ mẫu</th>
        <th class="left">Gợi ý / Từ gốc</th>
        <th>Ô tô mẫu 1</th>
        <th>Ô tô mẫu 2</th>
        <th>Ô tự viết 1</th>
        <th>Ô tự viết 2</th>
        <th>Ô tự viết 3</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`

                                const iframe = document.createElement('iframe')
                                iframe.style.position = 'fixed'
                                iframe.style.right = '0'
                                iframe.style.bottom = '0'
                                iframe.style.width = '0'
                                iframe.style.height = '0'
                                iframe.style.border = '0'
                                document.body.appendChild(iframe)
                                const doc = iframe.contentWindow?.document
                                if (!doc) {
                                  document.body.removeChild(iframe)
                                  return
                                }
                                doc.open()
                                doc.write(html)
                                doc.close()
                                setTimeout(() => {
                                  iframe.contentWindow?.focus()
                                  iframe.contentWindow?.print()
                                  setTimeout(() => {
                                    if (iframe.parentNode) iframe.parentNode.removeChild(iframe)
                                  }, 1500)
                                }, 150)
                              }}
                              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-800 bg-white px-4 text-xs font-bold text-slate-800 hover:bg-slate-50 shadow-sm"
                            >
                              <Printer className="size-4 text-blue-600" />
                              <span>In phiếu tô chữ</span>
                            </button>
                            <Link
                              href={`/ai?tab=handwriting${
                                lessonWritingItems.length > 0
                                  ? `&chars=${encodeURIComponent(lessonWritingItems.map((x) => x.char).join(','))}`
                                  : ''
                              }&lesson=${encodeURIComponent(activeLessonData.lesson.title)}`}
                              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-4 text-xs font-bold text-white shadow-sm hover:bg-blue-600"
                            >
                              <PenTool className="size-4" />
                              <span>Mở Bảng Ô Ly Luyện Viết AI</span>
                            </Link>
                          </div>
                        </div>

                        {/* Bảng ô ly tương tác trực tiếp ngay trong bài học (áp dụng cho cả 7 chặng) */}
                        {lessonWritingItems.length > 0 && (
                          <InlineOlyPad items={lessonWritingItems} onSpeak={speakKorean} />
                        )}

                        {/* Giấy ô vuông 원고지 & Luyện viết câu/đoạn văn cho Chặng 2-7 (TOPIK I & II) */}
                        {(!jamoSection || jamoSection.examples.length === 0 || (activeLessonData.lesson.levelDisplayOrder ?? 1) >= 2) && (
                          <div className="rounded-2xl border border-slate-800 bg-slate-50 p-5 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src="/images/mascot/hango-ai-writing.png"
                                  alt="AI 쓰기 - Luyện viết 원고지"
                                  className="h-20 w-auto shrink-0 object-contain drop-shadow-sm"
                                />
                                <div>
                                  <h4 className="text-sm font-extrabold text-slate-900">
                                    Luyện viết câu &amp; đoạn văn trên giấy ô vuông (원고지)
                                  </h4>
                                  <p className="mt-0.5 text-xs text-slate-600">
                                    {(activeLessonData.lesson.levelDisplayOrder ?? 1) >= 4
                                      ? 'Thực hành viết đoạn văn chuẩn TOPIK II (Câu 51–54: 200–700 ký tự). Áp dụng từ vựng & ngữ pháp vừa học.'
                                      : 'Thực hành đặt 3–5 câu hoàn chỉnh sử dụng từ vựng và ngữ pháp của buổi học.'}
                                  </p>
                                </div>
                              </div>
                              <span className="rounded-full border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-bold text-slate-800">
                                {wongojiText.length} ký tự
                              </span>
                            </div>

                            <textarea
                              lang="ko"
                              rows={5}
                              value={wongojiText}
                              onChange={(e) => setWongojiText(e.target.value)}
                              placeholder="Nhập câu hoặc đoạn văn tiếng Hàn của bạn tại đây..."
                              className="mt-3 w-full rounded-xl border border-slate-800 bg-white p-3.5 text-sm leading-7 text-slate-900 outline-none focus:border-[#2563EB]"
                            />

                            {wongojiText.length > 0 && (
                              <div className="mt-3 rounded-xl border border-slate-300 bg-white p-3">
                                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                  Xem trước trên ô giấy 원고지 ({Math.min(wongojiText.length, 60)} ô đầu)
                                </p>
                                <div className="grid grid-cols-10 gap-0.5 sm:grid-cols-15 md:grid-cols-20">
                                  {Array.from(wongojiText.slice(0, 60)).map((ch, idx) => (
                                    <span
                                      key={idx}
                                      lang="ko"
                                      className="flex aspect-square items-center justify-center border border-rose-300 bg-rose-50/30 text-xs font-bold text-slate-900"
                                    >
                                      {ch === ' ' ? '' : ch}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Phiếu ô ly dùng để in ra giấy (cho tất cả các chặng) */}
                        {lessonWritingItems.length > 0 && (
                          <div
                            id="hango-oly-print-sheet"
                            className="overflow-x-auto rounded-xl border border-slate-300 bg-white p-4 shadow-sm"
                          >
                            <div className="mb-3 flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-slate-800">
                                Phiếu mẫu ô ly — {activeLessonData.lesson.title}
                              </p>
                              <span className="text-[11px] font-semibold text-slate-500">HANGO</span>
                            </div>
                            <table className="w-full border-collapse text-center">
                              <thead>
                                <tr className="border-b border-slate-300 text-xs text-slate-600">
                                  <th className="p-2 text-left">Chữ mẫu</th>
                                  <th className="p-2 text-left">Gợi ý / Từ gốc</th>
                                  <th className="p-2">Ô tô mẫu 1</th>
                                  <th className="p-2">Ô tô mẫu 2</th>
                                  <th className="p-2">Ô tự viết 1</th>
                                  <th className="p-2">Ô tự viết 2</th>
                                  <th className="p-2">Ô tự viết 3</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {lessonWritingItems.slice(0, 8).map((item, idx) => (
                                  <tr key={`${item.char}-${idx}`}>
                                    <td className="p-2 text-left">
                                      <span
                                        lang="ko"
                                        className="inline-flex size-12 items-center justify-center rounded-xl border border-slate-800 bg-blue-50 text-2xl font-black text-slate-900 shadow-sm"
                                      >
                                        {item.char}
                                      </span>
                                    </td>
                                    <td className="p-2 text-left text-xs font-bold text-[#2563EB]">
                                      {item.wordSource ? (
                                        <span lang="ko">{item.wordSource}</span>
                                      ) : (
                                        item.roman || ''
                                      )}
                                    </td>
                                    {[0, 1].map((cell) => (
                                      <td key={cell} className="p-2">
                                        <span
                                          lang="ko"
                                          className="inline-flex size-12 items-center justify-center rounded-lg border border-dashed border-slate-400 bg-slate-50 text-2xl font-black text-slate-300"
                                        >
                                          {item.char}
                                        </span>
                                      </td>
                                    ))}
                                    {[0, 1, 2].map((cell) => (
                                      <td key={cell} className="p-2">
                                        <span className="inline-flex size-12 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white" />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}

                    {/* BƯỚC "BÀI KIỂM TRA" (final_test): Chấm điểm Backend >= 80% mở khóa buổi tiếp theo */}
                    {stepType === 'final_test' && (
                      <div className="flex flex-col gap-5">
                        {!activeLessonData.lesson.canTakeFinalQuiz && (
                          <div className="flex items-start justify-between gap-3 rounded-xl border border-amber-500 bg-amber-50 p-4 text-xs text-amber-950 shadow-sm">
                            <div className="flex items-start gap-2.5">
                              <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-600" />
                              <div>
                                <p className="font-bold">
                                  Bạn còn hoạt động bắt buộc trước bài kiểm tra chưa đánh dấu hoàn thành!
                                </p>
                                <p className="mt-0.5 text-amber-800">
                                  Hãy dùng nút <strong>&ldquo;Bước tiếp theo&rdquo;</strong> ở từng bước trước hoặc bấm nút bên phải để hoàn thành nhanh các bước lý thuyết trước khi nộp bài.
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                for (const act of activeLessonData.activities) {
                                  if (act.isRequired && act.activityType !== 'final_test' && !act.isCompleted) {
                                    await handleCompleteActivity(act.activityId, false)
                                  }
                                }
                              }}
                              className="shrink-0 rounded-lg border border-slate-900 bg-[#FEF08A] px-3 py-1.5 font-bold text-amber-950 hover:bg-amber-200 shadow-sm"
                            >
                              Đánh dấu đã học các bước trước
                            </button>
                          </div>
                        )}

                        {activeLessonData.exercises.map((ex) => (
                          <div key={ex.exerciseId} className="flex flex-col gap-4">
                            <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-slate-900">
                              <h3 className="text-base font-extrabold text-slate-900">{ex.title}</h3>
                              <p className="mt-1 text-xs text-slate-600">
                                {ex.description} · Ngưỡng đạt:{' '}
                                <strong className="text-emerald-700">{ex.passingScorePercent}%</strong>
                              </p>
                            </div>

                            {ex.questions.map((q, qIdx) => {
                              const reviewItem = quizResult?.questionsReview.find(
                                (r) => r.questionId === q.questionId,
                              )
                              return (
                                <div
                                  key={q.questionId}
                                  className="rounded-2xl border border-slate-300 bg-slate-50 p-5 text-slate-900"
                                >
                                  <p className="text-sm font-bold text-slate-900">
                                    Câu {qIdx + 1}: {q.promptText}
                                  </p>

                                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                    {q.options.map((opt) => {
                                      const selected = selectedAnswers[q.questionId] === opt.optionId
                                      const isCorrectOpt =
                                        reviewItem && reviewItem.correctOptionId === opt.optionId
                                      const isWrongSelected =
                                        reviewItem && selected && !reviewItem.isCorrect

                                      return (
                                        <button
                                          key={opt.optionId}
                                          type="button"
                                          onClick={() =>
                                            setSelectedAnswers((prev) => ({
                                              ...prev,
                                              [q.questionId]: opt.optionId,
                                            }))
                                          }
                                          className={cn(
                                            'flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-all shadow-sm',
                                            isCorrectOpt
                                              ? 'border-emerald-500 bg-emerald-100 text-emerald-950 font-bold'
                                              : isWrongSelected
                                                ? 'border-red-500 bg-red-100 text-red-950'
                                                : selected
                                                  ? 'border-slate-900 bg-[#2563EB] text-white font-bold'
                                                  : 'border-slate-800 bg-white text-slate-900 hover:border-blue-500',
                                          )}
                                        >
                                          <span className={cn(
                                            'flex size-6 shrink-0 items-center justify-center rounded-lg font-bold',
                                            selected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-800'
                                          )}>
                                            {opt.optionLabel}
                                          </span>
                                          <span>{opt.optionText}</span>
                                        </button>
                                      )
                                    })}
                                  </div>

                                  {reviewItem && (
                                    <div
                                      className={cn(
                                        'mt-3 rounded-xl border p-3 text-xs',
                                        reviewItem.isCorrect
                                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                                          : 'border-amber-500 bg-amber-50 text-amber-950',
                                      )}
                                    >
                                      <p className="font-bold">
                                        {reviewItem.isCorrect
                                          ? '✓ Chính xác!'
                                          : `✗ Chưa đúng — Đáp án đúng là ${reviewItem.correctOptionLabel}: ${reviewItem.correctOptionText}`}
                                      </p>
                                      <p className="mt-1 text-slate-700">
                                        💡 Giải thích: {reviewItem.explanationVi}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              )
                            })}

                            {quizResult && (
                              <div
                                className={cn(
                                  'rounded-2xl border-2 p-5 shadow-sm',
                                  quizResult.passed
                                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                                    : 'border-amber-600 bg-amber-50 text-amber-950',
                                )}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                  <div>
                                    <h4 className="text-base font-extrabold">
                                      Kết quả: {quizResult.scorePercent}% ({quizResult.correctCount}/
                                      {quizResult.totalQuestions} câu đúng) —{' '}
                                      {quizResult.passed ? 'ĐẠT (>= 80%)' : 'CHƯA ĐẠT (< 80%)'}
                                    </h4>
                                    <p className="mt-1 text-xs">{quizResult.message}</p>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    {!quizResult.passed && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setQuizResult(null)
                                          setSelectedAnswers({})
                                        }}
                                        className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-900 bg-[#FEF08A] px-4 text-xs font-extrabold text-amber-950 shadow-sm hover:bg-amber-200"
                                      >
                                        <RotateCcw className="size-4" />
                                        Làm lại bài kiểm tra
                                      </button>
                                    )}
                                    {quizResult.passed && quizResult.unlockedNextLessonId && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleOpenLesson(quizResult.unlockedNextLessonId!)
                                        }
                                        className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-900 bg-[#22C55E] px-4 text-xs font-extrabold text-slate-950 shadow-sm hover:bg-emerald-400"
                                      >
                                        <span>Sang buổi học tiếp theo</span>
                                        <ChevronRight className="size-4" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}

                            <div className="flex justify-end">
                              <button
                                type="button"
                                disabled={submittingQuiz}
                                onClick={() => handleSubmitQuiz(ex.exerciseId)}
                                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-6 text-sm font-bold text-white shadow-sm hover:bg-blue-600 disabled:opacity-50"
                              >
                                <Sparkles className="size-4" />
                                <span>
                                  {submittingQuiz
                                    ? 'Đang chấm điểm tại Backend...'
                                    : 'Nộp bài kiểm tra cuối buổi'}
                                </span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                )
              })()}

              {/* 3.3 Thanh điều hướng dưới cùng: [< Bước trước] và [Bước tiếp theo ->] (Chuẩn Hình 5) */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <button
                  type="button"
                  disabled={activeStepIndex <= 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-800 bg-white px-5 text-xs font-bold text-slate-400 transition-colors hover:text-slate-700 disabled:opacity-40 shadow-sm"
                >
                  <ArrowLeft className="size-4" />
                  <span>Bước trước</span>
                </button>

                {activeStepIndex < activeLessonData.activities.length - 1 ? (
                  <button
                    type="button"
                    disabled={completingActivityId !== null}
                    onClick={handleNextStepButton}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-900 bg-[#2563EB] px-6 text-xs font-bold text-white shadow-sm transition-all hover:bg-blue-600 disabled:opacity-50"
                  >
                    <span>
                      {completingActivityId !== null ? 'Đang lưu tiến độ...' : 'Bước tiếp theo'}
                    </span>
                    <ArrowRight className="size-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setViewMode('stage')}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-800 bg-white px-6 text-xs font-bold text-slate-800 hover:bg-slate-50 shadow-sm"
                  >
                    <span>Về danh sách buổi học</span>
                    <ChevronRight className="size-4" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Modal Kiểm tra trình độ đầu vào (Placement Test) */}
      {showPlacementModal && (() => {
        const placementQuestions = [
          {
            prompt: 'Chữ cái "ㅏ" trong bảng chữ cái Hangeul đọc là gì?',
            options: ['a', 'o', 'u', 'i'],
            correct: 0,
            levelLabel: 'Chặng 1 (Nhập môn)',
          },
          {
            prompt: 'Từ "안녕하세요" có nghĩa là gì?',
            options: ['Cảm ơn', 'Xin chào', 'Xin lỗi', 'Tạm biệt'],
            correct: 1,
            levelLabel: 'Chặng 2 (TOPIK 1)',
          },
          {
            prompt: 'Chọn cấu trúc đúng cho "Vì trời mưa nên tôi ở nhà":',
            options: [
              '비가 와서 집에 있어요.',
              '비가 오고 집에 있어요.',
              '비가 오면 집에 있어요.',
              '비가 오지만 집에 있어요.',
            ],
            correct: 0,
            levelLabel: 'Chặng 3 (TOPIK 2)',
          },
          {
            prompt: 'Từ Hán-Hàn "경제 (經濟)" có nghĩa tiếng Việt là gì?',
            options: ['Văn hóa', 'Môi trường', 'Kinh tế', 'Giáo dục'],
            correct: 2,
            levelLabel: 'Chặng 4 (TOPIK 3)',
          },
          {
            prompt: 'Cấu trúc "-(으)므로" thường được dùng trong ngữ cảnh nào?',
            options: [
              'Hội thoại thân mật với bạn bè',
              'Văn viết trang trọng / học thuật (câu 53–54)',
              'Ra lệnh cho người dưới',
              'Hỏi đường đi',
            ],
            correct: 1,
            levelLabel: 'Chặng 5–6 (TOPIK 4–5)',
          },
        ]
        const curQ = placementQuestions[placementIdx]
        const recommendedStageOrder =
          placementScore <= 1 ? 1 : placementScore === 2 ? 2 : placementScore === 3 ? 3 : placementScore === 4 ? 4 : 5
        const targetLevel =
          levels.find((lv) => lv.displayOrder === recommendedStageOrder) || levels[0]

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl border-[1.5px] border-slate-800 bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-900">
                  🎯 Đánh giá năng lực & Mở khóa Lộ trình
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    if (profile?.uid && typeof window !== 'undefined') {
                      sessionStorage.setItem(`hango_placement_dismissed_${profile.uid}`, '1')
                    }
                    setShowPlacementModal(false)
                  }}
                  className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Đóng
                </button>
              </div>

              {!placementQuickQuiz ? (
                <div className="mt-4 space-y-4">
                  <div className="flex items-center gap-4 rounded-xl border border-violet-300 bg-violet-50 p-4 text-xs leading-relaxed text-slate-800">
                    <img
                      src="/images/mascot/hango-fighting.png"
                      alt="Linh vật HANGO cổ vũ"
                      className="h-20 w-auto shrink-0 object-contain"
                    />
                    <div>
                      <p className="text-sm font-black text-violet-950">
                        Thi thử TOPIK I ngẫu nhiên trước khi vào Lộ trình
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        <li>
                          • <b>Bước 1:</b> Làm ngẫu nhiên <b>1 đề thi thử TOPIK I</b> để kiểm tra nền tảng Nghe &amp; Đọc.
                        </li>
                        <li>
                          • <b>Đạt trên 70%:</b> Hệ thống phân tích điểm mạnh/yếu và mời bạn làm tiếp <b>1 đề TOPIK II ngẫu nhiên</b> để đánh giá sâu &amp; mở khóa đúng Chặng 4–7.
                        </li>
                        <li>
                          • <b>Dưới hoặc bằng 70%:</b> Hệ thống chỉ rõ điểm mạnh/yếu, lỗi hay sai &amp; mở khóa ngay Chặng Sơ cấp (Chặng 2–3) phù hợp.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <Link
                      href="/topik?placement=topik1"
                      onClick={() => setShowPlacementModal(false)}
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-900 bg-[#7C3AED] px-5 text-xs font-bold text-white shadow-sm hover:bg-[#6D28D9]"
                    >
                      Bắt đầu thi thử TOPIK I (Ngẫu nhiên) →
                    </Link>
                    <button
                      type="button"
                      onClick={() => setPlacementQuickQuiz(true)}
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-800 bg-white px-4 text-xs font-bold text-slate-800 hover:bg-slate-50"
                    >
                      Hoặc làm nhanh 5 câu trắc nghiệm cơ bản
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (profile?.uid && typeof window !== 'undefined') {
                          sessionStorage.setItem(`hango_placement_dismissed_${profile.uid}`, '1')
                        }
                        setShowPlacementModal(false)
                      }}
                      className="text-center text-xs font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Bỏ qua, tự học từ Chặng 1
                    </button>
                  </div>
                </div>
              ) : !placementDone && curQ ? (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Câu {placementIdx + 1}/{placementQuestions.length}</span>
                    <span className="text-[#7C3AED]">{curQ.levelLabel}</span>
                  </div>
                  <p className="mt-3 text-sm font-bold text-slate-900">{curQ.prompt}</p>
                  <div className="mt-4 grid gap-2.5">
                    {curQ.options.map((opt, idx) => {
                      const isPicked = placementPicked === idx
                      const isCorrect = idx === curQ.correct
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            if (placementPicked !== null) return
                            setPlacementPicked(idx)
                            if (isCorrect) setPlacementScore((s) => s + 1)
                          }}
                          className={cn(
                            'rounded-xl border p-3 text-left text-xs font-bold transition',
                            placementPicked !== null
                              ? isCorrect
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                : isPicked
                                  ? 'border-red-500 bg-red-50 text-red-900'
                                  : 'border-slate-200 bg-slate-50 text-slate-400'
                              : 'border-slate-800 bg-white text-slate-900 hover:border-[#7C3AED]',
                          )}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                  {placementPicked !== null && (
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          if (placementIdx + 1 < placementQuestions.length) {
                            setPlacementIdx((i) => i + 1)
                            setPlacementPicked(null)
                          } else {
                            setPlacementDone(true)
                          }
                        }}
                        className="rounded-xl border border-slate-900 bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white hover:bg-[#6D28D9]"
                      >
                        {placementIdx + 1 < placementQuestions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-4 text-center">
                  <p className="text-sm font-bold text-slate-600">
                    Bạn trả lời đúng <strong className="text-emerald-700">{placementScore}/{placementQuestions.length}</strong> câu
                  </p>
                  <p className="mt-2 text-base font-black text-slate-900">
                    Gợi ý bắt đầu từ: {targetLevel?.title || `Chặng ${recommendedStageOrder}`}
                  </p>
                  <div className="mt-5 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={async () => {
                        setShowPlacementModal(false)
                        if (profile?.uid && typeof window !== 'undefined') {
                          try {
                            localStorage.setItem(`hango_placement_done_${profile.uid}`, '1')
                          } catch {
                            // ignore
                          }
                        }
                        if (targetLevel && targetLevel.displayOrder > 1 && token) {
                          try {
                            await fetch('/api/learning-progress/placement-unlock', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${token}`,
                              },
                              body: JSON.stringify({
                                targetDisplayOrder: targetLevel.displayOrder,
                                source: 'placement-quick-quiz',
                                correctCount: placementScore,
                                totalQuestions: placementQuestions.length,
                              }),
                            })
                            await fetchLearningPath()
                            await fetchLevelDetail(targetLevel.levelId)
                          } catch {
                            // ignore unlock error
                          }
                        }
                        if (targetLevel) {
                          void handleOpenStage(targetLevel.levelId)
                        }
                      }}
                      className="rounded-xl border border-slate-900 bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-600"
                    >
                      Đi tới {targetLevel?.badgeText || 'Chặng gợi ý'} →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      })()}

      {/* Modal Quản trị Nội dung Lộ trình dành cho Admin */}
      {isAdmin && (
        <AdminCurriculumModal
          isOpen={showAdminModal}
          onClose={() => setShowAdminModal(false)}
          token={token}
          levels={levels}
          onRefreshCurriculum={async () => {
            await fetchLearningPath()
            if (selectedLevelId) {
              await fetchLevelDetail(selectedLevelId)
            }
          }}
          onPreviewLesson={(lessonId) => {
            void handleOpenLesson(lessonId)
          }}
        />
      )}

      {/* Modal Theo dõi Tiến độ Học viên dành cho Admin */}
      {isAdmin && (
        <StudentTrackingModal
          isOpen={showStudentTrackingModal}
          onClose={() => setShowStudentTrackingModal(false)}
          token={token}
          onInspectStudent={(st) => {
            setInspectingStudent(st)
            setViewMode('all')
            void fetchLearningPath(st.uid)
          }}
        />
      )}
    </main>
  </div>
)
}
