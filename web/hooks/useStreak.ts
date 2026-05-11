'use client'

import { useEffect, useState } from 'react'
import { getProgress } from '@/lib/utils/storage'
import { isStreakAlive } from '@/lib/utils/streaks'

export function useStreak() {
  const [streak, setStreak] = useState(0)
  const [alive, setAlive] = useState(false)

  useEffect(() => {
    const p = getProgress()
    setStreak(p.streak_count)
    setAlive(isStreakAlive(p.last_study_date))
  }, [])

  return { streak, alive }
}
