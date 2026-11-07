import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ProblemsBrowser from '@/components/filters/ProblemsBrowser';

export const metadata: Metadata = { title: 'All problems' };

export default function ProblemsPage() {
  return (
    <>
      <section className="border-b-2 border-ink bg-cloud">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div>
            <h1 className="text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold">All problems</h1>
            <p className="mt-3 max-w-xl text-lg text-ink-80">
              Every problem people have posted. Say “me too” if it’s yours, or pick one to build.
            </p>
          </div>
          <Link href="/submit" className="btn btn-taxi">Post a problem</Link>
        </div>
      </section>
      <Suspense fallback={<div className="py-24 text-center text-ink-60">Loading…</div>}>
        <ProblemsBrowser />
      </Suspense>
    </>
  );
}
