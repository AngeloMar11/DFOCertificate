'use client'

import { Flame, Heart } from 'lucide-react'
import { useProgress } from '@/hooks/useProgress'
import { useHearts } from '@/hooks/useHearts'
import { getXpToNextLevel } from '@/lib/utils/xp'
import { HEARTS } from '@/types'

export default function ProgressHeader() {
  const { progress } = useProgress()
  const { hearts } = useHearts()

  if (!progress) {
    return <div className="h-28 rounded-3xl bg-white/10 animate-pulse" />
  }

  const { currentXp, neededXp, pct } = getXpToNextLevel(progress.xp_total)

  return (
    <div className="fade-up space-y-3">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 text-center border border-white/10">
          <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider mb-0.5">Nivel</p>
          <p className="text-white font-extrabold text-sm leading-tight">{progress.level}</p>
          <p className="text-blue-200 text-[11px] font-semibold mt-0.5">{progress.xp_total} XP</p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 text-center border border-white/10">
          <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider mb-0.5">Racha</p>
          <div className="flex items-center justify-center gap-1">
            <Flame size={16} className="text-amber-300" fill="currentColor" />
            <p className="text-white font-extrabold text-xl leading-none">{progress.streak_count}</p>
          </div>
          <p className="text-amber-300/70 text-[10px] mt-0.5 font-medium">días</p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 text-center border border-white/10">
          <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider mb-1">Vidas</p>
          <div className="flex justify-center gap-0.5">
            {Array.from({ length: HEARTS.max }).map((_, i) => (
              <Heart
                key={i}
                size={13}
                className={i < hearts ? 'text-red-300' : 'text-white/15'}
                fill="currentColor"
                strokeWidth={0}
              />
            ))}
          </div>
          <p className="text-white/40 text-[10px] mt-1">{hearts}/{HEARTS.max}</p>
        </div>
      </div>

      {/* XP bar */}
      <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10">
        <div className="flex justify-between text-[11px] font-semibold mb-2">
          <span className="text-white/60">{currentXp} / {neededXp} XP</span>
          <span className="text-blue-200">{pct}% completado</span>
        </div>
        <div className="h-2 bg-black/20 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${pct}%`,
              background: 'linear-gradient(90deg, #60A5FA, #93C5FD)',
              transition: 'width 1s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </div>
      </div>
    </div>
  )
}
