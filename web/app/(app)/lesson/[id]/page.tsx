import LessonView from './LessonView'
import { notFound } from 'next/navigation'
import type { Lesson } from '@/types'

const ALL_LESSONS: Record<string, () => Promise<{ default: Lesson }>> = {
  // D1
  'd1-lesson-01': () => import('@/content/mb500/d1/lesson-01'),
  'd1-lesson-02': () => import('@/content/mb500/d1/lesson-02'),
  'd1-lesson-03': () => import('@/content/mb500/d1/lesson-03'),
  'd1-lesson-04': () => import('@/content/mb500/d1/lesson-04'),
  'd1-lesson-05': () => import('@/content/mb500/d1/lesson-05'),
  // D2
  'd2-lesson-01': () => import('@/content/mb500/d2/lesson-01'),
  'd2-lesson-02': () => import('@/content/mb500/d2/lesson-02'),
  'd2-lesson-03': () => import('@/content/mb500/d2/lesson-03'),
  // D3
  'd3-lesson-01': () => import('@/content/mb500/d3/lesson-01'),
  'd3-lesson-02': () => import('@/content/mb500/d3/lesson-02'),
  'd3-lesson-03': () => import('@/content/mb500/d3/lesson-03'),
  // D4
  'd4-lesson-01': () => import('@/content/mb500/d4/lesson-01'),
  'd4-lesson-02': () => import('@/content/mb500/d4/lesson-02'),
  'd4-lesson-03': () => import('@/content/mb500/d4/lesson-03'),
  // D5
  'd5-lesson-01': () => import('@/content/mb500/d5/lesson-01'),
  'd5-lesson-02': () => import('@/content/mb500/d5/lesson-02'),
  'd5-lesson-03': () => import('@/content/mb500/d5/lesson-03'),
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const loader = ALL_LESSONS[id]
  if (!loader) notFound()

  const mod = await loader()
  return <LessonView lesson={mod.default} />
}
