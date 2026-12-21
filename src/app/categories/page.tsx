import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { cachedQuery } from '@/lib/cache';

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse games by genre across the NEXUS library.',
};

export default async function CategoriesPage() {
  const genres = await cachedQuery('categories-page', () =>
    prisma.genre.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { games: true } } },
    })
  ).catch(() => []);

  return (
    <div className="container-page pb-24 pt-32">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Browse
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Categories</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {genres.map((g) => (
          <Link
            key={g.id}
            href={`/categories/${g.slug}`}
            className="group rounded-xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow-sm"
          >
            <h2 className="font-display text-lg font-semibold transition group-hover:text-primary">
              {g.name}
            </h2>
            <p className="mt-1 text-xs text-muted">{g._count.games} games</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
