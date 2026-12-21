import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { cachedQuery } from '@/lib/cache';
import { VideoCard } from '@/components/videos/VideoCard';

export const metadata: Metadata = {
  title: 'Videos',
  description: 'Trailers, gameplay showcases, and developer diaries from across the NEXUS library.',
};

export default async function VideosPage() {
  const videos = await cachedQuery('videos-page', () =>
    prisma.video.findMany({ orderBy: { publishedAt: 'desc' }, include: { category: true } })
  ).catch(() => []);

  return (
    <div className="container-page pb-24 pt-32">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Watch
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Videos</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {videos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  );
}
