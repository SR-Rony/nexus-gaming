import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-4 pt-32 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">404</p>
      <h1 className="font-display text-4xl font-bold">Signal Lost</h1>
      <p className="max-w-md text-muted">
        The page you're looking for has drifted outside our transmission range.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:shadow-glow"
      >
        Return Home
      </Link>
    </div>
  );
}
