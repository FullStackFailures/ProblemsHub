'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ThumbsUp } from 'lucide-react';
import type { ProblemSummary } from '@/lib/services/problems';
import StatusBadge from '@/components/ui/StatusBadge';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useVote } from '@/components/problem/useVote';

function SlipBody({ problem }: { problem: ProblemSummary }) {
  const { votes, voted, justVoted, voting, vote } = useVote(problem._id, problem.votes);

  return (
    <>
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="chip">{problem.category}</span>
          <StatusBadge status={problem.status} />
        </div>
        <h2 className="mt-5 font-display text-[1.65rem] font-extrabold leading-[1.12] sm:text-[2rem]">
          <Link href={`/problems/${problem._id}`} className="hover:underline decoration-[3px] underline-offset-4">
            {problem.title}
          </Link>
        </h2>
        <p className="clamp-3 mt-3 text-[0.97rem] leading-relaxed text-ink-80">{problem.description}</p>
        <p className="mt-4 text-sm text-ink-60">Posted by {problem.name}</p>
      </div>

      <div className="relative">
        <div className="perf h-1.5" aria-hidden="true" />
        <span aria-hidden="true" className="absolute -left-[13px] -top-[11px] h-5 w-5 rounded-full border-2 border-ink bg-taxi" style={{ clipPath: 'inset(0 0 0 50%)' }} />
        <span aria-hidden="true" className="absolute -right-[13px] -top-[11px] h-5 w-5 rounded-full border-2 border-ink bg-taxi" style={{ clipPath: 'inset(0 50% 0 0)' }} />
      </div>

      <div className="relative flex items-center justify-between gap-4 p-5 sm:px-8">
        <div>
          <p className="font-display text-4xl font-extrabold leading-none tabular-nums">{votes}</p>
          <p className="mt-1 text-sm text-ink-60">{votes === 1 ? 'person' : 'people'} said me too</p>
        </div>
        <button
          type="button"
          onClick={vote}
          disabled={voted || voting}
          className={`btn ${voted ? 'btn-line !bg-taxi !cursor-default disabled:!opacity-100' : 'btn-ink'}`}
        >
          {voting ? <LoadingSpinner size={16} /> : <ThumbsUp className="h-4 w-4" fill={voted ? '#0E1B4D' : 'none'} />}
          {voted ? 'Counted' : 'Me too'}
        </button>
        {justVoted && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-28 top-0 animate-thump rounded-md border-[3px] border-signal px-2 py-0.5 font-display text-xl font-extrabold uppercase text-signal"
            style={{ letterSpacing: '0.04em' }}
          >
            Me too
          </span>
        )}
      </div>
    </>
  );
}

export default function HeroSlip({ problems }: { problems: ProblemSummary[] }) {
  const [i, setI] = useState(0);
  const count = problems.length;

  if (count === 0) {
    return (
      <div className="animate-settle -rotate-2 border-2 border-ink bg-white p-8 shadow-stamp">
        <p className="font-display text-3xl font-extrabold leading-tight">No problems here yet.</p>
        <p className="mt-3 text-ink-80">Post the first one and it will show up on this slip for everyone to vote on.</p>
        <Link href="/submit" className="btn btn-ink mt-6">Post a problem</Link>
      </div>
    );
  }

  const p = problems[i];

  return (
    <div>
      <div className="animate-settle -rotate-2 border-2 border-ink bg-white shadow-stamp">
        <SlipBody key={p._id} problem={p} />
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold" aria-live="polite">
          Most felt right now: {i + 1} of {count}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setI((v) => (v - 1 + count) % count)}
            aria-label="Previous problem"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white hover:bg-ink hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setI((v) => (v + 1) % count)}
            aria-label="Next problem"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white hover:bg-ink hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
