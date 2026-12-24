import { STYLES } from '../data/results.js';

export default function QuizScreen({ question, index, total, selected, disabled, onAnswer, onBack }) {
  const progress = ((index + 1) / total) * 100;

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm font-medium text-muted">
          <span aria-live="polite">Pertanyaan {index + 1} dari {total}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index + 1}
          aria-label="Progres kuis"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="card-shadow rounded-3xl border border-line bg-surface p-6 sm:p-9">
        <fieldset disabled={disabled}>
          <legend className="text-xl font-semibold leading-snug text-ink sm:text-2xl">
            {question.text}
          </legend>
          <p className="mt-2 text-xs text-muted">Pilih satu jawaban yang paling kamu lakukan.</p>

          <div className="mt-7 space-y-3">
            {question.options.map((option, i) => {
              const isSelected = selected === option.style;
              const meta = STYLES[option.style];
              return (
                <label
                  key={option.style}
                  className="flex min-h-14 cursor-pointer items-center gap-3.5 rounded-2xl border-2 border-line px-4 py-3.5 transition-all duration-150 hover:-translate-y-px hover:border-primary/40 hover:bg-canvas/60 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-primary/50"
                  style={isSelected ? { borderColor: meta.accent, backgroundColor: meta.soft } : undefined}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.style}
                    checked={isSelected}
                    onChange={() => onAnswer(option.style)}
                    className="sr-only"
                  />
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-bold"
                    style={isSelected ? { backgroundColor: meta.accent, color: '#FFFFFF' } : { backgroundColor: '#FAF8F5', color: '#6B726E' }}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1 text-sm font-medium leading-snug text-ink sm:text-base">
                    {option.label}
                  </span>
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full"
                    aria-hidden="true"
                    style={isSelected ? { color: meta.accent } : undefined}
                  >
                    {isSelected && (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12 4.5 4.5L19 7" />
                      </svg>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          ← {index === 0 ? 'Kembali ke Beranda' : 'Kembali'}
        </button>
        <span className="text-xs text-muted">Klik pilihan untuk lanjut</span>
      </div>
    </div>
  );
}
