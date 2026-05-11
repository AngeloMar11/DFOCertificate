'use client'

import { useState, useCallback } from 'react'
import { useProgress } from '@/hooks/useProgress'
import { useHearts } from '@/hooks/useHearts'
import XpPopup from '@/components/game/XpPopup'
import { CheckIcon } from '@/components/layout/icons'
import { HEARTS, XP_RULES } from '@/types'
import { ALL_EXAM_QUESTIONS } from '@/content/mb500/questions'
import { DOMAIN_THEMES, MB500_DOMAINS } from '@/content/mb500'
import type { ExamQuestion, DomainId, QuizAttempt } from '@/types'

// ─── Config ──────────────────────────────────────────────────────────────────
const SESSION_SIZE = 10
const XP_PER_CORRECT = XP_RULES.quiz_correct
const LETTERS = ['A', 'B', 'C', 'D', 'E']

// ─── Helpers ─────────────────────────────────────────────────────────────────
function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0x100000000
  }
}

/** Pick SESSION_SIZE single-choice questions shuffled with a given seed */
function buildSession(seed: number, domainFilter: DomainId | 'all'): ExamQuestion[] {
  const pool = ALL_EXAM_QUESTIONS.filter(
    q => q.type === 'single' && (domainFilter === 'all' || q.domainId === domainFilter)
  )
  if (pool.length === 0) return []

  const rand = seededRandom(seed)
  const shuffled = [...pool].sort(() => rand() - 0.5)
  return shuffled.slice(0, Math.min(SESSION_SIZE, shuffled.length))
}

/** Shuffle the options of a question so order varies */
function shuffleOptions(q: ExamQuestion, rand: () => number): {
  options: string[]
  correctIndex: number
} {
  const items = q.options.map((opt, i) => ({ opt, correct: i === q.correctIndexes[0] }))
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]]
  }
  return { options: items.map(x => x.opt), correctIndex: items.findIndex(x => x.correct) }
}

// ─── Types ───────────────────────────────────────────────────────────────────
type Phase = 'lobby' | 'quiz' | 'done'

interface ShuffledQ {
  original: ExamQuestion
  options: string[]
  correctIndex: number
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function PracticeView() {
  const [phase, setPhase] = useState<Phase>('lobby')
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>('all')
  const [session, setSession] = useState<ShuffledQ[]>([])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [showXp, setShowXp] = useState(false)
  const [xpEarned, setXpEarned] = useState(0)
  const [seed, setSeed] = useState(0)
  const [attempts, setAttempts] = useState<QuizAttempt[]>([])

  const { completeLesson, loseHeart } = useProgress()
  const { hearts } = useHearts()

  // ── Start a new session ───────────────────────────────────────────────────
  const startSession = useCallback(() => {
    const newSeed = Date.now()
    setSeed(newSeed)
    const rand = seededRandom(newSeed)
    const questions = buildSession(newSeed, domainFilter)
    const shuffled: ShuffledQ[] = questions.map(q => ({
      original: q,
      ...shuffleOptions(q, rand),
    }))
    setSession(shuffled)
    setIndex(0)
    setSelected(null)
    setAnswered(false)
    setCorrectCount(0)
    setAttempts([])
    setPhase('quiz')
  }, [domainFilter])

  // ── Confirm answer ────────────────────────────────────────────────────────
  const confirm = useCallback(() => {
    if (selected === null || answered) return
    setAnswered(true)
    const current = session[index]
    const isCorrect = selected === current.correctIndex

    const attempt: QuizAttempt = {
      question_id: current.original.id,
      selected_index: selected,
      is_correct: isCorrect,
      attempted_at: new Date().toISOString(),
    }
    setAttempts(prev => [...prev, attempt])

    if (isCorrect) {
      setCorrectCount(c => c + 1)
      setXpEarned(XP_PER_CORRECT)
      setShowXp(true)
    } else {
      loseHeart()
    }
  }, [selected, answered, session, index, loseHeart])

  // ── Next question ─────────────────────────────────────────────────────────
  const next = useCallback(() => {
    if (index + 1 >= session.length) {
      // Session complete — pass attempts array so completeLesson can compute XP + streak
      completeLesson(`practice-${seed}`, attempts)
      setPhase('done')
    } else {
      setIndex(i => i + 1)
      setSelected(null)
      setAnswered(false)
    }
  }, [index, session.length, attempts, completeLesson, seed])

  // ─────────────────────────────────────────────────────────────────────────
  if (phase === 'lobby') return <Lobby domainFilter={domainFilter} onFilterChange={setDomainFilter} onStart={startSession} />
  if (phase === 'done') return <Results correctCount={correctCount} total={session.length} onRestart={startSession} onNewDomain={() => setPhase('lobby')} />

  // ── Quiz phase ────────────────────────────────────────────────────────────
  const current = session[index]
  const isCorrect = answered && selected === current.correctIndex
  const isWrong = answered && selected !== current.correctIndex
  const theme = DOMAIN_THEMES[current.original.domainId]
  const domainName = MB500_DOMAINS.find(d => d.id === current.original.domainId)?.name ?? ''
  const progress = ((index) / session.length) * 100

  return (
    <div className="min-h-screen bg-[#F8FAFF]">
      {showXp && <XpPopup xp={xpEarned} onDone={() => setShowXp(false)} />}

      {/* ── Top bar ─────────────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E5EAF3] px-6 py-4 sticky top-0 z-20"
           style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
        <div className="max-w-[720px] mx-auto flex items-center gap-4">
          {/* Progress */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-[#64748B]">{index + 1} / {session.length}</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: HEARTS.max }).map((_, i) => (
                  <span key={i} className={`text-sm ${i < hearts ? 'opacity-100' : 'opacity-20'}`}>❤️</span>
                ))}
              </div>
            </div>
            <div className="h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #FFB900, #FF8C00)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Question area ────────────────────────────────────────── */}
      <div className="max-w-[720px] mx-auto px-4 py-8">
        {/* Domain badge */}
        <div className="flex items-center gap-2 mb-5">
          <span className="text-xs font-bold px-3 py-1 rounded-full"
                style={{ backgroundColor: theme.tint, color: theme.text }}>
            {domainName}
          </span>
          <span className="text-xs font-medium text-[#94A3B8]">{current.original.topic}</span>
          <span className={`ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full ${
            current.original.difficulty === 'easy' ? 'bg-green-50 text-green-600' :
            current.original.difficulty === 'medium' ? 'bg-amber-50 text-amber-600' :
            'bg-red-50 text-red-600'
          }`}>
            {current.original.difficulty === 'easy' ? 'Fácil' :
             current.original.difficulty === 'medium' ? 'Medio' : 'Difícil'}
          </span>
        </div>

        {/* Question text */}
        <div className="bg-white rounded-2xl border border-[#E5EAF3] p-6 mb-6"
             style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <p className="text-[#0F172A] font-semibold text-[15px] leading-relaxed">
            {current.original.question}
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-3 mb-6">
          {current.options.map((opt, i) => {
            const isSelected = selected === i
            const showCorrect = answered && i === current.correctIndex
            const showWrong = answered && isSelected && i !== current.correctIndex

            let borderColor = '#E5EAF3'
            let bgColor = 'white'
            let textColor = '#0F172A'

            if (showCorrect) { borderColor = '#22C55E'; bgColor = '#F0FDF4'; textColor = '#166534' }
            else if (showWrong) { borderColor = '#EF4444'; bgColor = '#FFF1F2'; textColor = '#9B1C1C' }
            else if (isSelected && !answered) { borderColor = '#0066CC'; bgColor = '#EFF6FF'; textColor = '#1D4ED8' }

            return (
              <button
                key={i}
                onClick={() => !answered && setSelected(i)}
                disabled={answered}
                className="flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all duration-150 w-full"
                style={{ borderColor, backgroundColor: bgColor, color: textColor }}
              >
                <span className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[13px] font-black mt-0.5"
                      style={{
                        backgroundColor: showCorrect ? '#22C55E' : showWrong ? '#EF4444' : isSelected ? '#0066CC' : '#F1F5F9',
                        color: (showCorrect || showWrong || isSelected) ? 'white' : '#64748B',
                      }}>
                  {LETTERS[i]}
                </span>
                <span className="text-[14px] font-medium leading-snug pt-0.5">{opt}</span>
                {showCorrect && <CheckIcon size={18} className="text-green-500 ml-auto shrink-0 mt-0.5" />}
              </button>
            )
          })}
        </div>

        {/* Explanation */}
        {answered && current.original.explanation && (
          <div className={`rounded-xl p-4 mb-6 border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <p className="text-[13px] font-bold mb-1" style={{ color: isCorrect ? '#166534' : '#9B1C1C' }}>
              {isCorrect ? '✅ Correcto' : '❌ Incorrecto'}
            </p>
            <p className="text-[13px] leading-relaxed" style={{ color: isCorrect ? '#166534' : '#7F1D1D' }}>
              {current.original.explanation}
            </p>
          </div>
        )}

        {/* Bottom action */}
        <div className="flex justify-end">
          {!answered ? (
            <button
              onClick={confirm}
              disabled={selected === null}
              className="px-8 py-3 rounded-xl font-bold text-[14px] transition-all duration-150 disabled:opacity-40"
              style={{
                background: selected !== null ? 'linear-gradient(135deg, #FFB900, #FF8C00)' : '#F1F5F9',
                color: selected !== null ? 'white' : '#94A3B8',
              }}
            >
              Confirmar
            </button>
          ) : (
            <button
              onClick={next}
              className="px-8 py-3 rounded-xl font-bold text-[14px] text-white transition-all duration-150"
              style={{ background: 'linear-gradient(135deg, #0066CC, #0052A3)' }}
            >
              {index + 1 >= session.length ? 'Ver resultados →' : 'Siguiente →'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Lobby ────────────────────────────────────────────────────────────────────
function Lobby({
  domainFilter,
  onFilterChange,
  onStart,
}: {
  domainFilter: DomainId | 'all'
  onFilterChange: (v: DomainId | 'all') => void
  onStart: () => void
}) {
  const singleCount = ALL_EXAM_QUESTIONS.filter(
    q => q.type === 'single' && (domainFilter === 'all' || q.domainId === domainFilter)
  ).length

  return (
    <div className="min-h-screen bg-[#F8FAFF] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[540px]">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-5"
               style={{ background: 'linear-gradient(135deg, #FFB900, #FF8C00)' }}>
            <span className="text-3xl">🎯</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#0F172A] mb-2">Modo Práctica</h1>
          <p className="text-[#64748B] text-[15px]">
            {SESSION_SIZE} preguntas aleatorias del banco oficial MB-500.<br />
            Las preguntas rotan cada sesión.
          </p>
        </div>

        {/* Domain filter */}
        <div className="bg-white rounded-2xl border border-[#E5EAF3] p-6 mb-6"
             style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <p className="text-[13px] font-bold text-[#64748B] uppercase tracking-wider mb-4">Filtrar por dominio</p>
          <div className="grid grid-cols-1 gap-2">
            {/* All */}
            <button
              onClick={() => onFilterChange('all')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left ${
                domainFilter === 'all' ? 'border-[#0066CC] bg-[#EFF6FF]' : 'border-[#E5EAF3] hover:border-[#CBD5E1]'
              }`}
            >
              <span className="text-xl">📚</span>
              <div>
                <p className={`text-[13px] font-bold ${domainFilter === 'all' ? 'text-[#1D4ED8]' : 'text-[#0F172A]'}`}>
                  Todos los dominios
                </p>
                <p className="text-[11px] text-[#94A3B8]">
                  {ALL_EXAM_QUESTIONS.filter(q => q.type === 'single').length} preguntas disponibles
                </p>
              </div>
              {domainFilter === 'all' && <CheckIcon size={16} className="text-[#0066CC] ml-auto" />}
            </button>

            {/* Per domain */}
            {MB500_DOMAINS.map(domain => {
              const theme = DOMAIN_THEMES[domain.id]
              const count = ALL_EXAM_QUESTIONS.filter(q => q.type === 'single' && q.domainId === domain.id).length
              const active = domainFilter === domain.id
              return (
                <button
                  key={domain.id}
                  onClick={() => onFilterChange(domain.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left ${
                    active ? 'border-[#0066CC] bg-[#EFF6FF]' : 'border-[#E5EAF3] hover:border-[#CBD5E1]'
                  }`}
                >
                  <span className="text-xl">{theme.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-[13px] font-bold truncate ${active ? 'text-[#1D4ED8]' : 'text-[#0F172A]'}`}>
                      {domain.id.toUpperCase()} — {domain.name}
                    </p>
                    <p className="text-[11px] text-[#94A3B8]">{count} preguntas disponibles</p>
                  </div>
                  {active && <CheckIcon size={16} className="text-[#0066CC] shrink-0" />}
                </button>
              )
            })}
          </div>
        </div>

        {/* Info strip */}
        <div className="flex items-center gap-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6">
          <span className="text-lg">🔥</span>
          <p className="text-[13px] text-amber-800 font-medium">
            Completar una sesión de práctica cuenta para tu racha diaria y te da XP.
          </p>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          disabled={singleCount === 0}
          className="w-full py-4 rounded-2xl font-extrabold text-white text-[16px] transition-all duration-150 active:scale-95 disabled:opacity-40"
          style={{ background: 'linear-gradient(135deg, #FFB900, #FF8C00)', boxShadow: '0 4px 14px rgba(255,140,0,0.3)' }}
        >
          Iniciar sesión · {Math.min(SESSION_SIZE, singleCount)} preguntas
        </button>
      </div>
    </div>
  )
}

// ─── Results ──────────────────────────────────────────────────────────────────
function Results({
  correctCount,
  total,
  onRestart,
  onNewDomain,
}: {
  correctCount: number
  total: number
  onRestart: () => void
  onNewDomain: () => void
}) {
  const pct = Math.round((correctCount / total) * 100)
  const passed = pct >= 70

  const emoji = pct === 100 ? '🏆' : pct >= 80 ? '🎉' : pct >= 60 ? '📈' : '💪'
  const label = pct === 100 ? '¡Perfecto!' : pct >= 80 ? '¡Excelente!' : pct >= 60 ? 'Buen trabajo' : 'Sigue practicando'
  const xpTotal = correctCount * XP_RULES.quiz_correct

  return (
    <div className="min-h-screen bg-[#F8FAFF] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[480px] text-center">

        {/* Score circle */}
        <div className="relative w-40 h-40 mx-auto mb-8">
          <svg className="w-40 h-40 -rotate-90" viewBox="0 0 144 144">
            <circle cx="72" cy="72" r="60" fill="none" stroke="#E5EAF3" strokeWidth="12" />
            <circle
              cx="72" cy="72" r="60" fill="none"
              stroke={passed ? '#22C55E' : '#FFB900'}
              strokeWidth="12"
              strokeDasharray={`${2 * Math.PI * 60}`}
              strokeDashoffset={`${2 * Math.PI * 60 * (1 - pct / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-[#0F172A]">{pct}%</span>
            <span className="text-xl">{emoji}</span>
          </div>
        </div>

        <h2 className="text-2xl font-extrabold text-[#0F172A] mb-2">{label}</h2>
        <p className="text-[#64748B] mb-2">
          {correctCount} de {total} respuestas correctas
        </p>
        <p className="text-[#FFB900] font-bold text-lg mb-8">+{xpTotal} XP ganados</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { label: 'Correctas', value: correctCount, color: '#22C55E' },
            { label: 'Incorrectas', value: total - correctCount, color: '#EF4444' },
            { label: 'Precisión', value: `${pct}%`, color: '#0066CC' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-[#E5EAF3] p-3"
                 style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <p className="text-xl font-extrabold" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-[11px] text-[#94A3B8] font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onNewDomain}
            className="flex-1 py-3 rounded-xl border-2 border-[#E5EAF3] font-bold text-[14px] text-[#64748B] hover:border-[#CBD5E1] transition-all"
          >
            Cambiar dominio
          </button>
          <button
            onClick={onRestart}
            className="flex-1 py-3 rounded-xl font-bold text-[14px] text-white transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg, #FFB900, #FF8C00)' }}
          >
            Nueva sesión 🔄
          </button>
        </div>
      </div>
    </div>
  )
}
