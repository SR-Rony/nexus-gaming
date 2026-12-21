'use client';

import { useRef, useState } from 'react';
import { Play, Volume2, VolumeX, Maximize } from 'lucide-react';

export function VideoPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    if (!ref.current) return;
    if (playing) ref.current.pause();
    else ref.current.play();
    setPlaying(!playing);
  };

  const toggleMute = () => {
    if (!ref.current) return;
    ref.current.muted = !muted;
    setMuted(!muted);
  };

  const goFullscreen = () => ref.current?.requestFullscreen?.();

  return (
    <div className="group relative aspect-video overflow-hidden rounded-xl border border-border bg-black">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        playsInline
        preload="none"
        className="h-full w-full object-cover"
        onClick={togglePlay}
        aria-label={title}
      />
      {!playing && (
        <button
          onClick={togglePlay}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-background/20"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 shadow-glow transition hover:scale-105">
            <Play className="h-6 w-6 fill-primary-foreground text-primary-foreground" />
          </div>
        </button>
      )}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
        <button onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} className="text-white">
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
        <button onClick={goFullscreen} aria-label="Fullscreen" className="text-white">
          <Maximize className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
