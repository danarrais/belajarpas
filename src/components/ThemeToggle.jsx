import { useState } from 'react';
import { MoonIcon, SunIcon } from './icons.jsx';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('bp-theme', next ? 'dark' : 'light');
    } catch {
      /* penyimpanan diblokir, tema tetap berlaku untuk sesi ini */
    }
    setDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
      className="grid size-11 shrink-0 place-items-center rounded-md text-ink transition-colors hover:bg-tint"
    >
      {dark ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
    </button>
  );
}
