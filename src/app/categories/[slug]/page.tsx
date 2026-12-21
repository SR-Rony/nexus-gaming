import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { GameGrid } from '@/components/games/GameGrid';

export async function generateStaticParams() {
  const genres = await prisma.genre.findMany({ select: { slug: true } }).catch(() => []);
  return genres.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const genre = await prisma.genre.findUnique({ where: { slug: params.slug } }).catch(() => null);
  if (!genre) return {};
  return { title: genre.name, description: `Browse all ${genre.name} games on NEXUS.` };
}

export default async function CategoryDetailPage({ params }: { params: { slug: string } }) {
  const genre = await prisma.genre.findUnique({ where: { slug: params.slug } }).catch(() => null);
  if (!genre) notFound();

  const games = await prisma.game
    .findMany({
      where: { genres: { some: { genre: { slug: params.slug } } } },
      orderBy: { releaseDate: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        coverImage: true,
        rating: true,
        status: true,
        genres: { select: { genre: { select: { name: true, slug: true } } } },
        platforms: { select: { platform: { select: { name: true, slug: true } } } },
      },
    })
    .catch(() => []);

  return (
    <div className="container-page pb-24 pt-32">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Category
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{genre.name}</h1>
      </div>
      <GameGrid games={games} />
    </div>
  );
}
