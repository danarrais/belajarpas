import { useEffect, useState } from 'react';
import { QUESTIONS } from './data/questions.js';
import { STYLE_ORDER } from './data/results.js';
import { calculateResult } from './lib/scoring.js';
import LandingPage from './components/LandingPage.jsx';
import QuizScreen from './components/QuizScreen.jsx';
import IdentityForm from './components/IdentityForm.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

const emptyAnswers = () => Array(QUESTIONS.length).fill(null);

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('fwd');
  const [answers, setAnswers] = useState(emptyAnswers);
  const [identity, setIdentity] = useState({ nama: '', email: '' });

  // Layar form/hasil tanpa jawaban lengkap kembali ke landing.
  const view = (screen === 'identity' || screen === 'result') && answers.includes(null) ? 'landing' : screen;

  useEffect(() => {
    const titles = {
      landing: 'BelajarPas: Kenali Gaya Belajarmu',
      quiz: `Soal ${currentIndex + 1} dari ${QUESTIONS.length} | BelajarPas`,
      identity: 'Satu langkah lagi | BelajarPas',
      result: 'Hasil gaya belajarmu | BelajarPas',
    };
    document.title = titles[view];
  }, [view, currentIndex]);

  const startQuiz = (first) => {
    const next = emptyAnswers();
    const answered = typeof first === 'string' && STYLE_ORDER.includes(first);
    if (answered) next[0] = first;
    setAnswers(next);
    setIdentity({ nama: '', email: '' });
    setCurrentIndex(answered ? 1 : 0);
    setDirection('fwd');
    setScreen('quiz');
  };

  const goHome = () => {
    setScreen('landing');
    window.scrollTo(0, 0);
  };

  const handleAnswer = (style) => {
    const next = [...answers];
    next[currentIndex] = style;
    setAnswers(next);
  };

  const goNext = () => {
    setDirection('fwd');
    if (currentIndex < QUESTIONS.length - 1) setCurrentIndex(currentIndex + 1);
    else setScreen('identity');
  };

  const goBack = () => {
    setDirection('back');
    setCurrentIndex(currentIndex - 1);
  };

  const result = calculateResult(answers);
  const screenKey = view === 'quiz' ? `quiz-${currentIndex}` : view;
  const anim = view === 'quiz' ? (direction === 'back' ? 'animate-slide-back' : 'animate-slide-fwd') : 'animate-screen';

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <a href="#main" className="absolute -left-[9999px] top-auto z-50 rounded-md bg-surface px-4 py-3 font-semibold text-ink focus:fixed focus:left-4 focus:top-4">
        Lewati ke konten
      </a>
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <div className="wrap flex h-16 items-center justify-between gap-3">
          <button type="button" onClick={goHome} className="min-h-11 rounded-md px-1 font-display text-xl font-bold">
            Belajar<span className="text-primary">Pas</span>
          </button>

          <nav className="flex items-center gap-1 sm:gap-3">
            {view === 'landing' ? (
              <>
                <a href="#gaya-belajar" className="hidden min-h-11 items-center px-2 font-medium text-muted hover:text-ink md:inline-flex">
                  Gaya belajar
                </a>
                <a href="#alur" className="hidden min-h-11 items-center px-2 font-medium text-muted hover:text-ink md:inline-flex">
                  Alur
                </a>
                <ThemeToggle />
                <button type="button" onClick={() => startQuiz()} className="btn btn-primary">
                  Mulai Kuis
                </button>
              </>
            ) : (
              <>
                <ThemeToggle />
                <button type="button" onClick={goHome} className="btn btn-text">
                  Keluar ke beranda
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1">
        <div key={screenKey} className={anim}>
          {view === 'landing' && <LandingPage onStart={startQuiz} />}
          {view !== 'landing' && (
            <div className="mx-auto w-full max-w-[640px] px-5 py-8 md:px-8 md:py-12">
              {view === 'quiz' && (
                <QuizScreen
                  question={QUESTIONS[currentIndex]}
                  index={currentIndex}
                  total={QUESTIONS.length}
                  selected={answers[currentIndex]}
                  onAnswer={handleAnswer}
                  onNext={goNext}
                  onBack={goBack}
                  onExit={goHome}
                />
              )}
              {view === 'identity' && (
                <IdentityForm
                  identity={identity}
                  onSubmit={(data) => {
                    setIdentity(data);
                    setScreen('result');
                  }}
                  onBack={() => {
                    setDirection('back');
                    setScreen('quiz');
                  }}
                />
              )}
              {view === 'result' && (
                <ResultScreen result={result} identity={identity} onRestart={() => startQuiz()} onHome={goHome} />
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-line py-6">
        <p className="wrap text-sm text-muted">
          <span className="font-display font-bold text-ink">
            Belajar<span className="text-primary">Pas</span>
          </span>{' '}
          adalah proyek demo. Nama dan email yang kamu isi tidak disimpan.
        </p>
      </footer>
    </div>
  );
}
