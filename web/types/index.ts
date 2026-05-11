export type LevelName = 'Aprendiz' | 'Dev Junior' | 'Developer' | 'Senior Dev' | 'Arquitecto'
export type QuestionType = 'single' | 'multi'
export type DomainId = 'd1' | 'd2' | 'd3' | 'd4' | 'd5'
export type LessonBlockType = 'text' | 'code' | 'tip' | 'warning' | 'example'
export type Difficulty = 'easy' | 'medium' | 'hard'

export const XP_RULES = {
  lesson_complete: 10,
  quiz_correct: 10,
  quiz_incorrect: 0,
  streak_day: 5,
  badge_earned: 25,
  lesson_bonus: 20,
  domain_complete: 100,
} as const

export const LEVELS: { name: LevelName; min_xp: number }[] = [
  { name: 'Aprendiz',   min_xp: 0 },
  { name: 'Dev Junior', min_xp: 50 },
  { name: 'Developer',  min_xp: 150 },
  { name: 'Senior Dev', min_xp: 300 },
  { name: 'Arquitecto', min_xp: 500 },
]

export const HEARTS = {
  max: 5,
  lost_on_wrong: 1,
  regenerate_hours: 4,
} as const

export interface Domain {
  id: DomainId
  name: string
  weight: string
  color: string
  lessonCount: number
}

export interface LessonBlock {
  type: LessonBlockType
  content: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  difficulty: Difficulty
}

export interface Lesson {
  id: string
  domainId: DomainId
  title: string
  content: LessonBlock[]
  quiz: QuizQuestion[]
  xpReward: number
  estimatedMinutes: number
  order: number
}

/** Pregunta del banco de examen oficial (MB-500 PDF). Soporta single y multi-answer. */
export interface ExamQuestion {
  id: string
  domainId: DomainId
  topic: string
  type: QuestionType
  question: string
  options: string[]
  correctIndexes: number[]
  explanation: string
  difficulty: Difficulty
  source: 'pdf-mb500'
}

export interface QuizAttempt {
  question_id: string
  selected_index: number
  is_correct: boolean
  attempted_at: string
}

export interface LocalProgress {
  xp_total: number
  streak_count: number
  last_study_date: string
  level: LevelName
  hearts: number
  last_heart_regen: string
  completed_lessons: string[]
  quiz_attempts: QuizAttempt[]
  earned_badges: string[]
}
