'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown, Gamepad2, Pause, Play } from 'lucide-react';
import { useAudio } from '@/components/audio/AudioProvider';

const LiveHeroArcade = dynamic(
  () => import('@/components/hero/LiveHeroArcade').then((m) => m.LiveHeroArcade),
  { ssr: false, loading: () => null }
);

export function GamingHero({
  title,
  tagline,
  description,
  heroImage,
  primaryHref,
  secondaryHref,
}: {
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  primaryHref: string;
  secondaryHref: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [livePlay, setLivePlay] = useState(false);
  const { playClick, playHover } = useAudio();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const translateX = useTransform(springX, [-1, 1], [-10, 10]);
  const translateY = useTransform(springY, [-1, 1], [-10, 10]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVideoPlaying(false);
      videoRef.current?.pause();
      return;
    }

    const onMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    playClick();
    if (video.paused) {
      video.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      video.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <section className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-background">
      {/* LCP Hero Poster Image (discovered immediately by browser preload scanner) + Live Gaming Animation Video */}
      <motion.div
        style={{ x: translateX, y: translateY }}
        className="absolute inset-0 -m-4 scale-105"
      >
        <img
          src={heroImage}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover opacity-40"
        />
        <video
          ref={videoRef}
          width={1280}
          height={720}
          poster={heroImage}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          role="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-85 mix-blend-screen"
        >
          <source src="/videos/hero-gaming.webm" type="video/webm" />
          <source src="/videos/hero-gaming.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Gradient overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent" />
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Live Interactive Mini-Game Mode */}
      {livePlay && <LiveHeroArcade onExit={() => setLivePlay(false)} />}

      {/* Hero Content */}
      {!livePlay && (
        <div className="container-page relative z-10 pb-24 pt-40 md:pb-32">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-primary"
            >
              {tagline}
            </motion.p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" aria-hidden="true" />
              Live Engine
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base text-muted md:text-lg"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => {
                playClick();
                setLivePlay(true);
              }}
              onMouseEnter={playHover}
              className="group flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:shadow-glow"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              Live Play
            </button>
            <Link
              href={primaryHref}
              onMouseEnter={playHover}
              className="group flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/20"
            >
              <Play className="h-4 w-4 fill-current text-primary" aria-hidden="true" />
              Play Now
            </Link>
            <Link
              href={secondaryHref}
              onMouseEnter={playHover}
              className="rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-surface"
            >
              Explore Games
            </Link>
            <button
              type="button"
              onClick={toggleVideo}
              aria-pressed={!videoPlaying}
              aria-label={videoPlaying ? 'Pause background animation video' : 'Play background animation video'}
              className="flex items-center gap-2 rounded-full glass px-4 py-3.5 text-xs font-medium text-muted transition hover:text-foreground"
            >
              {videoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Pause Video
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Play Video
                </>
              )}
            </button>
          </motion.div>
        </div>
      )}

      {!livePlay && (
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted"
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      )}
    </section>
  );
}
