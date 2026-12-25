import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { playSound, ensureAudio, suspendAudio } from './soundEngine.js';

const SoundContext = createContext(null);

const STORAGE_KEY = 'mlsb:sound';

function readInitialPreference() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved !== 'off';
  } catch {
    return true;
  }
}

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(readInitialPreference);
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  // Pause audio when the page goes to the background; it resumes on the next tap.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) suspendAudio();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const play = useCallback((name) => {
    if (!enabledRef.current) return;
    playSound(name);
  }, []);

  const unlock = useCallback(() => {
    if (enabledRef.current) ensureAudio();
  }, []);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
    } catch {
      // Private browsing or storage disabled: sound still works for this visit.
    }
    if (next) {
      ensureAudio();
      playSound('chime');
    } else {
      suspendAudio();
    }
  }, []);

  const value = useMemo(
    () => ({ enabled, play, unlock, toggle }),
    [enabled, play, unlock, toggle],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSound must be used inside a SoundProvider');
  return context;
}
