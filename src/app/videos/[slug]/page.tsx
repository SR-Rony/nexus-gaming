import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { VideoPlayer } from '@/components/videos/VideoPlayer';
import { VideoCard } from '@/components/videos/VideoCard';

export async function generateStaticParams() {
  const videos = await prisma.video.findMany({ select: { slug: true } }).catch(() => []);
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const video = await prisma.video.findUnique({ where: { slug: params.slug } }).catch(() => null);
  if (!video) return {};
  return { title: video.title, description: video.description, openGraph: { images: [video.poster] } };
}

export default async function VideoDetailPage({ params }: { params: { slug: string } }) {
  const video = await prisma.video
    .findUnique({ where: { slug: params.slug }, include: { category: true } })
    .catch(() => null);

  if (!video) notFound();

  const related = await prisma.video
    .findMany({ where: { id: { not: video.id } }, take: 4, include: { category: true } })
    .catch(() => []);

  return (
    <div className="container-page pb-24 pt-32">
      <div className="mx-auto max-w-4xl">
        <VideoPlayer src={video.url} poster={video.poster} title={video.title} />
        <h1 className="mt-6 font-display text-2xl font-bold md:text-3xl">{video.title}</h1>
        <p className="mt-2 text-sm text-muted">
          {video.category?.name} · {video.views.toLocaleString()} views
        </p>
        <p className="mt-4 text-muted">{video.description}</p>
      </div>

      {related.length > 0 && (
        <div className="mx-auto mt-16 max-w-6xl">
          <h2 className="mb-6 font-display text-xl font-bold">More Videos</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
