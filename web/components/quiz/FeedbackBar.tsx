interface Props {
  isCorrect: boolean
  explanation: string
  onContinue: () => void
  isLast?: boolean
}

export default function FeedbackBar({ isCorrect, explanation, onContinue, isLast = false }: Props) {
  return (
    <div className={`fixed bottom-0 left-0 right-0 animate-slide-up ${isCorrect ? 'bg-green-50' : 'bg-red-50'} border-t-2 ${isCorrect ? 'border-success' : 'border-danger'} pb-safe`}>
      <div className="max-w-2xl mx-auto px-4 pt-4 pb-6">
        <div className="flex items-start gap-3 mb-4">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-white font-black shrink-0 ${isCorrect ? 'bg-success' : 'bg-danger'}`}
          >
            {isCorrect ? '✓' : '✗'}
          </div>
          <div>
            <p className={`font-extrabold text-sm mb-0.5 ${isCorrect ? 'text-success' : 'text-danger'}`}>
              {isCorrect ? '¡Correcto!' : 'Incorrecto'}
            </p>
            <p className="text-sm text-text leading-snug">{explanation}</p>
          </div>
        </div>
        <button
          onClick={onContinue}
          className={`w-full py-3.5 rounded-2xl font-extrabold text-white text-sm transition-opacity active:opacity-80 ${isCorrect ? 'bg-success hover:bg-green-600' : 'bg-danger hover:bg-red-600'}`}
        >
          {isLast ? 'Ver resultados →' : 'Continuar →'}
        </button>
      </div>
    </div>
  )
}
