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
  playLaser: () => void;
  playHit: () => void;
};

const AudioCtx = createContext<AudioContextValue | null>(null);

const STORAGE_KEY = 'nexus-audio-muted';

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const ambientRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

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
    audio.volume = 0.45;
    audio.preload = 'auto';
    ambientRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(muted));
    } catch {
      /* ignore */
    }

    const audio = ambientRef.current;
    if (!audio) return;

    audio.muted = muted;
    if (muted) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        /* browser blocked autoplay until next user gesture */
      });
    }
  }, [muted]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      const audio = ambientRef.current;
      if (audio) {
        audio.muted = next;
        if (!next) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      }
      return next;
    });
  }, []);

  const playSfxFile = useCallback(
    (src: string, volume: number) => {
      if (muted) return;
      const sfx = new Audio(src);
      sfx.volume = volume;
      sfx.play().catch(() => {});
    },
    [muted]
  );

  const playTone = useCallback(
    (freq: number, endFreq: number, duration: number, type: OscillatorType, gainVal: number) => {
      if (muted || typeof window === 'undefined') return;
      if (!audioCtxRef.current) {
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (Ctx) audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    },
    [muted]
  );

  const playHover = useCallback(() => playSfxFile('/audio/ui-hover.mp3', 0.25), [playSfxFile]);
  const playClick = useCallback(() => playSfxFile('/audio/ui-click.mp3', 0.35), [playSfxFile]);
  const playLaser = useCallback(() => playTone(880, 220, 0.12, 'sawtooth', 0.08), [playTone]);
  const playHit = useCallback(() => playTone(180, 55, 0.18, 'square', 0.1), [playTone]);

  return (
    <AudioCtx.Provider value={{ muted, toggleMute, playHover, playClick, playLaser, playHit }}>
      {children}
      {hydrated && muted && (
        <button
          type="button"
          onClick={toggleMute}
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium text-foreground shadow-glow-sm transition hover:shadow-glow animate-pulse-glow"
        >
          <Volume2 className="h-4 w-4 text-primary" aria-hidden="true" />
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
      type="button"
      onClick={toggleMute}
      aria-label={muted ? 'Unmute sound' : 'Mute sound'}
      aria-pressed={!muted}
      title={muted ? 'Enable Background Gaming Audio' : 'Mute Background Gaming Audio'}
      className={
        className ??
        (muted
          ? 'text-muted transition hover:text-foreground'
          : 'text-primary transition hover:text-primary/80')
      }
    >
      {muted ? <VolumeX className="h-[18px] w-[18px]" /> : <Volume2 className="h-[18px] w-[18px]" />}
    </button>
  );
}
