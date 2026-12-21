import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/utils';

export default async function AdminNewsPage() {
  const articles = await prisma.newsArticle
    .findMany({ orderBy: { publishedAt: 'desc' }, take: 50, include: { category: true } })
    .catch(() => []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">News</h1>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          + New Article
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Author</th>
              <th className="p-4">Published</th>
              <th className="p-4">Featured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {articles.map((a) => (
              <tr key={a.id} className="transition hover:bg-surface">
                <td className="p-4 font-medium">{a.title}</td>
                <td className="p-4 text-muted">{a.category?.name ?? '—'}</td>
                <td className="p-4 text-muted">{a.author}</td>
                <td className="p-4 text-muted">{formatDate(a.publishedAt)}</td>
                <td className="p-4">{a.featured ? '✓' : ''}</td>
              </tr>
            ))}
            {articles.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-muted">
                  No articles yet — run <code>npm run db:seed</code>.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
