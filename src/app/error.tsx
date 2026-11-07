'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 md:py-32">
      <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold">Something went wrong.</h1>
      <p className="mt-4 text-lg text-ink-80">
        The page hit an error. Try again, and if it keeps happening, tell us on the bug report page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-ink">Try again</button>
        <Link href="/report-issue" className="btn btn-line">Report a bug</Link>
        <Link href="/" className="btn btn-line">Go to home</Link>
      </div>
    </div>
  );
}
