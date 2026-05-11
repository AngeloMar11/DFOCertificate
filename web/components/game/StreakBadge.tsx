'use client'

interface Props {
  count: number
  alive?: boolean
}

export default function StreakBadge({ count, alive = true }: Props) {
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold ${alive ? 'bg-accent/10 text-accent' : 'bg-gray-100 text-muted'}`}>
      <span>{alive ? '🔥' : '💤'}</span>
      <span>{count} días</span>
    </div>
  )
}
