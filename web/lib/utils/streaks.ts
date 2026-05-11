export function todayIso(): string {
  return new Date().toISOString().split('T')[0]
}

export function calculateStreak(lastStudyDate: string, currentStreak: number): number {
  if (!lastStudyDate) return 1

  const last = new Date(lastStudyDate)
  const today = new Date()
  last.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)

  const diffDays = Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return currentStreak
  if (diffDays === 1) return currentStreak + 1
  return 1
}

export function isStreakAlive(lastStudyDate: string): boolean {
  if (!lastStudyDate) return false
  const last = new Date(lastStudyDate)
  const today = new Date()
  last.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)
  const diff = Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))
  return diff <= 1
}
