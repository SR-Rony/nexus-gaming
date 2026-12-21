import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { cachedQuery } from '@/lib/cache';
import { NewsCard } from '@/components/news/NewsCard';
import { SectionHeading } from '@/components/shared/SectionHeading';

export const metadata: Metadata = {
  title: 'News',
  description: 'The latest announcements, reviews, and updates from across the gaming world.',
};

export default async function NewsPage() {
  const articles = await cachedQuery('news-page', () =>
    prisma.newsArticle.findMany({ orderBy: { publishedAt: 'desc' }, include: { category: true } })
  ).catch(() => []);

  const [featured, ...rest] = articles;

  return (
    <div className="container-page pb-24 pt-32">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Newsroom
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Gaming News</h1>
      </div>

      {featured && (
        <div className="mb-12">
          <NewsCard article={featured} />
        </div>
      )}

      {rest.length > 0 && (
        <>
          <SectionHeading title="More Stories" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
