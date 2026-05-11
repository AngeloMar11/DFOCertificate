'use client'

import Link from 'next/link'
import { useProgress } from '@/hooks/useProgress'
import { useHearts } from '@/hooks/useHearts'
import { useStreak } from '@/hooks/useStreak'
import { getXpToNextLevel } from '@/lib/utils/xp'
import { MB500_DOMAINS, DOMAIN_THEMES, MB500_CERT } from '@/content/mb500'
import { FlameIcon, HeartIcon, StarIcon } from '@/components/layout/icons'
import { HEARTS } from '@/types'

export default function DashboardPage() {
  const { progress } = useProgress()
  const { hearts } = useHearts()
  const { streak } = useStreak()

  const { currentXp, neededXp, pct } = progress
    ? getXpToNextLevel(progress.xp_total)
    : { currentXp: 0, neededXp: 50, pct: 0 }

  const totalCompleted = progress?.completed_lessons.length ?? 0

  // Find next incomplete lesson for "Continuar" button
  const nextLessonId = (() => {
    if (!progress) return 'd1-lesson-01'
    const allLessons = ['d1-lesson-01', 'd1-lesson-02', 'd1-lesson-03', 'd1-lesson-04', 'd1-lesson-05']
    return allLessons.find(id => !progress.completed_lessons.includes(id)) ?? allLessons[0]
  })()

  const nextLessonNum = parseInt(nextLessonId.split('-').pop() ?? '1')

  return (
    <div className="p-6 max-w-[1200px] mx-auto">

      {/* ── HERO CARD ─────────────────────────────── */}
      <div
        className="relative rounded-3xl overflow-hidden p-8 lg:p-10 mb-8"
        style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0A3D73 100%)' }}
      >
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />

        {/* Radial glow */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.08] pointer-events-none"
             style={{ background: 'radial-gradient(circle, #60A5FA, transparent)', transform: 'translate(30%, -30%)' }} />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {/* Left content */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
                 style={{ background: 'rgba(255,185,0,0.15)' }}>
              <StarIcon size={12} className="text-[#FFB900]" />
              <span className="text-[11px] font-extrabold text-[#FFB900] uppercase tracking-widest">
                {MB500_CERT.code} · Microsoft Certified
              </span>
            </div>

            <h1 className="text-[32px] lg:text-[38px] font-extrabold text-white leading-[1.1] tracking-tight mb-3">
              Finance & Operations<br />
              <span className="text-blue-300">Apps Developer</span>
            </h1>

            <p className="text-white/50 text-sm max-w-md mb-6 leading-relaxed">
              {MB500_CERT.totalLessons} lecciones · {MB500_CERT.totalQuestions} preguntas · 5 dominios de certificacion
            </p>

            <div className="flex items-center gap-3">
              <Link
                href={`/lesson/${nextLessonId}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-[#0F172A] transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: 'linear-gradient(135deg, #FFB900, #FF8C00)' }}
              >
                <span>▶</span> Continuar leccion {nextLessonNum}
              </Link>
              <Link
                href="/domain/d1"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white/80 border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all"
              >
                Ver plan completo
              </Link>
            </div>
          </div>

          {/* Right — Level card */}
          <div className="w-full lg:w-[260px] shrink-0">
            <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-5">
              <p className="text-[11px] text-white/40 font-bold uppercase tracking-wider mb-1">Nivel actual</p>
              <p className="text-white font-extrabold text-xl mb-3">
                {progress?.level ?? 'Aprendiz'}
              </p>

              <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    background: 'linear-gradient(90deg, #FFB900, #FF8C00)',
                  }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-medium mb-4">
                <span className="text-white/40">{currentXp} / {neededXp} XP</span>
                <span className="text-[#FFB900]">{pct}%</span>
              </div>

              {/* Mini stats */}
              <div className="flex items-center gap-4 pt-3 border-t border-white/10">
                <div className="flex items-center gap-1.5">
                  <FlameIcon size={14} className="text-[#F59E0B]" />
                  <span className="text-white text-[13px] font-bold">{streak}</span>
                  <span className="text-white/30 text-[11px]">dias</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HeartIcon size={14} className="text-[#EF4444]" />
                  <span className="text-white text-[13px] font-bold">{hearts}/{HEARTS.max}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── DOMAIN GRID ───────────────────────────── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-extrabold text-[#0F172A] text-lg tracking-tight">Dominios del examen</h2>
          <span className="text-[13px] text-[#94A3B8] font-semibold">{totalCompleted} de {MB500_CERT.totalLessons} completadas</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {MB500_DOMAINS.map((domain) => {
            const theme = DOMAIN_THEMES[domain.id]
            const completed = progress?.completed_lessons.filter(id =>
              id.startsWith(domain.id)
            ).length ?? 0
            const domainPct = domain.lessonCount > 0
              ? Math.round((completed / domain.lessonCount) * 100)
              : 0

            return (
              <Link
                key={domain.id}
                href={`/domain/${domain.id}`}
                className="group bg-white rounded-2xl border border-[#E5EAF3] overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
                style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
              >
                {/* Gradient stripe */}
                <div className="h-[88px] relative flex items-center justify-center"
                     style={{ background: theme.gradient }}>
                  <span className="text-4xl">{theme.emoji}</span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-bold text-[#0F172A] text-[15px] leading-snug">{domain.name}</h3>
                    <span
                      className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg shrink-0"
                      style={{ backgroundColor: theme.tint, color: theme.text }}
                    >
                      {domain.weight}
                    </span>
                  </div>

                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${domainPct}%`, backgroundColor: domain.color }}
                    />
                  </div>

                  <p className="text-[12px] text-[#94A3B8] font-medium">
                    {completed > 0
                      ? `${completed} de ${domain.lessonCount} completadas`
                      : `${domain.lessonCount} lecciones`}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* ── SECONDARY ROW ─────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4">
        {/* Activity chart placeholder */}
        <div className="bg-white rounded-2xl border border-[#E5EAF3] p-6" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-[#0F172A] text-[15px]">Actividad de la semana</h3>
            <span className="text-[12px] text-[#94A3B8] font-medium">Ultimos 7 dias</span>
          </div>
          {/* Sparkline bars */}
          <div className="flex items-end gap-3 h-[120px]">
            {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day, i) => {
              const height = [30, 55, 45, 70, 85, 20, 60][i]
              const isToday = i === new Date().getDay() - 1 || (new Date().getDay() === 0 && i === 6)
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative" style={{ height: `${height}%` }}>
                    <div
                      className="absolute inset-0 rounded-lg transition-all"
                      style={{
                        background: isToday
                          ? 'linear-gradient(180deg, #0066CC, #3B9EFF)'
                          : '#E5EAF3',
                      }}
                    />
                  </div>
                  <span className={`text-[11px] font-semibold ${isToday ? 'text-[#0066CC]' : 'text-[#94A3B8]'}`}>
                    {day}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Next achievement */}
        <div
          className="rounded-2xl p-6 border border-[#FFB900]/20 relative overflow-hidden"
          style={{ background: 'linear-gradient(145deg, #FFFBEB, #FFF8E1)' }}
        >
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20 pointer-events-none"
               style={{ background: 'radial-gradient(circle, #FFB900, transparent)', transform: 'translate(30%, -30%)' }} />

          <div className="relative z-10">
            <p className="text-[11px] font-bold text-[#92400E]/60 uppercase tracking-wider mb-2">Proximo logro</p>
            <div className="text-3xl mb-3">🏆</div>
            <h3 className="font-bold text-[#92400E] text-[15px] mb-1">Primer dominio</h3>
            <p className="text-[13px] text-[#92400E]/60 mb-4">Completa todas las lecciones de un dominio</p>

            <div className="h-1.5 bg-[#FFB900]/20 rounded-full overflow-hidden mb-1.5">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, (totalCompleted / 10) * 100)}%`,
                  background: 'linear-gradient(90deg, #FFB900, #FF8C00)',
                }}
              />
            </div>
            <p className="text-[11px] text-[#92400E]/50 font-medium">
              {totalCompleted}/10 lecciones
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
