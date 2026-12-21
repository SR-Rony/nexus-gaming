'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { useAudio } from '@/components/audio/AudioProvider';
import type { GameCardData } from '@/types';

export function GameCard({ game }: { game: GameCardData }) {
  const { playHover } = useAudio();

  return (
    <Link
      href={`/games/${game.slug}`}
      onMouseEnter={playHover}
      className="group relative block overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow-sm"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={game.coverImage}
          alt={game.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

        {game.status === 'UPCOMING' && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Upcoming
          </span>
        )}
        {game.rating > 0 && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/80 px-2 py-1 text-xs font-semibold backdrop-blur-sm">
            <Star className="h-3 w-3 fill-primary text-primary" />
            {game.rating.toFixed(1)}
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="truncate font-display text-sm font-semibold transition-colors duration-300 group-hover:text-primary">
          {game.title}
        </h3>
        <p className="mt-1 truncate text-xs text-muted">
          {game.genres.map((g) => g.genre.name).join(' · ')}
        </p>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-transparent transition group-hover:ring-primary/30" />
    </Link>
  );
}
