import Image from 'next/image';
import Link from 'next/link';
import { Star, ArrowUpRight } from 'lucide-react';
import type { Game, Genre, Platform } from '@prisma/client';

type FeaturedGameData = Game & {
  genres: { genre: Genre }[];
  platforms: { platform: Platform }[];
};

export function FeaturedGame({ game }: { game: FeaturedGameData }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-border"
    >
      <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
        <Image
          src={game.heroImage}
          alt={game.title}
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
          {game.genres.slice(0, 2).map(({ genre }) => (
            <span key={genre.id} className="rounded-full border border-border px-2.5 py-1">
              {genre.name}
            </span>
          ))}
          {game.rating > 0 && (
            <span className="flex items-center gap-1 rounded-full border border-border px-2.5 py-1">
              <Star className="h-3 w-3 fill-primary text-primary" /> {game.rating.toFixed(1)}
            </span>
          )}
        </div>
        <h3 className="max-w-2xl font-display text-3xl font-bold tracking-tight md:text-5xl">
          {game.title}
        </h3>
        <p className="max-w-lg text-sm text-muted md:text-base">{game.excerpt}</p>
        <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-primary">
          View game <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
