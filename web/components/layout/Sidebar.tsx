'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useProgress } from '@/hooks/useProgress'
import { getXpToNextLevel } from '@/lib/utils/xp'
import { StarIcon, DashboardIcon, LayersIcon, BookOpenIcon, TargetIcon, ClockIcon } from './icons'

const NAV_ITEMS = [
  { href: '/dashboard' as const, label: 'Dashboard', icon: DashboardIcon },
  { href: '/domain/d1' as const, label: 'Dominios', icon: LayersIcon, matchPrefix: true, matchPath: '/domain' },
  { href: '/lesson/d1-lesson-01' as const, label: 'Lección actual', icon: BookOpenIcon, matchPrefix: true, matchPath: '/lesson' },
  { href: '/practice' as const, label: 'Práctica', icon: TargetIcon, matchPrefix: true, matchPath: '/practice' },
  { href: '/dashboard' as const, label: 'Historial', icon: ClockIcon, disabled: true },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { progress } = useProgress()

  const { currentXp, neededXp, pct } = progress
    ? getXpToNextLevel(progress.xp_total)
    : { currentXp: 0, neededXp: 50, pct: 0 }

  function isActive(item: typeof NAV_ITEMS[number]) {
    if (item.matchPrefix && 'matchPath' in item && item.matchPath) return pathname.startsWith(item.matchPath)
    return pathname === item.href
  }

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[260px] bg-[#0A1628] flex flex-col z-30 overflow-y-auto">
      {/* Logo */}
      <div className="px-6 pt-6 pb-4">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #FFB900, #FF8C00)' }}>
            <StarIcon size={18} className="text-white" />
          </div>
          <span className="text-white font-extrabold text-[17px] tracking-tight">CertPath</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-2">
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item)
            const Icon = item.icon

            if (item.disabled) {
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/25 cursor-not-allowed"
                >
                  <Icon size={18} className="text-white/25" />
                  <span className="text-[13px] font-semibold">{item.label}</span>
                </div>
              )
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 ${
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-white/60 hover:bg-white/5 hover:text-white/80'
                }`}
              >
                <Icon size={18} className={active ? 'text-[#FFB900]' : 'text-white/40'} />
                <span className="text-[13px] font-semibold">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Level card */}
      <div className="px-4 pb-3">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] text-white/40 font-bold uppercase tracking-wider">Nivel</span>
            <span className="text-[11px] text-[#FFB900] font-bold">{pct}%</span>
          </div>
          <p className="text-white font-extrabold text-sm mb-2">
            {progress?.level ?? 'Aprendiz'}
          </p>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-1.5">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #FFB900, #FF8C00)',
              }}
            />
          </div>
          <p className="text-[11px] text-white/30 font-medium">
            {currentXp} / {neededXp} XP
          </p>
        </div>
      </div>

      {/* User profile */}
      <div className="px-4 pb-5">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0066CC] to-[#3B9EFF] flex items-center justify-center">
            <span className="text-white text-xs font-bold">AM</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-[13px] font-semibold truncate">Angelo Martinez</p>
            <p className="text-white/30 text-[11px] font-medium truncate">MB-500</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
