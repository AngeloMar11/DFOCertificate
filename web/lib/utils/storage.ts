import type { LocalProgress } from '@/types'

const STORAGE_KEY = 'd365_progress'

const DEFAULT_PROGRESS: LocalProgress = {
  xp_total: 0,
  streak_count: 0,
  last_study_date: '',
  level: 'Aprendiz',
  hearts: 5,
  last_heart_regen: new Date().toISOString(),
  completed_lessons: [],
  quiz_attempts: [],
  earned_badges: [],
}

export function getProgress(): LocalProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return DEFAULT_PROGRESS
  try {
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(progress: LocalProgress): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function updateProgress(patch: Partial<LocalProgress>): LocalProgress {
  const current = getProgress()
  const updated = { ...current, ...patch }
  saveProgress(updated)
  return updated
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
