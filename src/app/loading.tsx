export default function Loading() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-4 pt-32">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-primary" />
      <p className="text-sm text-muted">Loading experience…</p>
    </div>
  );
}
