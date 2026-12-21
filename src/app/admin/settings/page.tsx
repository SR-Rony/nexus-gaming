import { prisma } from '@/lib/prisma';

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSetting.findMany().catch(() => []);

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold">Site Settings</h1>
      <div className="max-w-lg space-y-4 rounded-xl border border-border bg-surface p-6">
        {settings.length === 0 && (
          <p className="text-sm text-muted">
            No settings configured yet. The <code>SiteSetting</code> model stores arbitrary
            key/value pairs (maintenance mode, announcement banners, feature flags, etc.) —
            wire up a form here once you know what you need to control.
          </p>
        )}
        {settings.map((s) => (
          <div key={s.id} className="flex items-center justify-between border-b border-border pb-3 text-sm">
            <span className="text-muted">{s.key}</span>
            <span className="font-medium">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
