import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, Calendar, Building2, Boxes } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/utils';
import { GameGallery } from '@/components/games/GameGallery';
import { VideoPlayer } from '@/components/videos/VideoPlayer';
import { GameGrid } from '@/components/games/GameGrid';
import { SectionHeading } from '@/components/shared/SectionHeading';

export async function generateStaticParams() {
  const games = await prisma.game.findMany({ select: { slug: true } }).catch(() => []);
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const game = await prisma.game.findUnique({ where: { slug: params.slug } }).catch(() => null);
  if (!game) return {};
  return {
    title: game.title,
    description: game.excerpt,
    openGraph: { images: [game.heroImage] },
  };
}

export default async function GameDetailPage({ params }: { params: { slug: string } }) {
  const game = await prisma.game
    .findUnique({
      where: { slug: params.slug },
      include: {
        genres: { include: { genre: true } },
        platforms: { include: { platform: true } },
        images: { orderBy: { order: 'asc' } },
        videos: { orderBy: { order: 'asc' } },
        features: true,
        requirements: true,
      },
    })
    .catch(() => null);

  if (!game) notFound();

  const related = await prisma.game
    .findMany({
      where: {
        id: { not: game.id },
        genres: { some: { genreId: { in: game.genres.map((g) => g.genreId) } } },
      },
      take: 5,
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

  const minReq = game.requirements.find((r) => r.tier === 'minimum');
  const recReq = game.requirements.find((r) => r.tier === 'recommended');

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden">
        <Image src={game.heroImage} alt={game.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10" />
        <div className="container-page relative z-10 pb-14">
          <div className="mb-3 flex flex-wrap gap-2">
            {game.genres.map(({ genre }) => (
              <span key={genre.id} className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                {genre.name}
              </span>
            ))}
          </div>
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight md:text-6xl">
            {game.title}
          </h1>
          <p className="mt-4 max-w-xl text-muted">{game.excerpt}</p>
        </div>
      </section>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          {game.videos[0] && (
            <VideoPlayer src={game.videos[0].url} poster={game.videos[0].poster} title={game.title} />
          )}

          <div>
            <h2 className="mb-4 font-display text-xl font-bold">Overview</h2>
            <p className="leading-relaxed text-muted">{game.description}</p>
          </div>

          {game.images.length > 0 && (
            <div>
              <h2 className="mb-4 font-display text-xl font-bold">Screenshots</h2>
              <GameGallery images={game.images} />
            </div>
          )}

          {(minReq || recReq) && (
            <div>
              <h2 className="mb-4 font-display text-xl font-bold">System Requirements</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {[minReq, recReq].filter(Boolean).map((req) => (
                  <div key={req!.tier} className="rounded-xl border border-border bg-surface p-5">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
                      {req!.tier}
                    </h3>
                    <dl className="space-y-2 text-sm">
                      {[
                        ['OS', req!.os],
                        ['CPU', req!.cpu],
                        ['GPU', req!.gpu],
                        ['RAM', req!.ram],
                        ['Storage', req!.storage],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between gap-4">
                          <dt className="text-muted">{label}</dt>
                          <dd className="text-right">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            <dl className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Star className="h-4 w-4 text-primary" />
                <div>
                  <dt className="text-xs text-muted">Rating</dt>
                  <dd className="font-semibold">{game.rating > 0 ? game.rating.toFixed(1) : 'TBD'} / 10</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-primary" />
                <div>
                  <dt className="text-xs text-muted">Release Date</dt>
                  <dd className="font-semibold">{formatDate(game.releaseDate)}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-primary" />
                <div>
                  <dt className="text-xs text-muted">Developer</dt>
                  <dd className="font-semibold">{game.developer}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Boxes className="h-4 w-4 text-primary" />
                <div>
                  <dt className="text-xs text-muted">Publisher</dt>
                  <dd className="font-semibold">{game.publisher}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 border-t border-border pt-6">
              <p className="mb-2 text-xs text-muted">Platforms</p>
              <div className="flex flex-wrap gap-2">
                {game.platforms.map(({ platform }) => (
                  <span key={platform.id} className="rounded-full bg-background px-3 py-1 text-xs font-medium">
                    {platform.name}
                  </span>
                ))}
              </div>
            </div>

            {game.features.length > 0 && (
              <div className="mt-6 border-t border-border pt-6">
                <p className="mb-2 text-xs text-muted">Features</p>
                <ul className="space-y-1.5 text-sm text-muted">
                  {game.features.map((f) => (
                    <li key={f.id} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-primary" /> {f.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:shadow-glow">
            Add to Wishlist
          </button>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-page pb-24">
          <SectionHeading title="You May Also Like" />
          <GameGrid games={related} />
        </section>
      )}
    </div>
  );
}
