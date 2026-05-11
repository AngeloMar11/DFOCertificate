import { MB500_DOMAINS, DOMAIN_THEMES } from '@/content/mb500'
import DomainContent from './DomainContent'
import { notFound } from 'next/navigation'
import type { Lesson } from '@/types'

async function getDomainLessons(domainId: string): Promise<Lesson[]> {
  const lessonModules: Record<string, { default: Lesson }> = {
    // D1
    'd1-lesson-01': await import('@/content/mb500/d1/lesson-01'),
    'd1-lesson-02': await import('@/content/mb500/d1/lesson-02'),
    'd1-lesson-03': await import('@/content/mb500/d1/lesson-03'),
    'd1-lesson-04': await import('@/content/mb500/d1/lesson-04'),
    'd1-lesson-05': await import('@/content/mb500/d1/lesson-05'),
    // D2
    'd2-lesson-01': await import('@/content/mb500/d2/lesson-01'),
    'd2-lesson-02': await import('@/content/mb500/d2/lesson-02'),
    'd2-lesson-03': await import('@/content/mb500/d2/lesson-03'),
    // D3
    'd3-lesson-01': await import('@/content/mb500/d3/lesson-01'),
    'd3-lesson-02': await import('@/content/mb500/d3/lesson-02'),
    'd3-lesson-03': await import('@/content/mb500/d3/lesson-03'),
    // D4
    'd4-lesson-01': await import('@/content/mb500/d4/lesson-01'),
    'd4-lesson-02': await import('@/content/mb500/d4/lesson-02'),
    'd4-lesson-03': await import('@/content/mb500/d4/lesson-03'),
    // D5
    'd5-lesson-01': await import('@/content/mb500/d5/lesson-01'),
    'd5-lesson-02': await import('@/content/mb500/d5/lesson-02'),
    'd5-lesson-03': await import('@/content/mb500/d5/lesson-03'),
  }
  return Object.values(lessonModules)
    .map(m => m.default)
    .filter(l => l.domainId === domainId)
    .sort((a, b) => a.order - b.order)
}

export default async function DomainPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const domain = MB500_DOMAINS.find(d => d.id === id)
  if (!domain) notFound()

  const lessons = await getDomainLessons(id)
  const theme = DOMAIN_THEMES[id]

  return (
    <DomainContent
      domain={domain}
      lessons={lessons}
      theme={theme}
    />
  )
}
