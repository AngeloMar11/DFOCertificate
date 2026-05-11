'use client'

import Link from 'next/link'
import { useProgress } from '@/hooks/useProgress'
import { Layers, Wrench, TreePine, Code2, ServerCog, ChevronRight } from 'lucide-react'
import { DOMAIN_THEMES } from '@/content/mb500'
import type { Domain } from '@/types'

interface Props {
  domains: Domain[]
}

const DOMAIN_ICONS = [Layers, Wrench, TreePine, Code2, ServerCog]

export default function DomainMap({ domains }: Props) {
  const { progress } = useProgress()

  return (
    <div className="space-y-2.5">
      {domains.map((domain, idx) => {
        const Icon = DOMAIN_ICONS[idx]
        const theme = DOMAIN_THEMES[domain.id]
        const completed = progress?.completed_lessons.filter(id =>
          id.startsWith(domain.id)
        ).length ?? 0
        const pct = domain.lessonCount > 0
          ? Math.round((completed / domain.lessonCount) * 100)
          : 0

        return (
          <Link
            key={domain.id}
            href={`/domain/${domain.id}`}
            className={`fade-up delay-${idx + 1} group flex items-center gap-4 bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-200 active:scale-[0.99]`}
            style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
          >
            {/* Accent bar */}
            <div className="w-1 h-14 rounded-full shrink-0" style={{ backgroundColor: domain.color }} />

            {/* Icon con tint del tema */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: theme.tint }}
            >
              <Icon size={20} style={{ color: theme.text }} strokeWidth={2} />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="font-bold text-[#111827] text-sm leading-snug">{domain.name}</p>
                <span
                  className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg shrink-0"
                  style={{ backgroundColor: theme.tint, color: theme.text }}
                >
                  {domain.weight}
                </span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-1.5">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${pct}%`, backgroundColor: domain.color }}
                />
              </div>
              <p className="text-[11px] text-[#9CA3AF] font-medium">
                {completed > 0 ? `${completed} de ${domain.lessonCount} completadas` : `${domain.lessonCount} lecciones`}
              </p>
            </div>

            <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-400 shrink-0 transition-colors" />
          </Link>
        )
      })}
    </div>
  )
}
