'use client'

import { useState } from 'react'
import Link from 'next/link'
import XpPopup from '@/components/game/XpPopup'
import { useProgress } from '@/hooks/useProgress'
import { useHearts } from '@/hooks/useHearts'
import { CheckIcon, ChevronRightIcon } from '@/components/layout/icons'
import { HEARTS, XP_RULES, type Lesson, type QuizQuestion, type QuizAttempt } from '@/types'
import { MB500_DOMAINS, DOMAIN_THEMES } from '@/content/mb500'

type Phase = 'reading' | 'quiz' | 'done' | 'failed'

const QUIZ_MIN_PASS = 2
const LETTERS = ['A', 'B', 'C', 'D']

function getDailyQuizzes(pool: QuizQuestion[], count = 3): QuizQuestion[] {
  if (pool.length <= count) return pool
  const dayNumber = Math.floor(Date.now() / 86_400_000)
  const start = dayNumber % pool.length
  return Array.from({ length: count }, (_, i) => pool[(start + i) % pool.length])
}

function shuffleOptions(question: QuizQuestion): { options: string[]; correctIndex: number } {
  const items = question.options.map((opt, i) => ({ opt, correct: i === question.correctIndex }))
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]]
  }
  return { options: items.map(x => x.opt), correctIndex: items.findIndex(x => x.correct) }
}

export default function LessonView({ lesson }: { lesson: Lesson }) {
  const [phase, setPhase] = useState<Phase>('reading')
  const [quizIndex, setQuizIndex] = useState(0)
  const [attempts, setAttempts] = useState<QuizAttempt[]>([])
  const [showXp, setShowXp] = useState(false)
  const [xpEarned, setXpEarned] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [shuffled, setShuffled] = useState<{ options: string[]; correctIndex: number } | null>(null)

  const { completeLesson, isLessonCompleted, loseHeart } = useProgress()
  const { hearts } = useHearts()

  const domain = MB500_DOMAINS.find(d => d.id === lesson.domainId)
  const theme = DOMAIN_THEMES[lesson.domainId]
  const alreadyCompleted = isLessonCompleted(lesson.id)
  const activeQuiz = getDailyQuizzes(lesson.quiz)

  // Get or initialize shuffled options for current question
  const currentQuestion = activeQuiz[quizIndex]
  const currentShuffled = shuffled ?? shuffleOptions(currentQuestion)
  if (!shuffled) setShuffled(currentShuffled)

  function handleSelectOption(idx: number) {
    if (answered) return
    setSelected(idx)
  }

  function handleConfirm() {
    if (selected === null || answered) return
    setAnswered(true)
    const isCorrect = selected === currentShuffled.correctIndex
    const attempt: QuizAttempt = {
      question_id: currentQuestion.id,
      selected_index: selected,
      is_correct: isCorrect,
      attempted_at: new Date().toISOString(),
    }
    setAttempts(prev => [...prev, attempt])
    if (!isCorrect) loseHeart()
  }

  function handleNext() {
    if (quizIndex < activeQuiz.length - 1) {
      setQuizIndex(i => i + 1)
      setSelected(null)
      setAnswered(false)
      setShuffled(null)
    } else {
      finishLesson()
    }
  }

  function finishLesson() {
    const correct = attempts.filter(a => a.is_correct).length
    if (correct < QUIZ_MIN_PASS) {
      setPhase('failed')
      return
    }
    const earned = XP_RULES.lesson_complete + (correct * XP_RULES.quiz_correct) + XP_RULES.lesson_bonus
    completeLesson(lesson.id, attempts)
    setXpEarned(earned)
    setShowXp(true)
    setPhase('done')
  }

  function retryQuiz() {
    setQuizIndex(0)
    setAttempts([])
    setSelected(null)
    setAnswered(false)
    setShuffled(null)
    setPhase('quiz')
  }

  function getOptionState(idx: number): 'default' | 'selected' | 'correct' | 'incorrect' | 'disabled' {
    if (!answered) return selected === idx ? 'selected' : 'default'
    if (idx === currentShuffled.correctIndex) return 'correct'
    if (idx === selected) return 'incorrect'
    return 'disabled'
  }

  /* ── FAILED SCREEN ──────────────────────────────── */
  if (phase === 'failed') {
    const correct = attempts.filter(a => a.is_correct).length
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="pop-in bg-white rounded-3xl p-8 max-w-sm w-full text-center border border-[#E5EAF3]"
             style={{ boxShadow: '0 4px 32px rgba(0,0,0,0.08)' }}>
          <div className="w-20 h-20 rounded-3xl mx-auto mb-5 flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #EF4444, #DC2626)' }}>
            <span className="text-white text-3xl font-black">✗</span>
          </div>

          <h2 className="text-xl font-extrabold text-[#0F172A] mb-1">Quiz no aprobado</h2>
          <p className="text-[#64748B] text-sm mb-1">{correct}/{activeQuiz.length} respuestas correctas</p>
          <p className="text-[#94A3B8] text-xs mb-7">
            Necesitas al menos {QUIZ_MIN_PASS}/{activeQuiz.length} para completar la leccion
          </p>

          <div className="space-y-2.5">
            <button
              onClick={retryQuiz}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-extrabold text-white text-sm transition-opacity active:opacity-80 hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #EF4444, #DC2626)' }}
            >
              Reintentar quiz
            </button>
            <Link
              href="/dashboard"
              className="block w-full py-3.5 bg-[#F8FAFF] text-[#64748B] rounded-2xl font-bold text-sm hover:bg-gray-100 transition-colors border border-[#E5EAF3] text-center"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    )
  }

  /* ── DONE SCREEN ─────────────────────────────────── */
  if (phase === 'done') {
    const correct = attempts.filter(a => a.is_correct).length
    const perfect = correct === activeQuiz.length

    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        {showXp && <XpPopup xp={xpEarned} onDone={() => setShowXp(false)} />}

        <div className="pop-in bg-white rounded-3xl p-8 max-w-sm w-full text-center border border-[#E5EAF3]"
             style={{ boxShadow: '0 4px 32px rgba(0,0,0,0.08)' }}>
          <div
            className="w-20 h-20 rounded-3xl mx-auto mb-5 flex items-center justify-center"
            style={{
              background: perfect
                ? 'linear-gradient(135deg, #FFB900, #FF8C00)'
                : 'linear-gradient(135deg, #22C55E, #16A34A)',
            }}
          >
            <span className="text-white text-3xl">{perfect ? '🏆' : '✓'}</span>
          </div>

          <h2 className="text-xl font-extrabold text-[#0F172A] mb-1">
            {perfect ? 'Perfecto!' : 'Completado!'}
          </h2>
          <p className="text-[#64748B] text-sm mb-6">{correct}/{activeQuiz.length} respuestas correctas</p>

          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-extrabold text-[#0F172A] text-sm mb-7"
            style={{ background: 'linear-gradient(135deg, #FFB900, #FF8C00)' }}
          >
            +{xpEarned} XP ganados
          </div>

          <div className="space-y-2.5">
            <Link
              href={`/domain/${lesson.domainId}`}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-extrabold text-white text-sm transition-opacity active:opacity-80"
              style={{ background: theme.gradient }}
            >
              Siguiente leccion
            </Link>
            <Link
              href="/dashboard"
              className="block w-full py-3.5 bg-[#F8FAFF] text-[#64748B] rounded-2xl font-bold text-sm hover:bg-gray-100 transition-colors border border-[#E5EAF3] text-center"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    )
  }

  /* ── READING PHASE ──────────────────────────────── */
  if (phase === 'reading') {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
          {/* Main content */}
          <div className="max-w-[820px]">
            {/* Lesson header */}
            <div className="mb-8 fade-up">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: theme.tint, color: theme.text }}
                >
                  {domain?.name.split(' ').slice(0, 2).join(' ')}
                </span>
                <span className="text-[11px] text-[#94A3B8] font-medium">Leccion {lesson.order}</span>
              </div>
              <h1 className="text-[28px] font-extrabold text-[#0F172A] leading-tight tracking-tight mb-3">
                {lesson.title}
              </h1>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-xs text-[#94A3B8] font-medium">
                  {lesson.estimatedMinutes} min lectura
                </span>
                <span className="text-[#E5EAF3]">·</span>
                <span className="flex items-center gap-1 text-xs font-bold" style={{ color: theme.text }}>
                  +{lesson.xpReward + 20} XP
                </span>
                <span className="text-[#E5EAF3]">·</span>
                <span className="text-xs text-[#94A3B8] font-medium">
                  {lesson.quiz.length} preguntas
                </span>
              </div>
            </div>

            {/* Content blocks */}
            <div className="space-y-4">
              {lesson.content.map((block, i) => {
                if (block.type === 'text') return (
                  <p key={i} className="text-[#374151] text-[15px] leading-[1.75] fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
                    {block.content}
                  </p>
                )

                if (block.type === 'code') return (
                  <div key={i} className="fade-up rounded-xl overflow-hidden" style={{ animationDelay: `${i * 0.04}s` }}>
                    <div className="bg-[#161B22] px-4 py-2 flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FFB900]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                      <span className="text-[11px] text-white/30 font-mono ml-2">X++</span>
                    </div>
                    <pre className="bg-[#0D1117] text-[#7ee787] text-[13px] p-5 overflow-x-auto leading-relaxed font-mono whitespace-pre">
                      {block.content}
                    </pre>
                  </div>
                )

                if (block.type === 'tip') return (
                  <div key={i} className="fade-up flex gap-3 bg-[#EFF6FF] rounded-xl p-4 border border-[#BFDBFE]" style={{ animationDelay: `${i * 0.04}s` }}>
                    <div className="w-7 h-7 rounded-lg bg-[#0066CC] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[12px] font-black">i</span>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-[#0066CC] uppercase tracking-wider mb-1">Tip</p>
                      <p className="text-[#1e3a5f] text-[14px] leading-relaxed">{block.content}</p>
                    </div>
                  </div>
                )

                if (block.type === 'warning') return (
                  <div key={i} className="fade-up flex gap-3 bg-[#FFFBEB] rounded-xl p-4 border border-[#FDE68A]" style={{ animationDelay: `${i * 0.04}s` }}>
                    <div className="w-7 h-7 rounded-lg bg-[#FFB900] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[12px] font-black">!</span>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-[#92400E] uppercase tracking-wider mb-1">Importante</p>
                      <p className="text-[#78350f] text-[14px] leading-relaxed">{block.content}</p>
                    </div>
                  </div>
                )

                if (block.type === 'example') return (
                  <div key={i} className="fade-up bg-[#F8FAFC] rounded-xl p-5 border border-[#E2E8F0]" style={{ animationDelay: `${i * 0.04}s` }}>
                    <p className="text-[11px] font-extrabold text-[#64748B] uppercase tracking-wider mb-2">Ejemplo</p>
                    <pre className="text-[#374151] text-[13px] leading-relaxed font-mono whitespace-pre-wrap">{block.content}</pre>
                  </div>
                )

                return null
              })}
            </div>

            {/* Quiz CTA */}
            <div className="mt-10 mb-6 sticky bottom-6 z-10">
              {alreadyCompleted ? (
                <div className="bg-white rounded-2xl p-5 border border-[#E5EAF3] text-center" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                  <div className="inline-flex items-center gap-2 text-sm text-[#22C55E] font-bold mb-3">
                    <CheckIcon size={16} /> Ya completaste esta leccion
                  </div>
                  <Link
                    href={`/domain/${lesson.domainId}`}
                    className="block w-full py-3.5 rounded-xl font-extrabold text-white text-sm transition-opacity active:opacity-80"
                    style={{ background: theme.gradient }}
                  >
                    Volver al dominio
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => setPhase('quiz')}
                  className="w-full py-4 rounded-xl font-extrabold text-white text-sm transition-all active:opacity-80 hover:opacity-90"
                  style={{
                    background: theme.gradient,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                  }}
                >
                  Empezar quiz · {activeQuiz.length} preguntas
                </button>
              )}
            </div>
          </div>

          {/* Right rail — lesson index */}
          <div className="hidden lg:block">
            <div className="sticky top-[72px]">
              <div className="bg-white rounded-2xl border border-[#E5EAF3] p-5" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <h3 className="font-bold text-[#0F172A] text-sm mb-4">{domain?.name.split(' ').slice(0, 3).join(' ')}</h3>
                <div className="space-y-1">
                  {Array.from({ length: 5 }, (_, i) => {
                    const lessonId = `${lesson.domainId}-lesson-0${i + 1}`
                    const isCurrentLesson = lesson.id === lessonId
                    return (
                      <Link
                        key={i}
                        href={`/lesson/${lessonId}`}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors ${
                          isCurrentLesson
                            ? 'bg-[#EFF6FF] font-semibold'
                            : 'hover:bg-gray-50 text-[#64748B]'
                        }`}
                        style={isCurrentLesson ? { color: theme.text } : undefined}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isCurrentLesson ? 'text-white' : 'bg-gray-100 text-[#94A3B8]'
                        }`}
                        style={isCurrentLesson ? { background: theme.gradient } : undefined}
                        >
                          {i + 1}
                        </span>
                        Leccion {i + 1}
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  /* ── QUIZ PHASE ─────────────────────────────────── */
  return (
    <div className="max-w-[800px] mx-auto px-6 py-8">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] text-[#64748B] font-semibold">
            Pregunta {quizIndex + 1} de {activeQuiz.length}
          </span>
          <span className="text-[12px] font-extrabold px-2.5 py-1 rounded-full"
                style={{ backgroundColor: theme.tint, color: theme.text }}>
            Quiz
          </span>
        </div>
        <div className="h-2 bg-[#E5EAF3] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${((quizIndex + (answered ? 1 : 0)) / activeQuiz.length) * 100}%`,
              background: theme.gradient,
            }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="fade-up mb-8">
        <p className="font-extrabold text-[#0F172A] text-[20px] leading-snug tracking-tight">
          {currentQuestion.question}
        </p>
      </div>

      {/* 2x2 Option grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        {currentShuffled.options.map((opt, idx) => {
          const state = getOptionState(idx)
          return (
            <button
              key={idx}
              onClick={() => handleSelectOption(idx)}
              className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all duration-150 ${
                state === 'selected'
                  ? 'border-[#0066CC] bg-[#EFF6FF]'
                  : state === 'correct'
                    ? 'border-[#22C55E] bg-[#F0FDF4]'
                    : state === 'incorrect'
                      ? 'border-[#EF4444] bg-[#FEF2F2]'
                      : state === 'disabled'
                        ? 'border-[#E5EAF3] bg-gray-50 opacity-50'
                        : 'border-[#E5EAF3] bg-white hover:border-[#0066CC] hover:bg-[#F8FAFF] cursor-pointer'
              }`}
            >
              <span className={`w-8 h-8 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                state === 'selected'
                  ? 'bg-[#0066CC] text-white'
                  : state === 'correct'
                    ? 'bg-[#22C55E] text-white'
                    : state === 'incorrect'
                      ? 'bg-[#EF4444] text-white'
                      : 'bg-[#F1F5F9] text-[#64748B]'
              }`}>
                {LETTERS[idx]}
              </span>
              <span className="text-[14px] text-[#0F172A] font-medium leading-snug flex-1 pt-1">{opt}</span>
              {state === 'correct' && <span className="text-[#22C55E] font-bold text-lg ml-auto">✓</span>}
              {state === 'incorrect' && <span className="text-[#EF4444] font-bold text-lg ml-auto">✗</span>}
            </button>
          )
        })}
      </div>

      {/* Explanation card */}
      {answered && (
        <div className={`fade-up rounded-xl p-5 mb-6 border ${
          selected === currentShuffled.correctIndex
            ? 'bg-[#F0FDF4] border-[#BBF7D0]'
            : 'bg-[#FEF2F2] border-[#FECACA]'
        }`}>
          <div className="flex items-start gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-black shrink-0 ${
              selected === currentShuffled.correctIndex ? 'bg-[#22C55E]' : 'bg-[#EF4444]'
            }`}>
              {selected === currentShuffled.correctIndex ? '✓' : '✗'}
            </div>
            <div>
              <p className={`font-bold text-sm mb-1 ${
                selected === currentShuffled.correctIndex ? 'text-[#166534]' : 'text-[#991B1B]'
              }`}>
                {selected === currentShuffled.correctIndex ? 'Correcto!' : 'Incorrecto'}
              </p>
              <p className="text-[14px] text-[#374151] leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Bottom bar */}
      <div className="flex justify-end">
        {!answered ? (
          <button
            onClick={handleConfirm}
            disabled={selected === null}
            className="px-8 py-3.5 rounded-xl font-extrabold text-white text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed active:opacity-80"
            style={{ background: 'linear-gradient(135deg, #0066CC, #3B9EFF)' }}
          >
            Confirmar respuesta
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-8 py-3.5 rounded-xl font-extrabold text-white text-sm transition-all active:opacity-80 flex items-center gap-2"
            style={{ background: theme.gradient }}
          >
            {quizIndex === activeQuiz.length - 1 ? 'Ver resultados' : 'Siguiente'}
            <ChevronRightIcon size={14} className="text-white" />
          </button>
        )}
      </div>
    </div>
  )
}
