import { prisma } from '@/lib/prisma';
import { formatDuration } from '@/lib/utils';

export default async function AdminVideosPage() {
  const videos = await prisma.video
    .findMany({ orderBy: { publishedAt: 'desc' }, take: 50, include: { category: true } })
    .catch(() => []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Videos</h1>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          + Upload Video
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Views</th>
              <th className="p-4">Featured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {videos.map((v) => (
              <tr key={v.id} className="transition hover:bg-surface">
                <td className="p-4 font-medium">{v.title}</td>
                <td className="p-4 text-muted">{v.category?.name ?? '—'}</td>
                <td className="p-4 text-muted">{formatDuration(v.duration)}</td>
                <td className="p-4 text-muted">{v.views.toLocaleString()}</td>
                <td className="p-4">{v.featured ? '✓' : ''}</td>
              </tr>
            ))}
            {videos.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-muted">
                  No videos yet — run <code>npm run db:seed</code>.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
