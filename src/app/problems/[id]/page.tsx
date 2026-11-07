import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Lightbulb } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import ShareButton from '@/components/ui/ShareButton';
import VoteButton from '@/components/problem/VoteButton';
import CommentSection from '@/components/problem/CommentSection';
import { timeAgo } from '@/lib/utils/timeAgo';
import { getProblemById } from '@/lib/services/problems';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const p = await getProblemById(params.id).catch(() => null);
  return p ? { title: p.title, description: p.description.slice(0, 155) } : { title: 'Problem not found' };
}

function contactHref(type: string, contact: string) {
  if (type === 'email') return `mailto:${contact}`;
  if (type === 'phone') return `tel:${contact.replace(/[\s\-()]/g, '')}`;
  return `https://instagram.com/${contact.replace(/^@/, '')}`;
}

export default async function ProblemDetailPage({ params }: { params: { id: string } }) {
  const problem = await getProblemById(params.id);
  if (!problem) notFound();

  const id = problem._id;
  const contactLabel = problem.contactType === 'instagram' && !problem.contact.startsWith('@') ? `@${problem.contact}` : problem.contact;

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-line bg-cloud">
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 text-sm text-ink-60 sm:px-6 lg:px-8">
          <li><Link href="/problems" className="font-semibold text-ink hover:underline">All problems</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/problems?category=${encodeURIComponent(problem.category)}`} className="hover:underline">{problem.category}</Link></li>
        </ol>
      </nav>

      <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-12 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8 lg:py-16">
        <article className="lg:col-start-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="chip">{problem.category}</span>
            <StatusBadge status={problem.status} size="md" />
          </div>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.1rem,4.8vw,3.6rem)] font-extrabold leading-[1.04]">{problem.title}</h1>
          <p className="mt-5 text-[0.97rem] text-ink-60">
            Posted by <strong className="text-ink">{problem.name}</strong> {timeAgo(new Date(problem.createdAt))}
            <span className="mx-2" aria-hidden="true">/</span>
            {problem.viewCount} views
          </p>

          <h2 className="mt-12 text-2xl font-extrabold">The problem</h2>
          <p className="mt-4 max-w-[68ch] whitespace-pre-wrap break-words text-[1.1rem] leading-8" style={{ overflowWrap: 'anywhere' }}>
            {problem.description}
          </p>

          {problem.solutionIdea && (
            <div className="mt-10 max-w-[68ch] border-l-4 border-ink bg-taxi-soft p-6">
              <h2 className="flex items-center gap-2 text-xl font-extrabold">
                <Lightbulb className="h-5 w-5" aria-hidden="true" /> A possible fix
              </h2>
              <p className="mt-3 whitespace-pre-wrap break-words text-[1.02rem] leading-7" style={{ overflowWrap: 'anywhere' }}>
                {problem.solutionIdea}
              </p>
            </div>
          )}
        </article>

        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-label="Actions">
          <div className="space-y-6 border-2 border-ink bg-white p-6 shadow-stamp lg:sticky lg:top-24">
            <div>
              <p className="font-display text-5xl font-extrabold leading-none tabular-nums">{problem.votes}</p>
              <p className="mt-2 text-[0.95rem] text-ink-80">
                {problem.votes === 1 ? 'person says' : 'people say'} this affects them too.
              </p>
            </div>
            <VoteButton problemId={id} initialVotes={problem.votes} variant="panel" />

            <dl className="space-y-3 border-t border-line pt-5 text-[0.95rem]">
              <div className="flex justify-between gap-4"><dt className="text-ink-60">Status</dt><dd className="font-semibold">{problem.status === 'active' ? 'Open' : problem.status === 'building' ? 'Being built' : problem.status[0].toUpperCase() + problem.status.slice(1)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink-60">Category</dt><dd className="text-right font-semibold">{problem.category}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink-60">Comments</dt><dd className="font-semibold">{problem.commentCount}</dd></div>
            </dl>

            <div className="border-t border-line pt-5">
              <p className="text-sm font-bold">Want to build this?</p>
              <p className="mt-1 text-sm text-ink-80">Reach {problem.name} directly.</p>
              <a
                href={contactHref(problem.contactType, problem.contact)}
                target={problem.contactType === 'instagram' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="u-link mt-2 inline-block break-all font-bold"
              >
                {contactLabel}
              </a>
            </div>

            <ShareButton path={`/problems/${id}`} title={problem.title} label="Share this problem" className="btn btn-line w-full" />
          </div>
        </aside>

        <section id="comments" className="scroll-mt-24 border-t-2 border-ink pt-10 lg:col-start-1">
          <CommentSection problemId={id} initialCount={problem.commentCount} />
        </section>
      </div>
    </>
  );
}
