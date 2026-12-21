import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/utils';
import { NewsCard } from '@/components/news/NewsCard';

export async function generateStaticParams() {
  const articles = await prisma.newsArticle.findMany({ select: { slug: true } }).catch(() => []);
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await prisma.newsArticle
    .findUnique({ where: { slug: params.slug } })
    .catch(() => null);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { images: [article.coverImage], type: 'article' },
  };
}

export default async function NewsArticlePage({ params }: { params: { slug: string } }) {
  const article = await prisma.newsArticle
    .findUnique({ where: { slug: params.slug }, include: { category: true } })
    .catch(() => null);

  if (!article) notFound();

  const related = await prisma.newsArticle
    .findMany({
      where: { id: { not: article.id }, categoryId: article.categoryId },
      take: 3,
      include: { category: true },
    })
    .catch(() => []);

  return (
    <article className="pb-24 pt-32">
      <div className="container-page max-w-3xl">
        {article.category && (
          <span className="mb-4 inline-block rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {article.category.name}
          </span>
        )}
        <h1 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          By {article.author} · {formatDate(article.publishedAt)}
        </p>

        <div className="relative my-10 aspect-video overflow-hidden rounded-xl border border-border">
          <Image src={article.coverImage} alt={article.title} fill sizes="768px" className="object-cover" priority />
        </div>

        <div className="prose prose-invert max-w-none text-base leading-relaxed text-muted">
          <p>{article.content}</p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="container-page mt-20 max-w-5xl">
          <h2 className="mb-6 font-display text-xl font-bold">Related Stories</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
