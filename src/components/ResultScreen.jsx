import { STYLE_ORDER, STYLES } from '../data/results.js';

export default function ResultScreen({ result, identity, onRestart, onHome }) {
  const { dominant, scores, percentages } = result;
  const style = STYLES[dominant];

  return (
    <div>
      <p className="text-sm font-medium text-muted">Hai, {identity.nama}!</p>

      <div
        className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-wide"
        style={{ backgroundColor: style.soft, color: style.badgeText }}
      >
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: style.accent }} />
        GAYA BELAJARMU: {style.label.toUpperCase()}
      </div>

      <h1 className="mt-5 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
        {style.tagline}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{style.description}</p>

      <section className="card-shadow mt-8 rounded-3xl border border-line bg-surface p-6 sm:p-8" aria-label="Proporsi jawaban">
        <h2 className="text-sm font-semibold text-ink">Proporsi jawabanmu</h2>
        <div className="mt-5 space-y-4">
          {STYLE_ORDER.map((key) => {
            const item = STYLES[key];
            return (
              <div key={key}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="text-muted">{scores[key]}/8 · {percentages[key]}%</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-canvas">
                  <div
                    className="animate-bar h-full rounded-full"
                    style={{ width: `${percentages[key]}%`, backgroundColor: item.accent }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        className="mt-5 rounded-3xl border p-6 sm:p-8"
        style={{ backgroundColor: style.soft, borderColor: `${style.accent}33` }}
      >
        <h2 className="text-base font-bold text-ink">Tips belajar untukmu</h2>
        <ol className="mt-4 space-y-3">
          {style.tips.map((tip, i) => (
            <li key={tip} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
              <span
                className="grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-bold text-white"
                style={{ backgroundColor: style.accent }}
              >
                {i + 1}
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-primary-dark active:translate-y-0"
        >
          Ulangi Kuis
        </button>
        <button
          type="button"
          onClick={onHome}
          className="rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
        >
          Kembali ke Beranda
        </button>
      </div>
      <p className="mt-4 text-xs text-muted">
        Nama dan email yang kamu isi tidak disimpan atau dikirim.
      </p>
    </div>
  );
}
