'use client';

import { useMemo, useRef, useState } from 'react';
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';

const LOCAL_GAMEPLAY_VIDEOS = [
  '/videos/gameplay-tactics.mp4',
  '/videos/gameplay-cyber.mp4',
  '/videos/hero-gaming.mp4',
];

function resolvePlayableSrc(src: string, title: string): string {
  // Replace unreachable/placeholder BigBuckBunny sample URLs with local gaming videos
  if (!src || src.includes('BigBuckBunny.mp4')) {
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      hash = (hash * 31 + title.charCodeAt(i)) | 0;
    }
    return LOCAL_GAMEPLAY_VIDEOS[Math.abs(hash) % LOCAL_GAMEPLAY_VIDEOS.length];
  }
  return src;
}

export function VideoPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const initialSrc = useMemo(() => resolvePlayableSrc(src, title), [src, title]);
  const [videoSrc, setVideoSrc] = useState(initialSrc);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {
        // Fallback to muted autoplay if browser blocks unmuted play
        video.muted = true;
        setMuted(true);
        video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = ref.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
  };

  const goFullscreen = () => ref.current?.requestFullscreen?.();

  const handleError = () => {
    const fallback = LOCAL_GAMEPLAY_VIDEOS[0];
    if (videoSrc !== fallback) {
      setVideoSrc(fallback);
    }
  };

  return (
    <div className="group relative aspect-video overflow-hidden rounded-xl border border-border bg-black">
      <video
        ref={ref}
        src={videoSrc}
        poster={poster}
        muted={muted}
        playsInline
        loop
        preload="metadata"
        controls
        className="h-full w-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={handleError}
        aria-label={title}
      />
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-background/25 transition hover:bg-background/15"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 shadow-glow transition hover:scale-105">
            <Play className="h-6 w-6 fill-primary-foreground text-primary-foreground" aria-hidden="true" />
          </div>
        </button>
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause' : 'Play'}
          className="pointer-events-auto rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-black/75"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-black/75"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={goFullscreen}
            aria-label="Fullscreen"
            className="rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-black/75"
          >
            <Maximize className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
