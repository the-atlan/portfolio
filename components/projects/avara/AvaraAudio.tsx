'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const MUSIC = '/audio/avara/main.ogg';
const SFX = {
  click: '/audio/avara/click.wav',
} as const;
type SfxName = keyof typeof SFX;

type AudioApi = { soundOn: boolean; toggle: () => void; play: (name: SfxName) => void };
const AvaraAudioContext = createContext<AudioApi | null>(null);

export function useAvaraAudio() {
  const ctx = useContext(AvaraAudioContext);
  if (!ctx) throw new Error('useAvaraAudio must be used inside AvaraAudioProvider');
  return ctx;
}

export function AvaraAudioProvider({ children }: { children: React.ReactNode }) {
  const [soundOn, setSoundOn] = useState(false);
  const soundOnRef = useRef(false);
  const music = useRef<HTMLAudioElement | null>(null);
  const sfx = useRef<Partial<Record<SfxName, HTMLAudioElement>>>({});

  useEffect(() => {
    const m = new Audio(MUSIC);
    m.loop = true;
    m.volume = 0.35;
    music.current = m;

    (Object.keys(SFX) as SfxName[]).forEach((k) => {
      const a = new Audio(SFX[k]);
      a.preload = 'auto';
      a.volume = 0.6;
      sfx.current[k] = a;
    });

    try {
      if (localStorage.getItem('avara-sound') === '1') setSoundOn(true);
    } catch {}

    const onVisibility = () => {
      if (document.hidden) m.pause();
      else if (soundOnRef.current) m.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      m.pause();
      music.current = null;
    };
  }, []);

  useEffect(() => {
    soundOnRef.current = soundOn;
    const m = music.current;
    if (!m) return;

    if (!soundOn) {
      m.pause();
      return;
    }
    
    m.play().catch(() => {
      const start = () => {
        if (soundOnRef.current) m.play().catch(() => {});
      };
      window.addEventListener('pointerdown', start, { once: true });
      window.addEventListener('keydown', start, { once: true });
    });
  }, [soundOn]);

  const toggle = useCallback(() => {
    setSoundOn((v) => {
      try {
        localStorage.setItem('avara-sound', v ? '0' : '1');
      } catch {}
      return !v;
    });
  }, []);

  const play = useCallback((name: SfxName) => {
    if (!soundOnRef.current) return;
    const base = sfx.current[name];
    if (!base) return;

    const a = base.cloneNode() as HTMLAudioElement;
    a.volume = base.volume;
    a.play().catch(() => {});
  }, []);

  return (
    <AvaraAudioContext.Provider value={{ soundOn, toggle, play }}>
      {children}
    </AvaraAudioContext.Provider>
  );
}