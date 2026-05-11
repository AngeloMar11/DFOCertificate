'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useProgress } from '@/hooks/useProgress'
import { useHearts } from '@/hooks/useHearts'
import { useStreak } from '@/hooks/useStreak'
import { FlameIcon, HeartIcon, XpCoinIcon } from './icons'
import { HEARTS } from '@/types'

function getBreadcrumbs(pathname: string): { label: string; href: string; isLast?: boolean }[] {
  const crumbs: { label: string; href: string }[] = [
    { label: 'Dashboard', href: '/dashboard' },
  ]

  if (pathname.startsWith('/domain/')) {
    const domainId = pathname.split('/')[2]
    const domainNames: Record<string, string> = {
      d1: 'Arquitectura',
      d2: 'Herramientas',
      d3: 'Elementos AOT',
      d4: 'Código',
      d5: 'Implementación',
    }
    crumbs.push({ label: domainNames[domainId] ?? 'Dominio', href: pathname })
  }

  if (pathname.startsWith('/lesson/')) {
    crumbs.push({ label: 'Lección', href: pathname })
  }

  return crumbs
}

export default function TopBar() {
  const pathname = usePathname()
  const { progress } = useProgress()
  const { hearts } = useHearts()
  const { streak } = useStreak()

  const breadcrumbs = getBreadcrumbs(pathname)

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-[#E5EAF3] px-6 h-[56px] flex items-center justify-between">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[13px]">
        {breadcrumbs.map((crumb, i) => (
          <span key={crumb.href} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-[#CBD5E1]">/</span>}
            {i < breadcrumbs.length - 1 ? (
              <Link href={crumb.href as '/dashboard'} className="text-[#64748B] hover:text-[#0F172A] font-medium transition-colors">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-[#0F172A] font-semibold">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      {/* Stats pills */}
      <div className="flex items-center gap-2">
        {/* Streak */}
        <div className="flex items-center gap-1.5 bg-[#FFF8E1] px-3 py-1.5 rounded-full">
          <FlameIcon size={14} className="text-[#F59E0B]" />
          <span className="text-[13px] font-bold text-[#92400E]">{streak}</span>
        </div>

        {/* Hearts */}
        <div className="flex items-center gap-1.5 bg-[#FFF1F2] px-3 py-1.5 rounded-full">
          <HeartIcon size={14} className="text-[#EF4444]" />
          <span className="text-[13px] font-bold text-[#991B1B]">{hearts}/{HEARTS.max}</span>
        </div>

        {/* XP */}
        <div className="flex items-center gap-1.5 bg-[#FFFBEB] px-3 py-1.5 rounded-full">
          <XpCoinIcon size={14} className="text-[#FFB900]" />
          <span className="text-[13px] font-bold text-[#78350F]">{progress?.xp_total ?? 0}</span>
        </div>
      </div>
    </header>
  )
}
