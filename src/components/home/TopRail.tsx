'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, MessageCircle, ThumbsUp } from 'lucide-react';
import type { ProblemSummary } from '@/lib/services/problems';

export default function TopRail({ problems }: { problems: ProblemSummary[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} aria-label="Scroll left" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white hover:bg-taxi">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Scroll right" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white hover:bg-taxi">
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      <ul ref={ref} className="rail -mx-4 flex snap-x snap-mandatory scroll-pl-4 gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-pl-6 sm:px-6 lg:-mx-8 lg:scroll-pl-8 lg:px-8" tabIndex={0} aria-label="Top problems, scroll sideways">
        {problems.map((p, idx) => (
          <li key={p._id} className="w-[78vw] max-w-[320px] shrink-0 snap-start">
            <Link
              href={`/problems/${p._id}`}
              className="group flex h-full min-h-[360px] flex-col border-2 border-ink bg-white p-6 transition-transform hover:-translate-y-1 hover:shadow-stamp"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-taxi font-display text-2xl font-extrabold">
                  {idx + 1}
                </span>
                <span className="chip">{p.category}</span>
              </div>
              <h3 className="mt-6 flex-1 font-display text-[1.4rem] font-extrabold leading-tight">{p.title}</h3>
              <div className="mt-6 flex items-center gap-5 border-t border-line pt-4 text-sm font-semibold">
                <span className="inline-flex items-center gap-1.5"><ThumbsUp className="h-4 w-4" aria-hidden="true" />{p.votes} me too</span>
                <span className="inline-flex items-center gap-1.5 text-ink-60"><MessageCircle className="h-4 w-4" aria-hidden="true" />{p.commentCount}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
