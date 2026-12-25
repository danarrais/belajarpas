import { useEffect, useRef } from 'react';
import { STYLE_ORDER, STYLES } from '../data/results.js';
import { CheckIcon, STYLE_ICONS } from './icons.jsx';

export default function ResultScreen({ result, identity, onRestart, onHome }) {
  const { dominant, scores, total } = result;
  const style = STYLES[dominant];
  const Icon = STYLE_ICONS[dominant];
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <div>
      <div className="keping border border-line bg-surface p-6 sm:p-9">
        <p className="break-words text-muted">Halo, {identity.nama}. Gaya belajarmu cenderung:</p>

        <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Icon className="size-16 shrink-0 text-primary sm:size-24" />
          <div>
            <h1 ref={titleRef} tabIndex={-1} className="t-h1 break-words outline-none focus:outline-none">
              {style.label}
            </h1>
            <span className="mt-3 inline-block rounded-sm bg-accent-tint px-3 py-1 text-sm font-semibold text-ink">
              Paling dominan
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-prose text-lg leading-relaxed">{style.description}</p>

        <h2 className="mt-10 font-display text-xl font-semibold">Rincian jawabanmu</h2>
        <ul className="mt-4 space-y-4">
          {STYLE_ORDER.map((key, i) => {
            const isDominant = key === dominant;
            return (
              <li key={key}>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="font-semibold">{STYLES[key].label}</span>
                  <span className="text-muted">
                    {scores[key]} dari {total} jawaban
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-sm bg-tint">
                  <div
                    className={`animate-bar h-full rounded-sm ${isDominant ? 'bg-accent' : 'bg-primary'}`}
                    style={{ width: `${(scores[key] / total) * 100}%`, animationDelay: `${i * 80}ms` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>

        <h2 className="mt-10 font-display text-xl font-semibold">Empat hal yang bisa kamu coba</h2>
        <ol className="mt-4 space-y-3">
          {style.tips.map((tip) => (
            <li key={tip} className="flex gap-3">
              <CheckIcon className="mt-1 size-5 shrink-0 text-primary" />
              <span>{tip}</span>
            </li>
          ))}
        </ol>

        <p className="mt-10 max-w-prose text-sm text-muted">
          Ini gambaran kecenderungan dari jawabanmu, bukan diagnosis. Menggabungkan beberapa cara belajar sering lebih efektif.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={onRestart} className="btn btn-primary">
          Ulangi Kuis
        </button>
        <button type="button" onClick={onHome} className="btn btn-secondary">
          Kembali ke beranda
        </button>
      </div>
    </div>
  );
}
