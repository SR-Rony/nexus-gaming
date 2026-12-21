import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { cachedQuery } from '@/lib/cache';
import { GamingHero } from '@/components/hero/GamingHero';
import { FeaturedGame } from '@/components/games/FeaturedGame';
import { GameGrid } from '@/components/games/GameGrid';
import { NewsCard } from '@/components/news/NewsCard';
import { VideoCard } from '@/components/videos/VideoCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { siteConfig } from '@/config/site';

export const revalidate = 60;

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

export default async function HomePage() {
  const [hero, trending, latest, upcoming, news, videos] = await cachedQuery(
    'home-page-data',
    () =>
      Promise.all([
        prisma.game.findFirst({
          where: { featured: true },
          orderBy: { releaseDate: 'desc' },
          include: { genres: { include: { genre: true } }, platforms: { include: { platform: true } } },
        }),
        prisma.game.findMany({
          where: { trending: true },
          take: 10,
          select: gameCardSelect,
        }),
        prisma.game.findMany({
          where: { status: 'RELEASED' },
          orderBy: { releaseDate: 'desc' },
          take: 10,
          select: gameCardSelect,
        }),
        prisma.game.findFirst({
          where: { status: 'UPCOMING' },
          orderBy: { releaseDate: 'asc' },
          include: { genres: { include: { genre: true } }, platforms: { include: { platform: true } } },
        }),
        prisma.newsArticle.findMany({
          orderBy: { publishedAt: 'desc' },
          take: 3,
          include: { category: true },
        }),
        prisma.video.findMany({
          orderBy: { publishedAt: 'desc' },
          take: 4,
          include: { category: true },
        }),
      ])
  ).catch(() => [null, [], [], null, [], []] as const);

  if (!hero) {
    return (
      <div className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-4 pt-32 text-center">
        <h1 className="font-display text-3xl font-bold">Database not connected yet</h1>
        <p className="max-w-md text-muted">
          Run <code className="rounded bg-surface px-1.5 py-0.5 text-primary">npm run db:push</code>{' '}
          then <code className="rounded bg-surface px-1.5 py-0.5 text-primary">npm run db:seed</code>{' '}
          to populate {siteConfig.name} with sample games, news, and videos.
        </p>
      </div>
    );
  }

  return (
    <>
      <GamingHero
        title={hero.title}
        tagline={siteConfig.tagline.toUpperCase()}
        description={hero.excerpt}
        heroImage={hero.heroImage}
        primaryHref={`/games/${hero.slug}`}
        secondaryHref="/games"
      />

      <section className="container-page py-20 below-fold-section">
        <SectionHeading eyebrow="Right Now" title="Trending Games" href="/games?sort=trending" />
        <GameGrid games={trending} />
      </section>

      {upcoming && (
        <section className="container-page pb-20 below-fold-section">
          <SectionHeading eyebrow="Coming Soon" title="Anticipated Release" />
          <FeaturedGame
            game={{
              ...upcoming,
              genres: (upcoming as any).genres,
              platforms: (upcoming as any).platforms,
            }}
          />
        </section>
      )}

      <section className="container-page pb-20 below-fold-section">
        <SectionHeading eyebrow="Fresh Off the Press" title="Latest Releases" href="/games" />
        <GameGrid games={latest} />
      </section>

      {videos.length > 0 && (
        <section className="border-t border-border bg-background-soft py-20 below-fold-section">
          <div className="container-page">
            <SectionHeading eyebrow="Watch" title="Featured Videos" href="/videos" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {videos.map((v) => (
                <VideoCard key={v.id} video={v} />
              ))}
            </div>
          </div>
        </section>
      )}

      {news.length > 0 && (
        <section className="container-page py-20 below-fold-section">
          <SectionHeading eyebrow="Stay Informed" title="Gaming News" href="/news" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {news.map((n) => (
              <NewsCard key={n.id} article={n} />
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-border">
        <div className="container-page flex flex-col items-center gap-6 py-24 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight md:text-5xl">
            Join the {siteConfig.name} Community
          </h2>
          <p className="max-w-md text-muted">
            Get new release alerts, exclusive trailers, and community events straight to your inbox.
          </p>
          <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-full border border-border bg-surface px-5 py-3 text-sm outline-none transition focus:border-primary/60"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:shadow-glow"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
