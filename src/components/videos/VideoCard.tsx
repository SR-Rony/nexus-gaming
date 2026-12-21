import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { formatDuration } from '@/lib/utils';
import type { VideoWithCategory } from '@/types';

export function VideoCard({ video }: { video: VideoWithCategory }) {
  return (
    <Link href={`/videos/${video.slug}`} className="group flex flex-col gap-3">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border">
        <Image
          src={video.poster}
          alt={video.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-background/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 shadow-glow-sm">
            <Play className="h-5 w-5 fill-primary-foreground text-primary-foreground" />
          </div>
        </div>
        <span className="absolute bottom-2 right-2 rounded bg-background/80 px-1.5 py-0.5 text-xs font-medium backdrop-blur-sm">
          {formatDuration(video.duration)}
        </span>
      </div>
      <div>
        <h3 className="line-clamp-2 font-display text-sm font-semibold leading-snug transition group-hover:text-primary">
          {video.title}
        </h3>
        <p className="mt-1 text-xs text-muted">
          {video.category?.name} · {video.views.toLocaleString()} views
        </p>
      </div>
    </Link>
  );
}
