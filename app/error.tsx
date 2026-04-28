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
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-6 px-6 py-24">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">Something went wrong</p>
        <h2 className="mt-3 text-xl font-medium tracking-tight text-ink">
          We couldn&apos;t render this page.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Try again — if it keeps happening, refresh after clearing the browser cache.
        </p>
      </div>
      <button type="button" onClick={() => reset()} className="btn-primary">
        Try again
      </button>
    </div>
  );
}
