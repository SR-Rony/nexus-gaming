import Link from 'next/link';

// NOTE: This is a scaffold. Wire up real session checks (e.g. via lib/auth.ts)
// before deploying — every route under /admin should verify role === 'ADMIN' | 'EDITOR'
// server-side, not just hide the nav link on the client.

const links = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/games', label: 'Games' },
  { href: '/admin/news', label: 'News' },
  { href: '/admin/videos', label: 'Videos' },
  { href: '/admin/settings', label: 'Settings' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background pt-16">
      <aside className="hidden w-56 shrink-0 border-r border-border p-6 md:block">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-primary">Admin</p>
        <nav className="space-y-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex-1 p-6 md:p-10">{children}</div>
    </div>
  );
}
