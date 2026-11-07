'use client';

import { ThumbsUp } from 'lucide-react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useVote } from './useVote';

interface VoteButtonProps {
  problemId: string;
  initialVotes: number;
  /** pill: compact vertical control for list rows. panel: large control for the detail page. */
  variant?: 'pill' | 'panel';
}

export default function VoteButton({ problemId, initialVotes, variant = 'panel' }: VoteButtonProps) {
  const { votes, voted, justVoted, voting, vote } = useVote(problemId, initialVotes);

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={vote}
        disabled={voted || voting}
        aria-pressed={voted}
        aria-label={voted ? `You said me too. ${votes} people so far` : `Me too. ${votes} people so far`}
        className={`relative z-10 flex h-[68px] w-14 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-ink transition-colors ${
          voted ? 'bg-taxi' : 'bg-white hover:bg-taxi-soft'
        } ${voted ? 'cursor-default' : ''}`}
      >
        {voting ? <LoadingSpinner size={16} /> : <ThumbsUp className="h-4 w-4" fill={voted ? '#0E1B4D' : 'none'} />}
        <span className="mt-0.5 font-display text-lg font-extrabold leading-none tabular-nums">{votes}</span>
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={vote}
        disabled={voted || voting}
        aria-pressed={voted}
        className={`btn w-full !min-h-[56px] text-base ${voted ? 'btn-line !cursor-default !bg-taxi disabled:!opacity-100' : 'btn-taxi'}`}
      >
        {voting ? <LoadingSpinner size={18} /> : <ThumbsUp className="h-5 w-5" fill={voted ? '#0E1B4D' : 'none'} />}
        {voted ? 'You said me too' : 'Me too'}
        <span className="ml-1 rounded-full bg-white px-2.5 py-1 font-display text-sm font-extrabold tabular-nums text-ink">{votes}</span>
      </button>
      {justVoted && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-6 animate-thump rounded-md border-[3px] border-signal px-2 py-0.5 font-display text-lg font-extrabold uppercase text-signal"
          style={{ letterSpacing: '0.04em' }}
        >
          Counted
        </span>
      )}
    </div>
  );
}
