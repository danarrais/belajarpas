import { useEffect, useRef, useState } from 'react';
import { STYLE_ORDER, STYLES } from '../data/results.js';
import { QUESTIONS } from '../data/questions.js';
import { STYLE_ICONS } from './icons.jsx';
import OptionList from './OptionList.jsx';

function Reveal({ className = '', children, ...props }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} data-seen={seen} className={`reveal ${className}`} {...props}>
      {children}
    </section>
  );
}

const STEPS = [
  { title: 'Jawab 8 soal', text: 'Pilih jawaban yang paling menggambarkan kebiasaan belajarmu.' },
  { title: 'Isi nama dan email', text: 'Nama dipakai untuk menyapa hasilmu. Email tidak dikirim atau disimpan.' },
  { title: 'Lihat gaya belajar dan tips', text: 'Dapatkan gaya dominanmu beserta 4 tips belajar praktis.' },
];

export default function LandingPage({ onStart }) {
  const q1 = QUESTIONS[0];

  return (
    <div>
      <section className="wrap grid items-center gap-12 pb-20 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-muted">Kuis gaya belajar untuk SMA &amp; mahasiswa</p>
          <h1 className="t-h1 mt-4">
            Kenali cara belajarmu, belajar jadi lebih <span className="pas-mark">pas</span>
          </h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted">
            Jawab 8 pertanyaan soal kebiasaan belajarmu. Lihat gaya dominanmu dan 4 tips yang bisa langsung dipakai.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button type="button" onClick={() => onStart()} className="btn btn-primary">
              Mulai Kuis
            </button>
            <a href="#gaya-belajar" className="btn btn-text">
              Lihat tiga gaya belajar
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">8 soal, 3 pilihan tiap soal. Tanpa daftar akun.</p>
        </div>

        <div className="lg:col-span-5">
          <p className="mb-3 text-sm font-semibold text-muted">Coba soal pertamanya</p>
          <div className="hero-card keping border border-line bg-surface p-6">
            <p id="hero-q" className="font-display text-xl font-semibold leading-snug">
              {q1.text}
            </p>
            <div className="mt-5">
              <OptionList question={q1} selected={null} onSelect={onStart} labelledBy="hero-q" name="hero-q1" />
            </div>
          </div>
        </div>
      </section>

      <Reveal id="gaya-belajar" className="scroll-mt-16 bg-tint py-20">
        <div className="wrap">
          <h2 className="t-h2">Tiga gaya belajar</h2>
          <p className="mt-3 max-w-prose text-lg text-muted">
            Tidak ada gaya yang lebih baik. Yang paling pas adalah cara yang paling nyaman buatmu.
          </p>
          <ul className="mt-12">
            {STYLE_ORDER.map((key, i) => {
              const item = STYLES[key];
              const Icon = STYLE_ICONS[key];
              const flip = i % 2 === 1;
              return (
                <li
                  key={key}
                  className="grid gap-5 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-12"
                >
                  <div className={`flex items-center gap-4 ${flip ? 'md:order-2' : ''}`}>
                    <Icon className="size-16 shrink-0 text-primary" />
                    <h3 className="font-display text-2xl font-semibold">{item.label}</h3>
                  </div>
                  <div className={flip ? 'md:order-1' : ''}>
                    <p className="max-w-prose leading-relaxed">{item.description}</p>
                    <p className="mt-3 max-w-prose text-muted">Contoh: {item.tips[0]}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      <Reveal id="alur" className="scroll-mt-16 py-14">
        <div className="wrap">
          <h2 className="t-h2">Cara kerjanya</h2>
          <ol className="mt-8 space-y-8">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="flex items-baseline gap-6">
                <span aria-hidden="true" className="w-16 shrink-0 font-display text-5xl font-bold text-primary sm:w-20">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-1 max-w-prose text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal className="bg-primary py-28 text-on-primary">
        <div className="wrap flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="t-h2 max-w-xl">Delapan soal, satu hasil yang bisa kamu pakai malam ini.</h2>
          <button type="button" onClick={() => onStart()} className="btn btn-light focus-visible:outline-on-primary">
            Cek Gaya Belajarmu
          </button>
        </div>
      </Reveal>
    </div>
  );
}
