import { STYLE_ORDER, STYLES } from '../data/results.js';

function HeroArt() {
  return (
    <div className="relative mx-auto hidden w-full max-w-md lg:block" aria-hidden="true">
      <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-primary-soft/70 blur-2xl" />
      <div className="absolute -bottom-8 -right-4 h-36 w-36 rounded-full bg-[#F0EDFB] blur-2xl" />

      <div className="relative space-y-4">
        <div
          className="card-shadow ml-0 flex items-center gap-4 rounded-3xl border border-line bg-surface p-5"
          style={{ transform: 'rotate(-2deg)' }}
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ backgroundColor: STYLES.visual.soft }}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={STYLES.visual.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <path d="M14 17.5h7M17.5 14v7" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-ink">Visual</p>
            <div className="mt-2 flex gap-1.5">
              <span className="h-2 w-12 rounded-full" style={{ backgroundColor: STYLES.visual.soft }} />
              <span className="h-2 w-8 rounded-full" style={{ backgroundColor: STYLES.visual.soft }} />
            </div>
          </div>
        </div>

        <div
          className="card-shadow ml-10 flex items-center gap-4 rounded-3xl border border-line bg-surface p-5"
          style={{ transform: 'rotate(1.5deg)' }}
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ backgroundColor: STYLES.auditori.soft }}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={STYLES.auditori.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
              <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-ink">Auditori</p>
            <div className="mt-2 flex items-end gap-1">
              {[8, 14, 10, 16, 9].map((h, i) => (
                <span key={i} className="w-1.5 rounded-full" style={{ height: h, backgroundColor: STYLES.auditori.soft }} />
              ))}
            </div>
          </div>
        </div>

        <div
          className="card-shadow ml-4 flex items-center gap-4 rounded-3xl border border-line bg-surface p-5"
          style={{ transform: 'rotate(-1deg)' }}
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ backgroundColor: STYLES.kinestetik.soft }}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={STYLES.kinestetik.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V4a1.5 1.5 0 0 1 3 0v6M15 10V6a1.5 1.5 0 0 1 3 0v7" />
              <path d="M9 11 7.2 9.2a1.5 1.5 0 0 0-2.1 2.1l3.6 3.6A6 6 0 0 0 12 18h1a5 5 0 0 0 5-5v-1" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-ink">Kinestetik</p>
            <div className="mt-2 h-2 w-20 rounded-full" style={{ backgroundColor: STYLES.kinestetik.soft }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage({ onStart }) {
  return (
    <div>
      <section className="grid items-center gap-10 py-8 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            KENALI GAYA BELAJARMU
          </span>
          <h1 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.15] tracking-tight text-ink">
            Kenali cara belajarmu, belajar jadi lebih <span className="text-primary">pas</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Setiap orang menyerap materi dengan cara berbeda. Jawab 8 pertanyaan singkat untuk tahu apakah kamu lebih cocok belajar secara Visual, Auditori, atau Kinestetik — plus tips yang bisa langsung dipakai.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-px hover:bg-primary-dark active:translate-y-0"
            >
              Mulai Kuis
            </button>
            <span className="text-sm text-muted">8 pertanyaan · ±2 menit · gratis</span>
          </div>
        </div>
        <HeroArt />
      </section>

      <section id="gaya-belajar" className="scroll-mt-24 py-12 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Tiga gaya belajar</h2>
        <p className="mt-2 text-sm text-muted sm:text-base">
          Tidak ada gaya yang lebih baik — yang paling pas adalah yang paling nyaman buatmu.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {STYLE_ORDER.map((style) => {
            const item = STYLES[style];
            return (
              <article key={style} className="card-shadow rounded-3xl border border-line bg-surface p-6">
                <span
                  className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: item.soft, color: item.badgeText }}
                >
                  {item.label}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="cara-kerja" className="scroll-mt-24 py-12 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Cara kerjanya</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { step: '01', title: 'Jawab 8 pertanyaan', text: 'Pilih jawaban yang paling menggambarkan kebiasaan belajarmu.' },
            { step: '02', title: 'Isi nama & email', text: 'Cukup isian singkat untuk menampilkan hasil. Tidak disimpan.' },
            { step: '03', title: 'Lihat hasil & tips', text: 'Dapatkan gaya dominanmu beserta 4 tips belajar praktis.' },
          ].map(({ step, title, text }) => (
            <div key={step} className="rounded-3xl border border-line bg-surface/70 p-6">
              <span className="text-xs font-bold tracking-widest text-primary">{step}</span>
              <h3 className="mt-3 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onStart}
            className="rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-primary-dark active:translate-y-0"
          >
            Mulai Kuis Sekarang
          </button>
        </div>
      </section>
    </div>
  );
}
