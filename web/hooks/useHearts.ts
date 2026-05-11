'use client'

import { useEffect, useState } from 'react'
import { getProgress, saveProgress } from '@/lib/utils/storage'
import { HEARTS } from '@/types'

export function useHearts() {
  const [hearts, setHearts] = useState<number>(HEARTS.max)

  useEffect(() => {
    const p = getProgress()
    const last = new Date(p.last_heart_regen).getTime()
    const now = Date.now()
    const hoursElapsed = (now - last) / (1000 * 60 * 60)
    const regenerated = Math.floor(hoursElapsed / HEARTS.regenerate_hours)

    if (regenerated > 0 && p.hearts < HEARTS.max) {
      const newHearts = Math.min(p.hearts + regenerated, HEARTS.max)
      saveProgress({ ...p, hearts: newHearts, last_heart_regen: new Date().toISOString() })
      setHearts(newHearts)
    } else {
      setHearts(p.hearts)
    }
  }, [])

  const timeToNextHeart = (): string => {
    const p = getProgress()
    if (p.hearts >= HEARTS.max) return ''
    const last = new Date(p.last_heart_regen).getTime()
    const nextRegen = last + HEARTS.regenerate_hours * 60 * 60 * 1000
    const diff = nextRegen - Date.now()
    if (diff <= 0) return 'pronto'
    const h = Math.floor(diff / (1000 * 60 * 60))
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return h > 0 ? `${h}h ${m}m` : `${m}m`
  }

  return { hearts, maxHearts: HEARTS.max, timeToNextHeart }
}
