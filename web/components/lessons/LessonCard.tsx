'use client'

import Link from 'next/link'
import { CheckCircle2, ChevronRight, Clock, Zap, HelpCircle } from 'lucide-react'
import { useProgress } from '@/hooks/useProgress'
import { DOMAIN_THEMES } from '@/content/mb500'
import type { Lesson } from '@/types'

interface Props {
  lesson: Lesson
  domainColor?: string
  index?: number
}

export default function LessonCard({ lesson, domainColor = '#2563EB', index = 0 }: Props) {
  const { isLessonCompleted } = useProgress()
  const completed = isLessonCompleted(lesson.id)
  const theme = DOMAIN_THEMES[lesson.domainId]

  return (
    <Link
      href={`/lesson/${lesson.id}`}
      className={`fade-up delay-${Math.min(index + 1, 5)} group flex items-center gap-3.5 bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-200 active:scale-[0.99]`}
      style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
    >
      {/* Estado */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all"
        style={
          completed
            ? { background: theme.gradient }
            : { backgroundColor: theme.tint, border: `2px dashed ${theme.text}40` }
        }
      >
        {completed
          ? <CheckCircle2 size={18} className="text-white" strokeWidth={2.5} />
          : <span className="text-[13px] font-black" style={{ color: `${theme.text}80` }}>{lesson.order}</span>
        }
      </div>

      <div className="flex-1 min-w-0">
        <p className={`font-bold text-sm leading-snug ${completed ? 'text-[#9CA3AF] line-through' : 'text-[#111827]'}`}>
          {lesson.title}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="flex items-center gap-1 text-[11px] text-[#9CA3AF] font-medium">
            <Clock size={11} strokeWidth={2} />{lesson.estimatedMinutes} min
          </span>
          <span className="text-[#E5E7EB]">·</span>
          <span className="flex items-center gap-0.5 text-[11px] font-bold" style={{ color: theme.text }}>
            <Zap size={11} strokeWidth={2.5} />+{lesson.xpReward + 20} XP
          </span>
          <span className="text-[#E5E7EB]">·</span>
          <span className="flex items-center gap-1 text-[11px] text-[#9CA3AF] font-medium">
            <HelpCircle size={11} strokeWidth={2} />{lesson.quiz.length}
          </span>
        </div>
      </div>

      <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-400 shrink-0 transition-colors" />
    </Link>
  )
}
