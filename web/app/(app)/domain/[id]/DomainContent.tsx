'use client'

import Link from 'next/link'
import { useProgress } from '@/hooks/useProgress'
import { CheckIcon, LockIcon, ChevronRightIcon, ClockIcon } from '@/components/layout/icons'
import type { Domain, Lesson } from '@/types'

interface Props {
  domain: Domain
  lessons: Lesson[]
  theme: {
    gradient: string
    tint: string
    text: string
    emoji: string
    gradientColors: [string, string]
  }
}

const DOMAIN_OBJECTIVES: Record<string, string[]> = {
  d1: [
    'Identificar patrones de arquitectura en D365 F&O',
    'Disenar soluciones escalables y mantenibles',
    'Comprender el modelo de datos y la estructura de capas',
    'Evaluar requerimientos funcionales y tecnicos',
  ],
  d2: [
    'Configurar Visual Studio para desarrollo X++',
    'Utilizar Lifecycle Services (LCS) correctamente',
    'Manejar paquetes y modelos de desarrollo',
  ],
  d3: [
    'Crear y extender tablas, vistas y queries',
    'Disenar formularios y menus efectivos',
    'Implementar data entities y aggregates',
  ],
  d4: [
    'Escribir codigo X++ robusto y eficiente',
    'Implementar pruebas unitarias SysTest',
    'Depurar y optimizar rendimiento',
  ],
  d5: [
    'Configurar pipelines de build y deploy',
    'Gestionar ambientes en LCS',
    'Implementar migraciones de datos',
  ],
}

const DOMAIN_ABOUT: Record<string, string> = {
  d1: 'Este dominio cubre los fundamentos de arquitectura y diseno de soluciones para Dynamics 365 Finance and Operations. Representa el 10-15% del examen.',
  d2: 'Enfocado en las herramientas de desarrollo como Visual Studio, LCS y el proceso de desarrollo. Representa el 10-15% del examen.',
  d3: 'Cubre el diseno y desarrollo de elementos Application Object Tree como tablas, formularios, queries y data entities. Representa el 20-25% del examen.',
  d4: 'Se enfoca en escribir, depurar y probar codigo X++ en el contexto de D365 F&O. Representa el 20-25% del examen.',
  d5: 'Abarca la implementacion, despliegue y administracion de soluciones en ambientes productivos. Representa el 25-30% del examen.',
}

export default function DomainContent({ domain, lessons, theme }: Props) {
  const { progress, isLessonCompleted } = useProgress()

  const completedCount = progress?.completed_lessons.filter(id =>
    id.startsWith(domain.id)
  ).length ?? 0
  const domainPct = domain.lessonCount > 0
    ? Math.round((completedCount / domain.lessonCount) * 100)
    : 0

  return (
    <div>
      {/* ── HEADER ─────────────────────────────── */}
      <div className="relative overflow-hidden px-6 py-8 lg:py-10" style={{ background: theme.gradient }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none"
             style={{ background: 'radial-gradient(circle at 80% 20%, white, transparent)' }} />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 border border-white/30">
              <span className="text-3xl">{theme.emoji}</span>
            </div>

            <div className="flex-1">
              <span className="text-white/60 text-xs font-bold uppercase tracking-wider">{domain.weight} del examen</span>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight mt-1">{domain.name}</h1>
              <p className="text-white/60 text-sm mt-2 font-medium">
                {lessons.length} lecciones disponibles · {completedCount} completadas
              </p>

              {/* Progress bar */}
              <div className="mt-4 max-w-md">
                <div className="h-2 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${domainPct}%`,
                      background: 'linear-gradient(90deg, rgba(255,255,255,0.8), rgba(255,255,255,0.95))',
                    }}
                  />
                </div>
                <p className="text-white/40 text-[11px] font-medium mt-1.5">{domainPct}% completado</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT ────────────────────────────── */}
      <div className="max-w-[1200px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">

          {/* Left — Lesson list with timeline */}
          <div>
            <h2 className="font-bold text-[#0F172A] text-lg mb-5">Lecciones</h2>

            {lessons.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E5EAF3] p-10 text-center"
                   style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <p className="text-4xl mb-3">🚧</p>
                <p className="font-bold text-[#0F172A]">Contenido en desarrollo</p>
                <p className="text-sm text-[#64748B] mt-1">Proximamente</p>
              </div>
            ) : (
              <div className="relative">
                {/* Timeline connector line */}
                <div className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-[#E5EAF3]" />

                <div className="space-y-3">
                  {lessons.map((lesson, i) => {
                    const completed = isLessonCompleted(lesson.id)
                    const prevCompleted = i === 0 || isLessonCompleted(lessons[i - 1].id)
                    const isCurrent = !completed && prevCompleted
                    const locked = !completed && !prevCompleted && i > 0

                    return (
                      <LessonTimelineCard
                        key={lesson.id}
                        lesson={lesson}
                        completed={completed}
                        isCurrent={isCurrent}
                        locked={locked}
                        theme={theme}
                        index={i}
                      />
                    )
                  })}
                </div>

                {lessons.length < domain.lessonCount && (
                  <p className="text-center text-xs text-[#94A3B8] py-4 font-medium relative z-10">
                    + {domain.lessonCount - lessons.length} lecciones proximamente
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {/* About card */}
            <div className="bg-white rounded-2xl border border-[#E5EAF3] p-5"
                 style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <h3 className="font-bold text-[#0F172A] text-[15px] mb-3">Acerca de</h3>
              <p className="text-[13px] text-[#64748B] leading-relaxed">
                {DOMAIN_ABOUT[domain.id] ?? 'Informacion del dominio.'}
              </p>
            </div>

            {/* Objectives card */}
            <div className="bg-white rounded-2xl border border-[#E5EAF3] p-5"
                 style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <h3 className="font-bold text-[#0F172A] text-[15px] mb-3">Objetivos</h3>
              <ul className="space-y-2.5">
                {(DOMAIN_OBJECTIVES[domain.id] ?? []).map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                         style={{ backgroundColor: theme.tint, color: theme.text }}>
                      <CheckIcon size={10} className="text-current" />
                    </div>
                    <span className="text-[13px] text-[#475569] leading-snug">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── LESSON TIMELINE CARD ─────────────────────── */
function LessonTimelineCard({
  lesson,
  completed,
  isCurrent,
  locked,
  theme,
  index,
}: {
  lesson: Lesson
  completed: boolean
  isCurrent: boolean
  locked: boolean
  theme: Props['theme']
  index: number
}) {
  const content = (
    <div
      className={`fade-up delay-${Math.min(index + 1, 5)} relative flex items-center gap-4 bg-white rounded-2xl p-4 border transition-all duration-200 ${
        locked
          ? 'border-[#E5EAF3] opacity-60 cursor-not-allowed'
          : isCurrent
            ? 'border-[#0066CC]/30 shadow-md hover:shadow-lg cursor-pointer'
            : completed
              ? 'border-[#E5EAF3] hover:border-gray-200 hover:shadow-md cursor-pointer'
              : 'border-[#E5EAF3] hover:border-gray-200 hover:shadow-md cursor-pointer'
      }`}
      style={{ boxShadow: isCurrent ? undefined : '0 1px 4px rgba(0,0,0,0.04)' }}
    >
      {/* Circle badge */}
      <div
        className="w-[46px] h-[46px] rounded-full flex items-center justify-center shrink-0 relative z-10"
        style={
          completed
            ? { background: 'linear-gradient(135deg, #22C55E, #16A34A)' }
            : isCurrent
              ? { background: 'linear-gradient(135deg, #FFB900, #FF8C00)' }
              : { backgroundColor: '#F1F5F9', border: '2px solid #E2E8F0' }
        }
      >
        {completed ? (
          <CheckIcon size={18} className="text-white" />
        ) : (
          <span className={`text-sm font-extrabold ${locked ? 'text-[#94A3B8]' : isCurrent ? 'text-white' : 'text-[#64748B]'}`}>
            {lesson.order}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={`font-bold text-[15px] leading-snug ${completed ? 'text-[#9CA3AF] line-through' : 'text-[#0F172A]'}`}>
          {lesson.title}
        </p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="flex items-center gap-1 text-[12px] text-[#94A3B8] font-medium">
            <ClockIcon size={12} />
            {lesson.estimatedMinutes} min
          </span>
          <span className="flex items-center gap-1 text-[12px] font-bold" style={{ color: theme.text }}>
            +{lesson.xpReward + 20} XP
          </span>
        </div>
      </div>

      {/* Right icon */}
      <div className="shrink-0">
        {locked ? (
          <LockIcon size={16} className="text-[#CBD5E1]" />
        ) : (
          <ChevronRightIcon size={16} className="text-[#CBD5E1] group-hover:text-[#94A3B8] transition-colors" />
        )}
      </div>
    </div>
  )

  if (locked) {
    return <div className="group">{content}</div>
  }

  return (
    <Link href={`/lesson/${lesson.id}`} className="group block">
      {content}
    </Link>
  )
}
