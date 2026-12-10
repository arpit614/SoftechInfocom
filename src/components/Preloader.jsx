import { useEffect, useState } from 'react';

const KEY = 'si-intro-seen';
const MAX_MS = 5500; // safety net if the video stalls

const seen = () => {
  try {
    return !!sessionStorage.getItem(KEY);
  } catch {
    return true;
  }
};
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Animated logo intro. Plays once per browser session and can be skipped. */
export default function Preloader() {
  const [state, setState] = useState(() => (seen() || reducedMotion() ? 'gone' : 'playing'));

  const finish = () => {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
    setState((s) => (s === 'playing' ? 'leaving' : s));
  };

  useEffect(() => {
    if (state === 'playing') {
      document.body.style.overflow = 'hidden';
      const t = setTimeout(finish, MAX_MS);
      return () => clearTimeout(t);
    }
    document.body.style.overflow = '';
    if (state === 'leaving') {
      const t = setTimeout(() => setState('gone'), 500);
      return () => clearTimeout(t);
    }
  }, [state]);

  if (state === 'gone') return null;

  return (
    <div className="intro fixed inset-0 z-[100] flex items-center justify-center bg-white" data-leaving={state === 'leaving'}>
      <video
        className="w-[min(88vw,720px)]"
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/media/intro-poster.jpg"
        onEnded={finish}
        onError={finish}
      >
        <source src="/media/intro.mp4" type="video/mp4" />
        <source src="/media/intro.webm" type="video/webm" />
      </video>
      <button
        type="button"
        onClick={finish}
        className="absolute right-6 bottom-6 h-11 border border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
      >
        Skip intro
      </button>
    </div>
  );
}
