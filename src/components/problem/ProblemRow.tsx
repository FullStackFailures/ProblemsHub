import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { Problem } from '@/types';
import { timeAgo } from '@/lib/utils/timeAgo';
import StatusBadge from '@/components/ui/StatusBadge';
import VoteButton from './VoteButton';

export default function ProblemRow({ problem }: { problem: Problem }) {
  return (
    <li className="group relative flex gap-4 border-b border-line px-1 py-6 transition-colors hover:bg-taxi-soft/60 sm:gap-6 sm:px-4">
      <VoteButton problemId={problem._id} initialVotes={problem.votes} variant="pill" />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink-60">
          <span className="chip">{problem.category}</span>
          <StatusBadge status={problem.status} />
          <span>{timeAgo(problem.createdAt)}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-extrabold leading-snug sm:text-2xl">
          <Link href={`/problems/${problem._id}`} className="after:absolute after:inset-0 after:content-['']">
            {problem.title}
          </Link>
        </h3>

        <p className="clamp-2 mt-2 max-w-3xl text-[0.97rem] leading-relaxed text-ink-80">{problem.description}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-60">
          <span>Posted by {problem.name}</span>
          <span className="inline-flex items-center gap-1.5">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {problem.commentCount} {problem.commentCount === 1 ? 'comment' : 'comments'}
          </span>
        </div>
      </div>
    </li>
  );
}
