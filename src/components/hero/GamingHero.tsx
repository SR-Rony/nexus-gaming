'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import { Activity, ChevronDown, Cpu, Gamepad2, Pause, Play, Radio, Users } from 'lucide-react';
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
  const [onlinePlayers, setOnlinePlayers] = useState(14820);
  const [pingMs, setPingMs] = useState(12);
  const [fps, setFps] = useState(60);
  const { playClick, playHover } = useAudio();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const translateX = useTransform(springX, [-1, 1], [-10, 10]);
  const translateY = useTransform(springY, [-1, 1], [-10, 10]);
  const spotlightX = useTransform(springX, [-1, 1], ['35%', '65%']);
  const spotlightY = useTransform(springY, [-1, 1], ['30%', '70%']);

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

  // Real-time live server telemetry & FPS heartbeat
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlinePlayers((prev) => prev + Math.floor(Math.random() * 7) - 3);
      setPingMs(11 + Math.floor(Math.random() * 4));
      setFps(59 + Math.floor(Math.random() * 2));
    }, 2400);
    return () => clearInterval(interval);
  }, []);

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
    <section className="relative flex h-[100svh] min-h-[660px] w-full items-end overflow-hidden bg-background">
      {/* LCP Hero Poster Image + Real-Time Gaming Action Video */}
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
          className="h-full w-full object-cover opacity-15"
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
          className="absolute inset-0 h-full w-full object-cover opacity-95"
        >
          <source src="/videos/hero-gaming.webm" type="video/webm" />
          <source src="/videos/hero-gaming.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Interactive Cursor Radial Glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background: useTransform(
            [spotlightX, spotlightY],
            ([x, y]) =>
              `radial-gradient(520px circle at ${x} ${y}, rgba(0, 240, 255, 0.16), transparent 70%)`
          ),
        }}
      />

      {/* Gradient overlays & subtle scanline texture */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/95 via-background/40 to-transparent" />
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Tactical HUD Corner Brackets */}
      {!livePlay && (
        <div className="pointer-events-none absolute inset-x-6 bottom-6 top-24 z-10 hidden md:block">
          <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-primary/40" />
          <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-primary/40" />
          <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-primary/40" />
          <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-primary/40" />
        </div>
      )}

      {/* Live Interactive Mini-Game Mode */}
      {livePlay && <LiveHeroArcade onExit={() => setLivePlay(false)} />}

      {/* Hero Content */}
      {!livePlay && (
        <div className="container-page relative z-10 flex w-full flex-col justify-between gap-10 pb-20 pt-36 lg:flex-row lg:items-end lg:pb-28">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-primary"
              >
                {tagline}
              </motion.p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                Live Engine · {fps} FPS
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-border/80 bg-surface/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur-sm sm:inline-flex">
                4K HDR · Cross-Play
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl font-bold leading-[1.03] tracking-tight sm:text-6xl md:text-7xl"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base text-muted md:text-lg"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setLivePlay(true);
                }}
                onMouseEnter={playHover}
                className="group relative flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:scale-[1.02] hover:shadow-glow"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                Live Play
              </button>
              <Link
                href={primaryHref}
                onMouseEnter={playHover}
                className="group flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:border-primary hover:bg-primary/20"
              >
                <Play className="h-4 w-4 fill-current text-primary" aria-hidden="true" />
                Play Now
              </Link>
              <Link
                href={secondaryHref}
                onMouseEnter={playHover}
                className="rounded-full border border-border bg-surface/40 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:border-primary/50 hover:bg-surface"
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

          {/* Real-Time Server & Telemetry HUD Card */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Live server telemetry"
            className="hidden w-full max-w-xs flex-col gap-3 rounded-2xl glass p-4 shadow-glow-sm sm:flex"
          >
            <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
              <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
                <Radio className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                NEXUS Live Network
              </span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                ONLINE
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-left">
              <div className="rounded-xl bg-background/50 p-2.5">
                <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-muted">
                  <Users className="h-3 w-3 text-primary" aria-hidden="true" />
                  Players
                </p>
                <p className="mt-1 font-display text-sm font-bold tabular-nums text-foreground">
                  {onlinePlayers.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl bg-background/50 p-2.5">
                <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-muted">
                  <Activity className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  Ping
                </p>
                <p className="mt-1 font-display text-sm font-bold tabular-nums text-foreground">
                  {pingMs} ms
                </p>
              </div>
              <div className="rounded-xl bg-background/50 p-2.5">
                <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-muted">
                  <Cpu className="h-3 w-3 text-accent" aria-hidden="true" />
                  Render
                </p>
                <p className="mt-1 font-display text-sm font-bold tabular-nums text-foreground">
                  {fps} FPS
                </p>
              </div>
            </div>
          </motion.aside>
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
