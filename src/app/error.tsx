'use client';

import { useEffect } from 'react';
import Link from 'next/link';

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
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: '#090b14' }}
    >
      <div className="glass-card p-10 text-center max-w-md">
        <p className="text-5xl mb-4">⚠️</p>
        <h2 className="text-2xl font-bold mb-3" style={{ color: '#FFFFFF' }}>
          Something went wrong
        </h2>
        <p className="text-sm mb-8" style={{ color: '#6B7280' }}>
          {error.message || 'An unexpected error occurred. Please try again.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="glass-button-primary px-6 py-3 rounded-xl text-sm font-semibold"
          >
            Try Again
          </button>
          <Link href="/" className="glass-button px-6 py-3 rounded-xl text-sm font-semibold">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
