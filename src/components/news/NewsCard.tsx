import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import type { NewsArticleWithRelations } from '@/types';

export function NewsCard({ article }: { article: NewsArticleWithRelations }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:border-primary/40"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {article.category && (
          <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur-sm">
            {article.category.name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 text-xs text-muted">
          {formatDate(article.publishedAt)} · {article.author}
        </p>
        <h3 className="font-display text-lg font-semibold leading-snug transition group-hover:text-primary">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{article.excerpt}</p>
      </div>
    </Link>
  );
}
