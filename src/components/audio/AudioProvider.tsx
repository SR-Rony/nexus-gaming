'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Volume2, VolumeX } from 'lucide-react';

type AudioContextValue = {
  muted: boolean;
  toggleMute: () => void;
  playHover: () => void;
  playClick: () => void;
};

const AudioCtx = createContext<AudioContextValue | null>(null);

const STORAGE_KEY = 'nexus-audio-muted';

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(true);
  const [needsUnlock, setNeedsUnlock] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const ambientRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setHydrated(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) setMuted(saved === 'true');
    } catch {
      /* private mode / storage unavailable — default to muted */
    }
  }, []);

  useEffect(() => {
    const audio = new Audio('/audio/ambient-loop.mp3');
    audio.loop = true;
    audio.volume = 0.25;
    ambientRef.current = audio;

    // Attempt autoplay; browsers will usually block this without interaction.
    audio.muted = true;
    audio
      .play()
      .then(() => setNeedsUnlock(false))
      .catch(() => setNeedsUnlock(true));

    return () => {
      audio.pause();
    };
  }, []);

  useEffect(() => {
    if (!ambientRef.current) return;
    ambientRef.current.muted = muted;
    if (!muted) ambientRef.current.play().catch(() => setNeedsUnlock(true));
    try {
      localStorage.setItem(STORAGE_KEY, String(muted));
    } catch {
      /* ignore */
    }
  }, [muted]);

  const toggleMute = useCallback(() => {
    setNeedsUnlock(false);
    setMuted((m) => !m);
  }, []);

  const playSfx = useCallback(
    (src: string, volume: number) => {
      if (muted) return;
      const sfx = new Audio(src);
      sfx.volume = volume;
      sfx.play().catch(() => {});
    },
    [muted]
  );

  const playHover = useCallback(() => playSfx('/audio/ui-hover.mp3', 0.15), [playSfx]);
  const playClick = useCallback(() => playSfx('/audio/ui-click.mp3', 0.25), [playSfx]);

  return (
    <AudioCtx.Provider value={{ muted, toggleMute, playHover, playClick }}>
      {children}
      {hydrated && needsUnlock && muted && (
        <button
          onClick={() => setMuted(false)}
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium text-foreground shadow-glow-sm transition hover:shadow-glow animate-pulse-glow"
        >
          <Volume2 className="h-4 w-4 text-primary" aria-hidden />
          Enable Sound
        </button>
      )}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}

export function GlobalSoundControl({ className }: { className?: string }) {
  const { muted, toggleMute } = useAudio();
  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? 'Unmute sound' : 'Mute sound'}
      aria-pressed={!muted}
      className={className ?? 'text-muted transition hover:text-foreground'}
    >
      {muted ? <VolumeX className="h-[18px] w-[18px]" /> : <Volume2 className="h-[18px] w-[18px]" />}
    </button>
  );
}
