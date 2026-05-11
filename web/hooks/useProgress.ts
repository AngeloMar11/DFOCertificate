'use client'

import { useCallback, useEffect, useState } from 'react'
import { getProgress, saveProgress } from '@/lib/utils/storage'
import { getLevelFromXp } from '@/lib/utils/xp'
import { calculateStreak, todayIso } from '@/lib/utils/streaks'
import { XP_RULES, type LocalProgress, type QuizAttempt } from '@/types'

export function useProgress() {
  const [progress, setProgress] = useState<LocalProgress | null>(null)

  useEffect(() => {
    setProgress(getProgress())
  }, [])

  const completeLesson = useCallback((lessonId: string, attempts: QuizAttempt[]) => {
    setProgress(prev => {
      if (!prev) return prev
      if (prev.completed_lessons.includes(lessonId)) return prev

      const correctCount = attempts.filter(a => a.is_correct).length
      const quizXp = correctCount * XP_RULES.quiz_correct
      const xpEarned = XP_RULES.lesson_complete + quizXp + XP_RULES.lesson_bonus

      const isNewDay = prev.last_study_date !== todayIso()
      const newStreak = calculateStreak(prev.last_study_date, prev.streak_count)
      const streakXp = isNewDay ? XP_RULES.streak_day : 0

      const newXp = prev.xp_total + xpEarned + streakXp

      const updated: LocalProgress = {
        ...prev,
        xp_total: newXp,
        streak_count: newStreak,
        last_study_date: todayIso(),
        level: getLevelFromXp(newXp),
        completed_lessons: [...prev.completed_lessons, lessonId],
        quiz_attempts: [...prev.quiz_attempts, ...attempts],
      }

      saveProgress(updated)
      return updated
    })
  }, [])

  const loseHeart = useCallback(() => {
    setProgress(prev => {
      if (!prev || prev.hearts <= 0) return prev
      const updated: LocalProgress = { ...prev, hearts: prev.hearts - 1 }
      saveProgress(updated)
      return updated
    })
  }, [])

  const isLessonCompleted = useCallback((lessonId: string): boolean => {
    return progress?.completed_lessons.includes(lessonId) ?? false
  }, [progress])

  return { progress, completeLesson, loseHeart, isLessonCompleted }
}
