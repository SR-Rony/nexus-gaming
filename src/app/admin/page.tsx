import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  const [gameCount, newsCount, videoCount, userCount] = await Promise.all([
    prisma.game.count(),
    prisma.newsArticle.count(),
    prisma.video.count(),
    prisma.user.count(),
  ]).catch(() => [0, 0, 0, 0]);

  const stats = [
    { label: 'Games', value: gameCount },
    { label: 'News Articles', value: newsCount },
    { label: 'Videos', value: videoCount },
    { label: 'Users', value: userCount },
  ];

  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-surface p-6">
            <p className="text-xs text-muted">{s.label}</p>
            <p className="mt-2 font-display text-3xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
