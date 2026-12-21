export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-4 pt-32"
    >
      <div className="relative flex h-12 w-12 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-primary" />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
        Loading experience…
      </p>
    </div>
  );
}
