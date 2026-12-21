'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-4 pt-32 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">Error</p>
      <h1 className="font-display text-4xl font-bold">Something Broke the Simulation</h1>
      <p className="max-w-md text-muted">An unexpected error occurred while rendering this page.</p>
      <button
        onClick={reset}
        className="mt-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:shadow-glow"
      >
        Try Again
      </button>
    </div>
  );
}
