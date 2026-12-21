import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { cachedQuery } from '@/lib/cache';
import { GameGrid } from '@/components/games/GameGrid';
import { cn } from '@/lib/utils';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Games',
  description: 'Browse every game on NEXUS — trending titles, new releases, and upcoming drops.',
};

const gameCardSelect = {
  id: true,
  title: true,
  slug: true,
  coverImage: true,
  rating: true,
  status: true,
  genres: { select: { genre: { select: { name: true, slug: true } } } },
  platforms: { select: { platform: { select: { name: true, slug: true } } } },
} as const;

export default async function GamesPage({
  searchParams,
}: {
  searchParams: { genre?: string; sort?: string };
}) {
  const cacheKey = `games:${searchParams.genre ?? 'all'}:${searchParams.sort ?? 'latest'}`;
  const [genres, games] = await cachedQuery(cacheKey, () =>
    Promise.all([
      prisma.genre.findMany({ orderBy: { name: 'asc' } }),
      prisma.game.findMany({
        where: searchParams.genre
          ? { genres: { some: { genre: { slug: searchParams.genre } } } }
          : undefined,
        orderBy:
          searchParams.sort === 'trending'
            ? { trending: 'desc' }
            : searchParams.sort === 'rating'
            ? { rating: 'desc' }
            : { releaseDate: 'desc' },
        select: gameCardSelect,
      }),
    ])
  ).catch(() => [[], []]);

  return (
    <div className="container-page pb-24 pt-32">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Library
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">All Games</h1>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/games"
          className={cn(
            'rounded-full border px-4 py-2 text-sm font-medium transition',
            !searchParams.genre
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border text-muted hover:text-foreground'
          )}
        >
          All
        </Link>
        {genres.map((g) => (
          <Link
            key={g.id}
            href={`/games?genre=${g.slug}`}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition',
              searchParams.genre === g.slug
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border text-muted hover:text-foreground'
            )}
          >
            {g.name}
          </Link>
        ))}
      </div>

      <GameGrid games={games} />
    </div>
  );
}
