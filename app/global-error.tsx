'use client';

import { useEffect } from 'react';
import './globals.css';

export default function GlobalError({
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
    <html lang="en">
      <body className="bg-bg text-ink antialiased">
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6">
          <div className="max-w-md text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              Critical error
            </p>
            <h2 className="mt-3 text-xl font-medium tracking-tight text-ink">
              Kolob Prime Digital couldn&apos;t load.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Try again in a moment. If this persists after a refresh, restart the dev server.
            </p>
          </div>
          <button type="button" onClick={() => reset()} className="btn-primary">
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
