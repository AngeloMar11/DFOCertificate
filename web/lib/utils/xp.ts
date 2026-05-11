import { LEVELS, type LevelName } from '@/types'

export function getLevelFromXp(xp: number): LevelName {
  let level: LevelName = 'Aprendiz'
  for (const l of LEVELS) {
    if (xp >= l.min_xp) level = l.name
  }
  return level
}

export function getXpToNextLevel(xp: number): {
  currentXp: number
  neededXp: number
  pct: number
  nextLevel: LevelName | null
} {
  const currentIdx = [...LEVELS].reverse().findIndex(l => xp >= l.min_xp)
  const idx = LEVELS.length - 1 - currentIdx
  const next = LEVELS[idx + 1]

  if (!next) {
    return { currentXp: xp, neededXp: xp, pct: 100, nextLevel: null }
  }

  const base = LEVELS[idx].min_xp
  const current = xp - base
  const needed = next.min_xp - base

  return {
    currentXp: current,
    neededXp: needed,
    pct: Math.round((current / needed) * 100),
    nextLevel: next.name,
  }
}
