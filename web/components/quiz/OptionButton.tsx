interface Props {
  text: string
  index: number
  state: 'default' | 'selected' | 'correct' | 'incorrect' | 'disabled'
  onClick: () => void
}

const LETTERS = ['A', 'B', 'C', 'D']

const STYLES: Record<Props['state'], { wrap: string; badge: string }> = {
  default:   { wrap: 'border-gray-200 bg-white hover:border-primary hover:bg-blue-50/50 cursor-pointer hover:shadow-sm',  badge: 'bg-gray-100 text-muted' },
  selected:  { wrap: 'border-primary bg-blue-50 cursor-pointer shadow-sm', badge: 'bg-primary text-white' },
  correct:   { wrap: 'border-success bg-green-50 cursor-default', badge: 'bg-success text-white' },
  incorrect: { wrap: 'border-danger bg-red-50 cursor-default',    badge: 'bg-danger text-white' },
  disabled:  { wrap: 'border-gray-100 bg-gray-50 cursor-default opacity-50', badge: 'bg-gray-200 text-gray-400' },
}

export default function OptionButton({ text, index, state, onClick }: Props) {
  const s = STYLES[state]
  const clickable = state === 'default' || state === 'selected'

  return (
    <button
      onClick={clickable ? onClick : undefined}
      className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all duration-150 ${s.wrap}`}
    >
      <span className={`w-7 h-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${s.badge}`}>
        {LETTERS[index]}
      </span>
      <span className="text-sm text-text font-semibold leading-snug flex-1">{text}</span>
      {state === 'correct'   && <span className="text-success font-bold text-lg ml-auto">✓</span>}
      {state === 'incorrect' && <span className="text-danger  font-bold text-lg ml-auto">✗</span>}
    </button>
  )
}
