import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, User, Clock, Eye, Lightbulb, ThumbsUp } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';
import StatusBadge from '@/components/ui/StatusBadge';
import CommentSection from '@/components/problem/CommentSection';
import { CATEGORIES } from '@/lib/constants';
import { timeAgo } from '@/lib/utils/timeAgo';
import ShareButton from './ShareButton';
import { getProblemById } from '@/lib/services/problems';

export const dynamic = 'force-dynamic';

export default async function ProblemDetailPage({ params }: { params: { id: string } }) {
  const problem = await getProblemById(params.id);
  if (!problem) notFound();

  const problemId = problem._id;
  const category = CATEGORIES.find((c) => c.value === problem.category);


  return (
    <div className="relative min-h-screen" style={{ background: '#090b14' }}>
      <BackgroundAnimation />
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />

        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          {/* Back + Share */}
          <div className="flex items-center justify-between mb-6">

            <Link
              href="/problems"
              className="flex items-center gap-2 text-sm glass-button px-4 py-2 rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
            <ShareButton problemId={problemId} />
          </div>

          {/* Problem card */}
          <div className="glass-card p-6 sm:p-8 mb-6">
            {/* Category + Status */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="category-chip">
                {category?.icon} {problem.category}
              </span>
              <StatusBadge status={problem.status} size="md" />
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-4 leading-snug" style={{ color: '#FFFFFF' }}>
              {problem.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm" style={{ color: '#6B7280' }}>
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {problem.name}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {timeAgo(new Date(problem.createdAt))}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                {problem.viewCount} views
              </span>
              <span
                className="px-2 py-0.5 rounded-full text-xs"
                style={{ background: 'rgba(139,92,246,0.08)', color: '#E9D5FF', border: '1px solid rgba(139,92,246,0.2)' }}
              >
                {problem.contactType === 'email' ? '📧' : problem.contactType === 'phone' ? '📱' : '📸'}{' '}
                {problem.contact}
              </span>
            </div>

            {/* Vote count — display only, no button */}
            <div
              className="flex items-center gap-3 px-5 py-4 rounded-xl"
              style={{
                background: 'rgba(139,92,246,0.06)',
                border: '1px solid rgba(139,92,246,0.2)',
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.3)' }}
              >
                <ThumbsUp className="w-5 h-5" style={{ color: '#A78BFA' }} fill="#A78BFA" />
              </div>
              <div>
                <div className="text-2xl font-bold" style={{ color: '#A78BFA' }}>{problem.votes}</div>
                <div className="text-xs" style={{ color: '#6B7280' }}>
                  people said this problem affects them too
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="glass-card p-6 sm:p-8 mb-6">
            <h2 className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#A78BFA' }}>
              The Problem
            </h2>
            <div style={{ height: '1px', background: 'rgba(139,92,246,0.15)', marginBottom: '16px' }} />
            <p
              className="text-base leading-relaxed whitespace-pre-wrap break-words"
              style={{ color: '#F3E8FF', overflowWrap: 'anywhere' }}
            >
              {problem.description}
            </p>
          </div>

          {/* Solution idea */}
          {problem.solutionIdea && (
            <div
              className="glass-card p-6 sm:p-8 mb-6"
              style={{ borderColor: 'rgba(59,130,246,0.3)', background: 'rgba(59,130,246,0.04)' }}
            >
              <h2 className="text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2" style={{ color: '#3B82F6' }}>
                <Lightbulb className="w-4 h-4" />
                Solution Idea
              </h2>
              <div style={{ height: '1px', background: 'rgba(59,130,246,0.15)', marginBottom: '16px' }} />
              <p
                className="text-base leading-relaxed whitespace-pre-wrap break-words"
                style={{ color: '#BFDBFE', overflowWrap: 'anywhere' }}
              >
                {problem.solutionIdea}
              </p>
            </div>
          )}

          {/* Comments — id anchor so #comments deep-link works */}
          <div id="comments" className="glass-card p-6 sm:p-8">
            <CommentSection problemId={problemId} initialCount={problem.commentCount} />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
