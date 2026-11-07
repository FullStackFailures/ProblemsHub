import { Suspense } from 'react';
import type { Metadata } from 'next';
import SuccessClient from './SuccessClient';

export const metadata: Metadata = { title: 'Problem published' };

export default function Page() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-ink-60">Loading…</div>}>
      <SuccessClient />
    </Suspense>
  );
}
