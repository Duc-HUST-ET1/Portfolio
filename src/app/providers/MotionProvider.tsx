import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'portfolio-motion-preference';
const MotionContext = createContext({
  enabled: false,
  reduced: false,
  toggle: () => {},
});

function readPaused() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'paused';
  } catch {
    return false;
  }
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(readPaused);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hidden, setHidden] = useState(() => document.hidden);
  const enabled = !paused && !reduced;

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreference = (event: MediaQueryListEvent) => setReduced(event.matches);
    const onVisibility = () => setHidden(document.hidden);
    const onKeyboard = (event: KeyboardEvent) => {
      if (!event.metaKey && !event.ctrlKey && !event.altKey) document.documentElement.dataset.input = 'keyboard';
    };
    const onPointer = () => { document.documentElement.dataset.input = 'pointer'; };
    document.documentElement.dataset.input = 'pointer';
    query.addEventListener('change', onPreference);
    document.addEventListener('visibilitychange', onVisibility);
    document.addEventListener('keydown', onKeyboard, true);
    document.addEventListener('pointerdown', onPointer, true);
    return () => {
      query.removeEventListener('change', onPreference);
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('keydown', onKeyboard, true);
      document.removeEventListener('pointerdown', onPointer, true);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = enabled && !hidden ? 'running' : 'paused';
  }, [enabled, hidden]);

  const value = useMemo(() => ({
    enabled,
    reduced,
    toggle: () => {
      if (reduced) return;
      setPaused(current => {
        const next = !current;
        try {
          if (next) localStorage.setItem(STORAGE_KEY, 'paused');
          else localStorage.removeItem(STORAGE_KEY);
        } catch {
          // The control still works for this view when storage is unavailable.
        }
        return next;
      });
    },
  }), [enabled, reduced]);

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
