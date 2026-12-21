import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/utils';

export default async function AdminGamesPage() {
  const games = await prisma.game
    .findMany({ orderBy: { createdAt: 'desc' }, take: 50 })
    .catch(() => []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Games</h1>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          + New Game
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Status</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Release Date</th>
              <th className="p-4">Featured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {games.map((g) => (
              <tr key={g.id} className="transition hover:bg-surface">
                <td className="p-4 font-medium">{g.title}</td>
                <td className="p-4 text-muted">{g.status}</td>
                <td className="p-4 text-muted">{g.rating || '—'}</td>
                <td className="p-4 text-muted">{formatDate(g.releaseDate)}</td>
                <td className="p-4">{g.featured ? '✓' : ''}</td>
              </tr>
            ))}
            {games.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-muted">
                  No games yet — run <code>npm run db:seed</code>.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-muted">
        This table is read-only in the scaffold. Wire up create/edit/delete via Server Actions
        against the Game model once auth is in place.
      </p>
    </div>
  );
}
