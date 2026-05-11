'use client'

import { useState, useMemo } from 'react'
import OptionButton from './OptionButton'
import FeedbackBar from './FeedbackBar'
import type { QuizQuestion, QuizAttempt } from '@/types'

interface Props {
  question: QuizQuestion
  questionNumber: number
  totalQuestions: number
  onAnswer: (attempt: QuizAttempt) => void
  onContinue: () => void
  isLast?: boolean
}

const DIFFICULTY_STYLES = {
  easy:   { bg: 'bg-green-50',  text: 'text-green-600',  label: 'Fácil'  },
  medium: { bg: 'bg-amber-50',  text: 'text-amber-600',  label: 'Medio'  },
  hard:   { bg: 'bg-red-50',    text: 'text-red-500',    label: 'Difícil' },
}

export default function QuizCard({ question, questionNumber, totalQuestions, onAnswer, onContinue, isLast = false }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const d = DIFFICULTY_STYLES[question.difficulty]

  // Barajar opciones una vez al montar (key={quizIndex} garantiza remount por pregunta)
  const { options, correctIndex } = useMemo(() => {
    const items = question.options.map((opt, i) => ({ opt, correct: i === question.correctIndex }))
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]]
    }
    return { options: items.map(x => x.opt), correctIndex: items.findIndex(x => x.correct) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function handleConfirm() {
    if (selected === null || answered) return
    setAnswered(true)
    onAnswer({
      question_id: question.id,
      selected_index: selected,
      is_correct: selected === correctIndex,
      attempted_at: new Date().toISOString(),
    })
  }

  function getState(idx: number): Parameters<typeof OptionButton>[0]['state'] {
    if (!answered) return selected === idx ? 'selected' : 'default'
    if (idx === correctIndex) return 'correct'
    if (idx === selected) return 'incorrect'
    return 'disabled'
  }

  return (
    <div className="pb-44 fade-up">
      <div className="flex items-center justify-between mb-5">
        <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${d.bg} ${d.text}`}>
          {d.label}
        </span>
      </div>

      <p className="font-extrabold text-[#0F172A] text-[17px] leading-snug mb-6 tracking-tight">
        {question.question}
      </p>

      <div className="space-y-2.5">
        {options.map((opt, idx) => (
          <OptionButton
            key={idx}
            text={opt}
            index={idx}
            state={getState(idx)}
            onClick={() => !answered && setSelected(idx)}
          />
        ))}
      </div>

      {!answered && (
        <button
          onClick={handleConfirm}
          disabled={selected === null}
          className="w-full mt-5 py-4 rounded-2xl font-extrabold text-white text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed active:opacity-80"
          style={{ background: 'linear-gradient(135deg, #0066CC, #3B9EFF)' }}
        >
          Confirmar respuesta
        </button>
      )}

      {answered && (
        <FeedbackBar
          isCorrect={selected === correctIndex}
          explanation={question.explanation}
          onContinue={onContinue}
          isLast={isLast}
        />
      )}
    </div>
  )
}
