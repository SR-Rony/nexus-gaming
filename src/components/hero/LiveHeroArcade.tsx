'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Shield, Sparkles, Trophy, X } from 'lucide-react';
import { useAudio } from '@/components/audio/AudioProvider';

type Target = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hp: number;
  kind: 'drone' | 'orb';
  pulse: number;
};

type Bolt = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
};

const BEST_SCORE_KEY = 'nexus-hero-best-score';

export function LiveHeroArcade({ onExit }: { onExit: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { playLaser, playHit, playClick } = useAudio();

  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [shield, setShield] = useState(100);
  const [bestScore, setBestScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_SCORE_KEY) || '0');
      if (Number.isFinite(saved)) setBestScore(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const restart = useCallback(() => {
    playClick();
    setScore(0);
    setCombo(1);
    setShield(100);
    setGameOver(false);
    setRunId((r) => r + 1);
  }, [playClick]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onExit]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    const player = { x: width * 0.5, y: height * 0.72, vx: 0, vy: 0 };
    const keys = new Set<string>();
    const pointer = { active: false, x: player.x, y: player.y, firing: false };

    let targets: Target[] = [];
    let bolts: Bolt[] = [];
    let particles: Particle[] = [];

    let localScore = 0;
    let localCombo = 1;
    let localShield = 100;
    let isOver = false;
    let lastFire = 0;
    let lastSpawn = 0;
    let rafId = 0;

    const spawnParticles = (x: number, y: number, color: string, count = 12) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.5 + Math.random() * 4.5;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          color,
        });
      }
    };

    const spawnTarget = () => {
      const isOrb = Math.random() < 0.25;
      const radius = isOrb ? 14 : 18 + Math.random() * 12;
      targets.push({
        x: 40 + Math.random() * Math.max(80, width - 80),
        y: -radius,
        vx: (Math.random() - 0.5) * 1.8,
        vy: isOrb ? 2.1 + Math.random() * 1.2 : 1.7 + Math.random() * 1.8 + Math.min(2, localScore / 800),
        radius,
        hp: isOrb ? 1 : radius > 25 ? 2 : 1,
        kind: isOrb ? 'orb' : 'drone',
        pulse: Math.random() * Math.PI * 2,
      });
    };

    const fireBolt = (now: number) => {
      if (now - lastFire < 140 || isOver) return;
      lastFire = now;
      bolts.push({ x: player.x, y: player.y - 20, vx: 0, vy: -11 });
      playLaser();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.active = true;
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onPointerDown = (e: PointerEvent) => {
      onPointerMove(e);
      pointer.firing = true;
      fireBolt(performance.now());
    };
    const onPointerUp = () => {
      pointer.firing = false;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      keys.add(e.key.toLowerCase());
      if (e.key === ' ') {
        e.preventDefault();
        fireBolt(performance.now());
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!isOver) {
        // Movement: keyboard or smooth pointer follow
        const speed = 6.5;
        let movedByKey = false;
        if (keys.has('arrowleft') || keys.has('a')) { player.x -= speed; movedByKey = true; }
        if (keys.has('arrowright') || keys.has('d')) { player.x += speed; movedByKey = true; }
        if (keys.has('arrowup') || keys.has('w')) { player.y -= speed; movedByKey = true; }
        if (keys.has('arrowdown') || keys.has('s')) { player.y += speed; movedByKey = true; }

        if (movedByKey) {
          pointer.active = false;
        } else if (pointer.active) {
          player.x += (pointer.x - player.x) * 0.22;
          player.y += (pointer.y - player.y) * 0.22;
        }

        player.x = Math.max(24, Math.min(width - 24, player.x));
        player.y = Math.max(90, Math.min(height - 32, player.y));

        if (pointer.firing || keys.has(' ')) {
          fireBolt(now);
        }

        if (now - lastSpawn > Math.max(380, 900 - localScore * 0.35)) {
          lastSpawn = now;
          spawnTarget();
        }
      }

      // Update bolts
      bolts = bolts.filter((b) => {
        b.x += b.vx;
        b.y += b.vy;
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#00f0ff';
        ctx.fillStyle = '#00f0ff';
        ctx.fillRect(b.x - 2, b.y - 10, 4, 18);
        ctx.restore();
        return b.y > -20;
      });

      // Update targets
      targets = targets.filter((t) => {
        t.x += t.vx;
        t.y += t.vy;
        t.pulse += 0.08;
        if (t.x < t.radius || t.x > width - t.radius) t.vx *= -1;

        // Draw target
        ctx.save();
        if (t.kind === 'orb') {
          ctx.shadowBlur = 18;
          ctx.shadowColor = '#00f0ff';
          ctx.strokeStyle = '#00f0ff';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.radius + Math.sin(t.pulse) * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(0, 240, 255, 0.25)';
          ctx.fill();
        } else {
          ctx.shadowBlur = 16;
          ctx.shadowColor = '#7c3aed';
          ctx.strokeStyle = '#a855f7';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 + t.pulse * 0.3;
            const px = t.x + Math.cos(a) * t.radius;
            const py = t.y + Math.sin(a) * t.radius;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = 'rgba(124, 58, 237, 0.28)';
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();

        // Check bolt collisions
        for (let i = bolts.length - 1; i >= 0; i--) {
          const b = bolts[i];
          const dx = b.x - t.x;
          const dy = b.y - t.y;
          if (dx * dx + dy * dy < (t.radius + 8) * (t.radius + 8)) {
            bolts.splice(i, 1);
            t.hp -= 1;
            if (t.hp <= 0) {
              const pts = (t.kind === 'orb' ? 150 : 100) * localCombo;
              localScore += pts;
              localCombo = Math.min(8, localCombo + 1);
              setScore(localScore);
              setCombo(localCombo);
              setBestScore((prev) => {
                const next = Math.max(prev, localScore);
                try { localStorage.setItem(BEST_SCORE_KEY, String(next)); } catch {}
                return next;
              });
              spawnParticles(t.x, t.y, t.kind === 'orb' ? '#00f0ff' : '#a855f7', 16);
              playHit();
              return false;
            }
          }
        }

        // Check player collision
        if (!isOver) {
          const pdx = player.x - t.x;
          const pdy = player.y - t.y;
          if (pdx * pdx + pdy * pdy < (t.radius + 16) * (t.radius + 16)) {
            if (t.kind === 'orb') {
              localScore += 200 * localCombo;
              localShield = Math.min(100, localShield + 10);
              setScore(localScore);
              setShield(localShield);
              spawnParticles(t.x, t.y, '#00f0ff', 14);
              playClick();
              return false;
            } else {
              localShield = Math.max(0, localShield - 25);
              localCombo = 1;
              setShield(localShield);
              setCombo(1);
              spawnParticles(player.x, player.y, '#ef4444', 20);
              playHit();
              if (localShield <= 0) {
                isOver = true;
                setGameOver(true);
              }
              return false;
            }
          }
        }

        return t.y < height + 40;
      });

      // Draw particles
      particles = particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;
        if (p.life <= 0) return false;
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      // Draw player cyber-ship
      if (!isOver) {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.shadowBlur = 18;
        ctx.shadowColor = '#00f0ff';
        ctx.strokeStyle = '#00f0ff';
        ctx.fillStyle = 'rgba(0, 240, 255, 0.22)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.lineTo(16, 14);
        ctx.lineTo(0, 7);
        ctx.lineTo(-16, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Thruster flame
        ctx.fillStyle = '#a855f7';
        ctx.beginPath();
        ctx.moveTo(-5, 11);
        ctx.lineTo(5, 11);
        ctx.lineTo(0, 20 + Math.random() * 8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [runId, playLaser, playHit, playClick]);

  return (
    <div className="absolute inset-0 z-20 select-none">
      <canvas
        ref={canvasRef}
        className="h-full w-full cursor-crosshair touch-none"
        aria-label="Live interactive mini-game canvas. Move with mouse or WASD/Arrows, click or press Space to fire, Escape to exit."
      />

      {/* Top Live Gaming HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-20 z-30 flex flex-wrap items-center justify-between gap-3 px-6 md:px-10">
        <div className="pointer-events-auto flex flex-wrap items-center gap-4 rounded-full glass px-5 py-2.5 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            SCORE <strong className="text-sm text-foreground">{score.toLocaleString()}</strong>
          </span>
          <span className="text-accent font-semibold">x{combo} COMBO</span>
          <span className="flex items-center gap-1.5 text-muted">
            <Shield className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span className="h-2 w-20 overflow-hidden rounded-full bg-surface-raised">
              <span
                className="block h-full bg-primary transition-all duration-150"
                style={{ width: `${shield}%` }}
              />
            </span>
          </span>
          <span className="hidden items-center gap-1 text-muted sm:flex">
            <Trophy className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            BEST {bestScore.toLocaleString()}
          </span>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="pointer-events-auto flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary/60 hover:text-primary"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Exit Live Play (Esc)
        </button>
      </div>

      {/* Controls hint */}
      {!gameOver && (
        <p className="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full glass px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
          Move: Mouse / WASD / Arrows · Fire: Click or Space
        </p>
      )}

      {/* Game Over Overlay */}
      {gameOver && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-background/65 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 rounded-2xl glass p-8 text-center shadow-glow">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Simulation Ended</p>
            <h2 className="font-display text-3xl font-bold">Final Score: {score.toLocaleString()}</h2>
            <p className="text-sm text-muted">Best Score: {bestScore.toLocaleString()}</p>
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={restart}
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:shadow-glow"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Play Again
              </button>
              <button
                type="button"
                onClick={onExit}
                className="rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-surface"
              >
                Return to Hero
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
