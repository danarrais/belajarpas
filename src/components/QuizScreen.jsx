import { useEffect, useRef } from 'react';
import OptionList from './OptionList.jsx';

export default function QuizScreen({ question, index, total, selected, onAnswer, onNext, onBack, onExit }) {
  const titleRef = useRef(null);
  const last = index === total - 1;

  useEffect(() => {
    titleRef.current?.focus();
  }, [index]);

  const submit = (event) => {
    event.preventDefault();
    if (selected) onNext();
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-8">
        <p className="text-sm font-medium text-muted">Soal {index + 1} dari {total}</p>
        <div className="mt-3 flex gap-1" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-[4px] ${
                i < index ? 'bg-primary' : i === index ? 'animate-seg bg-primary ring-2 ring-primary ring-offset-2 ring-offset-bg' : 'bg-line'
              }`}
            />
          ))}
        </div>
        <progress className="sr-only" aria-label="Kemajuan kuis" value={index + 1} max={total} />
      </div>

      <h2 id="quiz-title" ref={titleRef} tabIndex={-1} className="t-q outline-none focus:outline-none">
        {question.text}
      </h2>

      <div className="mt-7">
        <OptionList
          question={question}
          selected={selected}
          onSelect={onAnswer}
          labelledBy="quiz-title"
          name={`question-${question.id}`}
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        {index === 0 ? (
          <button type="button" onClick={onExit} className="btn btn-text">
            Keluar
          </button>
        ) : (
          <button type="button" onClick={onBack} className="btn btn-text">
            Kembali
          </button>
        )}
        <button type="submit" disabled={!selected} aria-describedby={selected ? undefined : 'quiz-hint'} className="btn btn-primary">
          {last ? 'Isi data untuk melihat hasil' : 'Lanjut'}
        </button>
      </div>
      {!selected && (
        <p id="quiz-hint" className="mt-3 text-right text-sm text-muted">
          Pilih satu jawaban dulu
        </p>
      )}
    </form>
  );
}
