'use client'

import { useEffect, useState } from 'react'

interface Props {
  xp: number
  onDone?: () => void
}

export default function XpPopup({ xp, onDone }: Props) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 2000)
    return () => clearTimeout(t)
  }, [onDone])

  if (!visible) return null

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-pop-in">
      <div
        className="font-extrabold text-white px-6 py-3 rounded-2xl text-xl shadow-lg"
        style={{ background: 'linear-gradient(135deg, #FFB900, #FF8C00)' }}
      >
        ⚡ +{xp} XP
      </div>
    </div>
  )
}
