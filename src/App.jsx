import { useEffect, useRef, useState } from 'react';
import { QUESTIONS } from './data/questions.js';
import { calculateResult } from './lib/scoring.js';
import LandingPage from './components/LandingPage.jsx';
import QuizScreen from './components/QuizScreen.jsx';
import IdentityForm from './components/IdentityForm.jsx';
import ResultScreen from './components/ResultScreen.jsx';

const emptyAnswers = () => Array(QUESTIONS.length).fill(null);

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [identity, setIdentity] = useState({ nama: '', email: '' });
  const [advancing, setAdvancing] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const startQuiz = () => {
    clearTimeout(timer.current);
    setAnswers(emptyAnswers());
    setIdentity({ nama: '', email: '' });
    setCurrentIndex(0);
    setAdvancing(false);
    setScreen('quiz');
  };

  const goHome = () => {
    clearTimeout(timer.current);
    setAdvancing(false);
    setScreen('landing');
  };

  const handleAnswer = (style) => {
    if (advancing) return;
    const next = [...answers];
    next[currentIndex] = style;
    setAnswers(next);
    setAdvancing(true);
    timer.current = setTimeout(() => {
      setAdvancing(false);
      if (currentIndex < QUESTIONS.length - 1) setCurrentIndex(currentIndex + 1);
      else setScreen('identity');
    }, 180);
  };

  const goBack = () => {
    clearTimeout(timer.current);
    setAdvancing(false);
    if (screen === 'quiz' && currentIndex > 0) setCurrentIndex(currentIndex - 1);
    else setScreen('landing');
  };

  const handleIdentitySubmit = (data) => {
    setIdentity(data);
    setScreen('result');
  };

  const result = calculateResult(answers);
  const screenKey = screen === 'quiz' ? `quiz-${currentIndex}` : screen;

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <header className="sticky top-0 z-10 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="flex items-center gap-2 rounded-lg text-lg font-bold tracking-tight text-ink"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary-soft text-primary">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M4 7.5 12 4l8 3.5-8 3.5-8-3.5Z" strokeLinejoin="round" />
                <path d="M6.5 10.5v4.2c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.2" strokeLinecap="round" />
              </svg>
            </span>
            BelajarPas
          </button>

          {screen === 'landing' ? (
            <nav className="flex items-center gap-5 text-sm font-medium text-muted">
              <a href="#gaya-belajar" className="hidden rounded-md hover:text-ink sm:inline">Gaya Belajar</a>
              <a href="#cara-kerja" className="hidden rounded-md hover:text-ink sm:inline">Cara Kerja</a>
              <button
                type="button"
                onClick={startQuiz}
                className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-primary-dark active:translate-y-0"
              >
                Mulai Kuis
              </button>
            </nav>
          ) : (
            <button
              type="button"
              onClick={goHome}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              Keluar
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div key={screenKey} className="animate-screen">
          {screen === 'landing' && <LandingPage onStart={startQuiz} />}
          {screen === 'quiz' && (
            <div className="mx-auto max-w-2xl">
              <QuizScreen
                question={QUESTIONS[currentIndex]}
                index={currentIndex}
                total={QUESTIONS.length}
                selected={answers[currentIndex]}
                disabled={advancing}
                onAnswer={handleAnswer}
                onBack={goBack}
              />
            </div>
          )}
          {screen === 'identity' && (
            <div className="mx-auto max-w-2xl">
              <IdentityForm identity={identity} onSubmit={handleIdentitySubmit} onBack={goBack} />
            </div>
          )}
          {screen === 'result' && (
            <div className="mx-auto max-w-2xl">
              <ResultScreen result={result} identity={identity} onRestart={startQuiz} onHome={goHome} />
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-line/80 py-6">
        <p className="mx-auto max-w-5xl px-4 text-center text-xs text-muted sm:px-6 lg:px-8">
          BelajarPas · Hasil refleksi ringan, bukan tes psikologi. Identitas tidak disimpan atau dikirim.
        </p>
      </footer>
    </div>
  );
}
