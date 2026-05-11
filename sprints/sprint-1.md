# Sprint 1 — Dashboard + Progreso Local + Contenido D1
**Estado:** 🔲 Activo | **Horas estimadas:** 25h

---

## Objetivo

Construir la base funcional de la app: dashboard con los 5 dominios MB-500, sistema de progreso persistido en localStorage (XP, streaks, hearts, nivel), y las primeras 10 lecciones del Dominio 1. Al terminar este sprint, la app es usable como herramienta de estudio real.

Sin auth. Sin DB externa. Sin instalaciones de servicios externos.

---

## Entregables

- [ ] `types/index.ts` — interfaces completas del proyecto
- [ ] `lib/utils/storage.ts` — helpers para leer/escribir localStorage
- [ ] `lib/utils/xp.ts` — calculos de XP y nivel
- [ ] `lib/utils/streaks.ts` — logica de streak diario
- [ ] `hooks/useProgress.ts` — hook central de estado del usuario
- [ ] `hooks/useHearts.ts` — hearts con regeneracion por tiempo
- [ ] `content/mb500/index.ts` — metadata de certificacion y dominios
- [ ] `content/mb500/d1/lesson-01.ts` al `lesson-10.ts` — primeras 10 lecciones
- [ ] `app/dashboard/page.tsx` — pantalla principal con mapa de dominios
- [ ] `app/domain/[id]/page.tsx` — lista de lecciones del dominio
- [ ] `app/lesson/[id]/page.tsx` — leccion con contenido + quiz al final
- [ ] `app/page.tsx` — redirect a /dashboard
- [ ] Componentes necesarios: `DomainMap`, `LessonCard`, `ProgressBar`, `XpPopup`

---

## Tipos TypeScript

### `types/index.ts`

```typescript
export type LevelName =
  | 'Aprendiz'
  | 'Dev Junior'
  | 'Developer'
  | 'Senior Dev'
  | 'Arquitecto'

export type DomainId = 'd1' | 'd2' | 'd3' | 'd4' | 'd5'

export type LessonBlockType = 'text' | 'code' | 'tip' | 'warning' | 'example'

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
  difficulty: 'easy' | 'medium' | 'hard'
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
```

---

## Utils

### `lib/utils/storage.ts`

```typescript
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
```

---

### `lib/utils/xp.ts`

```typescript
import type { LevelName } from '@/types'

export const XP_RULES = {
  lesson_complete: 10,
  quiz_correct: 10,
  quiz_incorrect: 0,
  streak_day: 5,
  badge_earned: 25,
  lesson_bonus: 20,
  domain_complete: 100,
} as const

const LEVELS: { name: LevelName; min_xp: number }[] = [
  { name: 'Aprendiz',   min_xp: 0 },
  { name: 'Dev Junior', min_xp: 50 },
  { name: 'Developer',  min_xp: 150 },
  { name: 'Senior Dev', min_xp: 300 },
  { name: 'Arquitecto', min_xp: 500 },
]

export function getLevelFromXp(xp: number): LevelName {
  let level: LevelName = 'Aprendiz'
  for (const l of LEVELS) {
    if (xp >= l.min_xp) level = l.name
  }
  return level
}

export function getXpToNextLevel(xp: number): { current: number; needed: number; levelName: LevelName } {
  const currentLevel = LEVELS.findIndex(l => getLevelFromXp(xp) === l.name)
  const next = LEVELS[currentLevel + 1]
  if (!next) return { current: xp, needed: xp, levelName: 'Arquitecto' }
  return {
    current: xp - LEVELS[currentLevel].min_xp,
    needed: next.min_xp - LEVELS[currentLevel].min_xp,
    levelName: next.name,
  }
}
```

---

### `lib/utils/streaks.ts`

```typescript
export function calculateStreak(lastStudyDate: string, currentStreak: number): number {
  if (!lastStudyDate) return 1

  const last = new Date(lastStudyDate)
  const today = new Date()
  const diffDays = Math.floor(
    (today.setHours(0,0,0,0) - last.setHours(0,0,0,0)) / (1000 * 60 * 60 * 24)
  )

  if (diffDays === 0) return currentStreak        // ya estudió hoy
  if (diffDays === 1) return currentStreak + 1    // día consecutivo
  return 1                                         // streak roto
}

export function todayIso(): string {
  return new Date().toISOString().split('T')[0]
}
```

---

## Hooks

### `hooks/useProgress.ts`

```typescript
'use client'

import { useEffect, useState, useCallback } from 'react'
import { getProgress, saveProgress } from '@/lib/utils/storage'
import { getLevelFromXp, XP_RULES } from '@/lib/utils/xp'
import { calculateStreak, todayIso } from '@/lib/utils/streaks'
import type { LocalProgress, QuizAttempt } from '@/types'

export function useProgress() {
  const [progress, setProgress] = useState<LocalProgress | null>(null)

  useEffect(() => {
    setProgress(getProgress())
  }, [])

  const completeLesson = useCallback((lessonId: string, quizAttempts: QuizAttempt[]) => {
    setProgress(prev => {
      if (!prev) return prev
      if (prev.completed_lessons.includes(lessonId)) return prev

      const correctCount = quizAttempts.filter(a => a.is_correct).length
      const xpEarned = XP_RULES.lesson_complete
        + (correctCount * XP_RULES.quiz_correct)
        + XP_RULES.lesson_bonus

      const newXp = prev.xp_total + xpEarned
      const newStreak = calculateStreak(prev.last_study_date, prev.streak_count)
      const streakXp = prev.last_study_date !== todayIso() ? XP_RULES.streak_day : 0

      const updated: LocalProgress = {
        ...prev,
        xp_total: newXp + streakXp,
        streak_count: newStreak,
        last_study_date: todayIso(),
        level: getLevelFromXp(newXp + streakXp),
        completed_lessons: [...prev.completed_lessons, lessonId],
        quiz_attempts: [...prev.quiz_attempts, ...quizAttempts],
      }

      saveProgress(updated)
      return updated
    })
  }, [])

  const loseHeart = useCallback(() => {
    setProgress(prev => {
      if (!prev || prev.hearts <= 0) return prev
      const updated = { ...prev, hearts: prev.hearts - 1 }
      saveProgress(updated)
      return updated
    })
  }, [])

  return { progress, completeLesson, loseHeart }
}
```

---

### `hooks/useHearts.ts`

```typescript
'use client'

import { useEffect, useState } from 'react'
import { getProgress, saveProgress } from '@/lib/utils/storage'

const MAX_HEARTS = 5
const REGEN_HOURS = 4

export function useHearts() {
  const [hearts, setHearts] = useState(MAX_HEARTS)

  useEffect(() => {
    const p = getProgress()
    const last = new Date(p.last_heart_regen)
    const now = new Date()
    const hoursElapsed = (now.getTime() - last.getTime()) / (1000 * 60 * 60)
    const regenerated = Math.floor(hoursElapsed / REGEN_HOURS)

    if (regenerated > 0 && p.hearts < MAX_HEARTS) {
      const newHearts = Math.min(p.hearts + regenerated, MAX_HEARTS)
      const updated = { ...p, hearts: newHearts, last_heart_regen: now.toISOString() }
      saveProgress(updated)
      setHearts(newHearts)
    } else {
      setHearts(p.hearts)
    }
  }, [])

  return { hearts, maxHearts: MAX_HEARTS }
}
```

---

## Contenido

### `content/mb500/index.ts`

```typescript
import type { Domain } from '@/types'

export const MB500_DOMAINS: Domain[] = [
  { id: 'd1', name: 'Plan, Arquitectura y Diseño de Soluciones', weight: '10-15%', color: '#3B82F6', lessonCount: 10 },
  { id: 'd2', name: 'Aplicar Herramientas de Desarrollo',        weight: '10-15%', color: '#F59E0B', lessonCount: 10 },
  { id: 'd3', name: 'Diseñar y Desarrollar Elementos AOT',       weight: '20-25%', color: '#22C55E', lessonCount: 10 },
  { id: 'd4', name: 'Desarrollar y Probar Código',               weight: '20-25%', color: '#8B5CF6', lessonCount: 10 },
  { id: 'd5', name: 'Implementar y Administrar Soluciones',      weight: '25-30%', color: '#EF4444', lessonCount: 10 },
]

export const MB500_CERT = {
  code: 'MB-500',
  name: 'Microsoft Dynamics 365: Finance and Operations Apps Developer',
  totalLessons: 50,
  totalQuestions: 200,
}
```

### `content/mb500/d1/lesson-01.ts` (ejemplo del patron a seguir)

```typescript
import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd1-lesson-01',
  domainId: 'd1',
  title: 'Arquitectura de Dynamics 365 F&O',
  order: 1,
  xpReward: 10,
  estimatedMinutes: 8,
  content: [
    {
      type: 'text',
      content: 'Dynamics 365 Finance & Operations es una aplicacion ERP empresarial basada en la nube de Microsoft. Su arquitectura esta construida sobre el Application Object Tree (AOT), una estructura jerarquica que organiza todos los elementos de la aplicacion.',
    },
    {
      type: 'tip',
      content: 'El AOT es el repositorio central de metadatos en D365 F&O. Todo: tablas, formularios, clases, reportes — vive en el AOT.',
    },
    {
      type: 'code',
      content: '// Capas del modelo en D365 F&O\n// SYS → SYP → GLS → GLO → DIS → LOS → CUS → USR\n// De menor a mayor precedencia de personalizacion',
    },
    {
      type: 'text',
      content: 'Las soluciones se organizan en modelos y paquetes. Un modelo es un conjunto de elementos AOT que pertenecen a un paquete desplegable. Los paquetes se compilan de forma independiente.',
    },
    {
      type: 'warning',
      content: 'Nunca modifiques directamente la capa SYS (codigo base de Microsoft). Usa extensiones en la capa CUS o USR para mantener compatibilidad con actualizaciones.',
    },
  ],
  quiz: [
    {
      id: 'd1-l01-q01',
      question: '¿Qué es el AOT en Dynamics 365 F&O?',
      options: [
        'Un modulo de contabilidad avanzada',
        'El repositorio jerarquico central de metadatos y elementos de la aplicacion',
        'Una herramienta de migracion de datos',
        'El servidor de base de datos de la aplicacion',
      ],
      correctIndex: 1,
      explanation: 'El Application Object Tree (AOT) es la estructura jerarquica en Visual Studio que organiza todos los artefactos del proyecto: tablas, clases, formularios, reportes, etc.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l01-q02',
      question: '¿En qué capa debes crear tus personalizaciones para mantener compatibilidad con actualizaciones de Microsoft?',
      options: ['SYS', 'GLS', 'CUS o USR', 'DIS'],
      correctIndex: 2,
      explanation: 'Las capas CUS (Customer) y USR (User) tienen la mayor precedencia y estan reservadas para personalizaciones del cliente. Nunca se deben modificar SYS ni SYP.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l01-q03',
      question: '¿Cual es la unidad de despliegue en D365 F&O?',
      options: ['Modelo', 'Paquete', 'Proyecto', 'Solucion'],
      correctIndex: 1,
      explanation: 'Los paquetes (packages) son la unidad de compilacion y despliegue. Un paquete contiene uno o mas modelos. Se despliegan como archivos .axscd o mediante LCS.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
```

---

## Pantallas

### `app/page.tsx`

```typescript
import { redirect } from 'next/navigation'

export default function Home() {
  redirect('/dashboard')
}
```

---

### `app/dashboard/page.tsx`

```typescript
import { MB500_DOMAINS, MB500_CERT } from '@/content/mb500'
import DomainMap from '@/components/lessons/DomainMap'
import ProgressHeader from '@/components/game/ProgressHeader'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#F0F4FF]">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <ProgressHeader />
        <h1 className="text-2xl font-bold text-[#0F172A] mt-6 mb-1">{MB500_CERT.code}</h1>
        <p className="text-[#64748B] mb-6">{MB500_CERT.name}</p>
        <DomainMap domains={MB500_DOMAINS} />
      </div>
    </main>
  )
}
```

---

### `app/domain/[id]/page.tsx`

```typescript
import { MB500_DOMAINS } from '@/content/mb500'
import { notFound } from 'next/navigation'
import LessonCard from '@/components/lessons/LessonCard'
import type { DomainId } from '@/types'

// Importacion dinamica de lecciones del dominio
async function getDomainLessons(domainId: DomainId) {
  const modules = import.meta.glob('@/content/mb500/d*/lesson-*.ts', { eager: true }) as Record<string, { default: import('@/types').Lesson }>
  return Object.values(modules)
    .map(m => m.default)
    .filter(l => l.domainId === domainId)
    .sort((a, b) => a.order - b.order)
}

export default async function DomainPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const domain = MB500_DOMAINS.find(d => d.id === id)
  if (!domain) notFound()

  const lessons = await getDomainLessons(id as DomainId)

  return (
    <main className="min-h-screen bg-[#F0F4FF]">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-3 h-8 rounded-full" style={{ backgroundColor: domain.color }} />
          <div>
            <p className="text-sm text-[#64748B]">{domain.weight}</p>
            <h1 className="text-xl font-bold text-[#0F172A]">{domain.name}</h1>
          </div>
        </div>
        <div className="space-y-3">
          {lessons.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </div>
    </main>
  )
}
```

---

## Componentes clave

### `components/game/ProgressHeader.tsx`

```typescript
'use client'

import { useProgress } from '@/hooks/useProgress'
import { useHearts } from '@/hooks/useHearts'
import { getXpToNextLevel } from '@/lib/utils/xp'

export default function ProgressHeader() {
  const { progress } = useProgress()
  const { hearts, maxHearts } = useHearts()

  if (!progress) return null

  const { current, needed } = getXpToNextLevel(progress.xp_total)
  const pct = Math.round((current / needed) * 100)

  return (
    <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-4 flex items-center gap-4">
      <div className="flex-1">
        <div className="flex justify-between text-sm mb-1">
          <span className="font-semibold text-[#0F172A]">{progress.level}</span>
          <span className="text-[#64748B]">{progress.xp_total} XP</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0066CC] rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="flex items-center gap-1">
        {Array.from({ length: maxHearts }).map((_, i) => (
          <span key={i} className={i < hearts ? 'text-[#EF4444]' : 'text-gray-200'}>♥</span>
        ))}
      </div>
      <div className="text-center">
        <p className="text-xl font-bold text-[#FFB900]">{progress.streak_count}</p>
        <p className="text-xs text-[#64748B]">días</p>
      </div>
    </div>
  )
}
```

---

## Dependencias a instalar

```bash
npm install framer-motion
```

No se necesitan otras dependencias nuevas. `@supabase/supabase-js` y `@supabase/ssr` del scaffolding anterior pueden eliminarse si no se usaron:

```bash
npm uninstall @supabase/supabase-js @supabase/ssr
```

---

## Variables de entorno para este sprint

```bash
# Solo necesarias para el tutor IA (Sprint 4) — este sprint no las requiere
ANTHROPIC_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Orden de implementacion

1. `types/index.ts`
2. `lib/utils/storage.ts`, `xp.ts`, `streaks.ts`
3. `hooks/useProgress.ts`, `hooks/useHearts.ts`
4. `content/mb500/index.ts`
5. `content/mb500/d1/lesson-01.ts` al `lesson-10.ts`
6. `app/page.tsx` (redirect)
7. `components/game/ProgressHeader.tsx`
8. `components/lessons/DomainMap.tsx`, `LessonCard.tsx`
9. `app/dashboard/page.tsx`
10. `app/domain/[id]/page.tsx`
11. `app/lesson/[id]/page.tsx`

---

## Checklist de QA

- [ ] Dashboard muestra los 5 dominios con color y peso correcto
- [ ] Clic en dominio lleva a lista de lecciones
- [ ] Leccion muestra todos los bloques de contenido correctamente
- [ ] Quiz al final de la leccion otorga XP al completarse
- [ ] XP se persiste en localStorage y sobrevive recarga de pagina
- [ ] Streak sube al estudiar en dias consecutivos
- [ ] Hearts bajan al responder mal y se regeneran con tiempo
- [ ] Nivel cambia al superar los umbrales de XP
- [ ] Funciona correctamente en mobile (320px)

---

*Sprint 1 | D365 Cert Academy (herramienta personal) | Angelo Martinez | Mayo 2026*
