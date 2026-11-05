'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  MessageCircle,
  MoreHorizontal,
  RefreshCw,
  Send,
  ThumbsUp,
  X,
  User,
  Sparkles,
  ArrowUp,
} from 'lucide-react';
import { Comment } from '@/types';
import { timeAgo } from '@/lib/utils/timeAgo';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface CommentSectionProps {
  problemId: string;
  initialCount: number;
}

type FetchMode = 'replace' | 'append';

type ThreadComment = Comment & {
  parentCommentId?: string | null;
  replyToName?: string | null;
  replies?: ThreadComment[];
};

type ThreadNode = Omit<ThreadComment, 'replies'> & {
  replies: ThreadNode[];
  isGhost?: boolean;
};

function dedupeComments(items: ThreadComment[]) {
  const map = new Map<string, ThreadComment>();
  for (const item of items) map.set(item._id, item);
  return Array.from(map.values());
}

function buildThread(comments: ThreadComment[]): ThreadNode[] {
  const nodeMap = new Map<string, ThreadNode>();

  for (const comment of comments) {
    nodeMap.set(comment._id, { ...comment, replies: [] } as ThreadNode);
  }

  const roots: ThreadNode[] = [];

  for (const comment of nodeMap.values()) {
    const rawParent = comment.parentCommentId || (comment as any).parentId;
    const parentId =
      typeof rawParent === 'object' && rawParent !== null ? rawParent._id : rawParent;

    if (parentId) {
      if (!nodeMap.has(parentId)) {
        const ghostParent: ThreadNode = {
          _id: parentId,
          name: 'Loading...',
          content: '...',
          createdAt: comment.createdAt,
          votes: 0,
          replies: [],
          parentCommentId: null,
          isGhost: true,
        } as unknown as ThreadNode;
        nodeMap.set(parentId, ghostParent);
        roots.push(ghostParent);
      }
      nodeMap.get(parentId)!.replies.push(comment as ThreadNode);
    } else {
      roots.push(comment as ThreadNode);
    }
  }

  const sortByDateAsc = (a: ThreadNode, b: ThreadNode) =>
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  const sortByDateDesc = (a: ThreadNode, b: ThreadNode) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

  const sortTree = (nodes: ThreadNode[]) => {
    nodes.sort(sortByDateDesc);
    for (const node of nodes) {
      node.replies.sort(sortByDateAsc);
      if (node.replies.length) sortTree(node.replies);
    }
  };

  sortTree(roots);
  return roots;
}

/* ─── avatar color from name ─── */
const AVATAR_COLORS = [
  ['#7c3aed', '#a78bfa'], // violet
  ['#0369a1', '#38bdf8'], // sky
  ['#065f46', '#C4B5FD'], // emerald
  ['#92400e', '#fbbf24'], // amber
  ['#9d174d', '#f472b6'], // pink
  ['#1d4ed8', '#60a5fa'], // blue
  ['#7e22ce', '#c084fc'], // purple
  ['#0f766e', '#2dd4bf'], // teal
];

function getAvatarColors(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function AvatarBubble({ name, size = 32 }: { name: string; size?: number }) {
  const [from, to] = getAvatarColors(name);
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  return (
    <div
      className="shrink-0 flex items-center justify-center rounded-full font-bold text-white select-none"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, ${from}, ${to})`,
        boxShadow: `0 0 0 2px rgba(255,255,255,0.08), 0 2px 8px ${from}55`,
      }}
    >
      {initials}
    </div>
  );
}

/* ─── depth accent colors ─── */
const DEPTH_ACCENTS = [
  'border-orange-500/40',
  'border-violet-500/35',
  'border-sky-500/30',
  'border-violet-500/25',
];

type CommentNodeProps = {
  comment: ThreadNode;
  depth: number;
  rootId?: string;
  expandedComments: Set<string>;
  votedComments: Set<string>;
  votingIds: Set<string>;
  replyThreadsOpen: Set<string>;
  onVote: (commentId: string) => void;
  onReply: (comment: ThreadComment, rootId: string) => void;
  onToggleExpand: (commentId: string) => void;
  onToggleReplies: (commentId: string) => void;
};

function CommentNode({
  comment,
  depth,
  rootId,
  expandedComments,
  votedComments,
  votingIds,
  replyThreadsOpen,
  onVote,
  onReply,
  onToggleExpand,
  onToggleReplies,
}: CommentNodeProps) {
  const currentRootId = depth === 0 ? comment._id : rootId!;
  const accentBorder = DEPTH_ACCENTS[Math.min(depth, DEPTH_ACCENTS.length - 1)];

  if (comment.isGhost) {
    return (
      <div className={depth === 0 ? '' : 'mt-2'}>
        <div
          className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-4 py-3 text-center text-xs text-white/25 italic"
          style={depth > 0 ? { marginLeft: `${Math.min(depth, 3) * 20}px` } : undefined}
        >
          Load earlier comments to see the parent thread.
        </div>
        <div className={`mt-2 pl-4 border-l ${accentBorder}`}>
          {comment.replies.map((reply) => (
            <CommentNode key={reply._id} comment={reply as ThreadNode} depth={depth + 1} rootId={currentRootId}
              expandedComments={expandedComments} votedComments={votedComments} votingIds={votingIds}
              replyThreadsOpen={replyThreadsOpen} onVote={onVote} onReply={onReply}
              onToggleExpand={onToggleExpand} onToggleReplies={onToggleReplies} />
          ))}
        </div>
      </div>
    );
  }

  const isVoted = votedComments.has(comment._id);
  const isVoting = votingIds.has(comment._id);
  const isExpanded = expandedComments.has(comment._id);
  const hasReplies = comment.replies && comment.replies.length > 0;
  const repliesOpen = replyThreadsOpen.has(comment._id);

  return (
    <div className={depth === 0 ? 'group/card' : 'mt-2.5 group/card'}>
      <article
        className="relative rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.14] hover:bg-white/[0.045]"
        style={{
          marginLeft: depth > 0 ? `${Math.min(depth, 3) * 20}px` : undefined,
          boxShadow: depth === 0
            ? '0 1px 3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)'
            : '0 1px 2px rgba(0,0,0,0.2)',
        }}
      >
        {/* top-left depth accent line */}
        {depth === 0 && (
          <div
            className="absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full"
            // Matches the amber-400 to transparent look
            style={{ background: 'linear-gradient(180deg, #fbbf24, rgba(251, 191, 36, 0.1))' }}
          />
        )}

        <div className="pl-1">
          {/* header row */}
          <div className="mb-3 flex items-center gap-2.5">
            <AvatarBubble name={comment.name} size={30} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-semibold text-sm text-white leading-none">
                  {comment.name}
                </span>
                <span className="text-[11px] text-white/30 leading-none">
                  {timeAgo(comment.createdAt)}
                </span>
              </div>
            </div>

            {/* badge */}
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border ${
                depth === 0
                  ? 'border-amber-400/40 bg-amber-400/10 text-amber-200' // Permanent orange-ish border
                  : 'border-white/10 bg-white/[0.05] text-white/35'
              }`}
            >
              {depth === 0 ? '✦ solution' : 'reply'}
            </span>
          </div>

          {/* content */}
          <p
            className="whitespace-pre-wrap break-words text-sm leading-6 text-white/70 pl-0.5"
            style={
              isExpanded
                ? undefined
                : {
                    display: '-webkit-box',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: 4,
                    overflow: 'hidden',
                  }
            }
          >
            {depth > 0 && comment.replyToName && (
              <span className="font-semibold text-orange-300 mr-1.5">
                @{comment.replyToName}
              </span>
            )}
            {comment.content}
          </p>

          {/* actions */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {/* Reply */}
            <button
              type="button"
              onClick={() => onReply(comment, currentRootId)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/45 transition-all duration-150 hover:border-amber-400/30 hover:bg-amber-400/10 hover:text-amber-200 cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Reply
            </button>

            {/* Toggle replies */}
            {hasReplies && (
              <button
                type="button"
                onClick={() => onToggleReplies(comment._id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/45 transition-all duration-150 hover:border-amber-400/30 hover:bg-amber-400/10 hover:text-amber-200 cursor-pointer"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${repliesOpen ? 'rotate-180' : ''}`}
                />
                {repliesOpen
                  ? 'Hide replies'
                  : `${comment.replies.length} ${comment.replies.length === 1 ? 'reply' : 'replies'}`}
              </button>
            )}

            {/* Expand */}
            <button
              type="button"
              onClick={() => onToggleExpand(comment._id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/45 transition-all duration-150 hover:border-amber-400/30 hover:bg-amber-400/10 hover:text-amber-200 cursor-pointer"
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
              {isExpanded ? 'Less' : 'More'}
            </button>

            {/* Vote — pushed right */}
            <button
              type="button"
              onClick={() => onVote(comment._id)}
              disabled={isVoted || isVoting}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-150 disabled:cursor-not-allowed cursor-pointer"
              style={
                isVoted
                  ? {
                      background: 'rgba(249,115,22,0.12)',
                      borderColor: 'rgba(249,115,22,0.35)',
                      color: '#fdba74',
                      boxShadow: '0 0 10px rgba(249,115,22,0.15)',
                    }
                  : {
                      background: 'rgba(255,255,255,0.03)',
                      borderColor: 'rgba(255,255,255,0.09)',
                      color: 'rgba(255,255,255,0.45)',
                    }
              }
            >
              <ArrowUp className={`h-3.5 w-3.5 transition-transform ${isVoted ? 'scale-110' : ''}`} />
              {isVoting ? '…' : comment.votes}
            </button>
          </div>
        </div>
      </article>

      {/* nested replies */}
      {hasReplies && repliesOpen && (
        <div className={`mt-2.5 pl-4 border-l ${accentBorder}`}>
          {comment.replies.map((reply) => (
            <CommentNode key={reply._id} comment={reply as ThreadNode} depth={depth + 1}
              rootId={currentRootId} expandedComments={expandedComments}
              votedComments={votedComments} votingIds={votingIds}
              replyThreadsOpen={replyThreadsOpen} onVote={onVote} onReply={onReply}
              onToggleExpand={onToggleExpand} onToggleReplies={onToggleReplies} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════════════ */
export default function CommentSection({ problemId, initialCount }: CommentSectionProps) {
  const [comments, setComments] = useState<ThreadComment[]>([]);
  const [total, setTotal] = useState(initialCount);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [fingerprint, setFingerprint] = useState('');

  const [votedComments, setVotedComments] = useState<Set<string>>(new Set());
  const [votingIds, setVotingIds] = useState<Set<string>>(new Set());
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [replyThreadsOpen, setReplyThreadsOpen] = useState<Set<string>>(new Set());

  const [replyingTo, setReplyingTo] = useState<{ rootId: string; name: string } | null>(null);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const composerRef = useRef<HTMLFormElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const canLoadMore = useMemo(() => page < pages, [page, pages]);
  const threadedComments = useMemo(() => buildThread(comments), [comments]);

  const loadFingerprint = useCallback(async () => {
    try {
      const stored = window.localStorage.getItem('ph_fingerprint');
      if (stored) { setFingerprint(stored); return stored; }
      const FingerprintJS = (await import('@fingerprintjs/fingerprintjs')).default;
      const fp = await FingerprintJS.load();
      const result = await fp.get();
      const id = result.visitorId || Math.random().toString(36).slice(2);
      window.localStorage.setItem('ph_fingerprint', id);
      setFingerprint(id);
      return id;
    } catch {
      const fallback = Math.random().toString(36).slice(2);
      setFingerprint(fallback);
      return fallback;
    }
  }, []);

  const fetchComments = useCallback(
    async (p: number, mode: FetchMode = 'replace') => {
      if (mode === 'replace') setLoadingInitial(true);
      else setLoadingMore(true);
      setError('');
      try {
        const res = await fetch(`/api/problems/${problemId}/comments?page=${p}`, {
          method: 'GET',
          cache: 'no-store',
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
        const data = await res.json();
        if (!data?.success) throw new Error(data?.error || 'Failed to load comments');
        const nextComments: ThreadComment[] = data.data.comments || [];
        setComments((prev) => {
          const merged = mode === 'replace' ? nextComments : [...prev, ...nextComments];
          return dedupeComments(merged);
        });
        setTotal(typeof data.data.total === 'number' ? data.data.total : initialCount);
        setPage(typeof data.data.page === 'number' ? data.data.page : p);
        setPages(typeof data.data.pages === 'number' ? data.data.pages : 1);
      } catch (err) {
        console.error(err);
        setError('Could not load comments right now.');
      } finally {
        setLoadingInitial(false);
        setLoadingMore(false);
      }
    },
    [initialCount, problemId]
  );

  const refreshComments = useCallback(async () => {
    await fetchComments(1, 'replace');
  }, [fetchComments]);

  const startReply = useCallback((comment: ThreadComment, rootId: string) => {
    setReplyingTo({ rootId, name: comment.name });
    setError('');
    setSuccess('');
    window.setTimeout(() => {
      composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => { textareaRef.current?.focus(); }, 250);
    }, 50);
  }, []);

  const clearReply = useCallback(() => { setReplyingTo(null); }, []);
  const toggleExpand = useCallback((id: string) => {
    setExpandedComments((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }, []);
  const toggleReplies = useCallback((id: string) => {
    setReplyThreadsOpen((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }, []);

  useEffect(() => {
    let alive = true;
    const init = async () => { await loadFingerprint(); if (!alive) return; await fetchComments(1, 'replace'); };
    setComments([]); setPage(1); setPages(1); setTotal(initialCount);
    setError(''); setSuccess(''); setName(''); setContent(''); setReplyingTo(null);
    setVotedComments(new Set()); setVotingIds(new Set());
    setExpandedComments(new Set()); setReplyThreadsOpen(new Set());
    init();
    if (window.location.hash === '#comments') {
      const t = window.setTimeout(() => {
        document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 400);
      return () => { alive = false; window.clearTimeout(t); };
    }
    return () => { alive = false; };
  }, [problemId, initialCount, fetchComments, loadFingerprint]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess('');
    const cleanName = name.trim();
    const cleanContent = content.trim();
    if (!cleanName || !cleanContent) { setError('Name and comment are required.'); return; }
    if (cleanContent.length < 3) { setError('Please write a slightly longer comment.'); return; }
    if (!fingerprint) { setError('Still preparing your session. Please try again.'); return; }
    setSubmitting(true);
    try {
      const res = await fetch(`/api/problems/${problemId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName, content: cleanContent, fingerprint,
          parentCommentId: replyingTo?.rootId ?? null,
          replyToName: replyingTo?.name ?? null,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || 'Failed to post comment');
      const newComment: ThreadComment = data.data.comment;
      setComments((prev) => dedupeComments([newComment, ...prev]));
      setTotal((t) => t + 1);
      setName(''); setContent(''); setReplyingTo(null);
      setSuccess('Posted');
      window.setTimeout(() => setSuccess(''), 2500);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCommentVote = async (commentId: string) => {
    if (!fingerprint || votedComments.has(commentId) || votingIds.has(commentId)) return;
    const previousVotes = comments.find((c) => c._id === commentId)?.votes ?? 0;
    setVotingIds((prev) => new Set(prev).add(commentId));
    setError('');
    setComments((prev) => prev.map((c) => (c._id === commentId ? { ...c, votes: c.votes + 1 } : c)));
    try {
      const res = await fetch(`/api/problems/${problemId}/comments/${commentId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fingerprint }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || 'Vote failed');
      setComments((prev) => prev.map((c) => (c._id === commentId ? { ...c, votes: data.data.votes } : c)));
      setVotedComments((prev) => new Set(prev).add(commentId));
    } catch (err) {
      console.error(err);
      setComments((prev) => prev.map((c) => (c._id === commentId ? { ...c, votes: previousVotes } : c)));
      setError('Could not save your vote.');
    } finally {
      setVotingIds((prev) => { const n = new Set(prev); n.delete(commentId); return n; });
    }
  };

  /* ─── render ─── */
  return (
    <div id="comments" className="mx-auto max-w-3xl px-2 sm:px-0">

      {/* ── Section header ── */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        {/* left: title block */}
        <div className="flex items-start gap-3.5">
          {/* Change the border and bg to amber-400/25 and amber-400/10 */}
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10">
            <Sparkles className="h-5 w-5 text-amber-400" /> {/* Icon is now Amber-400 */}
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Solutions &amp; Discussion
            </h2>
            <div className="mt-1 flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-green-500 ring-2 ring-green-500/25 animate-pulse" />
              <p className="text-xs font-medium text-white/35 tracking-wide">
                {total} {total === 1 ? 'contribution' : 'contributions'}
              </p>
            </div>
          </div>
        </div>

        {/* right: sync button */}
        <button
          type="button"
          onClick={refreshComments}
          className="group flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/5 px-4 py-2.5 text-sm font-medium text-amber-200/70 transition-all duration-200 hover:bg-amber-400/15 hover:text-amber-200 cursor-pointer"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 transition-transform duration-500 ${
              loadingInitial ? 'animate-spin' : 'group-hover:rotate-180'
            } ${loadingInitial ? 'text-amber-400' : 'text-amber-400/60'}`}
          />
        </button>
      </div>

      {/* ── Composer ── */}
      <form
        ref={composerRef}
        onSubmit={handleSubmit}
        /* Updated border to amber-400/20 for that permanent soft glow */
        className="mb-6 rounded-2xl border border-amber-400/20 bg-white/[0.03] p-5 backdrop-blur-xl"
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.25)' }}
      >
        {/* composer header */}
        {/* Updated text color to #fde68a and opacity to 40% for the text, and dividers to match */}
        <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={{ color: '#fde68a66' }}>
          <div className="h-px flex-1 bg-amber-400/10" />
          <span style={{ color: '#fde68a' }}>{replyingTo ? `Replying` : 'Leave a comment'}</span>
          <div className="h-px flex-1 bg-amber-400/10" />
        </div>

        {/* name row */}
        <div className="mb-3.5 flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05] text-white/40">
            <User className="h-4 w-4" />
          </div>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white outline-none transition-all duration-150 placeholder:text-white/20 focus:border-orange-500/40 focus:bg-white/[0.06] focus:ring-1 focus:ring-orange-500/20"
            maxLength={50}
            autoComplete="name"
          />
        </div>

        {/* reply banner */}
        {replyingTo && (
          <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-orange-500/20 bg-orange-500/[0.07] px-3.5 py-2.5 text-sm text-orange-200">
            <span className="min-w-0 truncate text-xs">
              ↩ Replying to{' '}
              <span className="font-semibold text-orange-300">@{replyingTo.name}</span>
            </span>
            <button
              type="button"
              onClick={clearReply}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs text-orange-300/70 transition hover:bg-white/[0.05] hover:text-orange-300 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Cancel
            </button>
          </div>
        )}

        {/* textarea */}
        <textarea
          ref={textareaRef}
          placeholder={replyingTo ? `Reply to @${replyingTo.name}…` : 'Share your solution or thoughts…'}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[110px] w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-sm leading-6 text-white outline-none transition-all duration-150 placeholder:text-white/20 focus:border-orange-500/40 focus:bg-white/[0.06] focus:ring-1 focus:ring-orange-500/20"
          maxLength={500}
        />

        {/* bottom bar */}
        <div className="mt-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[11px] text-white/25">
            <span
              className={`tabular-nums transition-colors ${content.length > 450 ? 'text-orange-400/70' : ''}`}
            >
              {content.length}/500
            </span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span className={fingerprint ? 'text-green-500/50' : 'text-white/20'}>
              {fingerprint ? '● Ready' : '○ Initializing…'}
            </span>
          </div>

          <button
            type="submit"
            disabled={submitting || !fingerprint}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-150 hover:opacity-90 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            style={{
              background: 'rgba(251, 191, 36, 0.1)', // Amber-400/10
              border: '1px solid rgba(251, 191, 36, 0.4)', // Permanent Amber Border (increased opacity to 0.4)
              color: '#fde68a', // Amber-200
            }}
          >
            {submitting ? <LoadingSpinner size={15} /> : <Send className="h-4 w-4" />}
            <span>{submitting ? 'Posting…' : replyingTo ? 'Post Reply' : 'Comment'}</span>
          </button>
        </div>

        {/* feedback messages */}
        {error && (
          <p className="mt-3 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/8 px-3 py-2 text-xs text-red-400/90">
            <span>⚠</span> {error}
          </p>
        )}
        {success && (
          <p className="mt-3 flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/8 px-3 py-2 text-xs text-green-400">
            <span>✓</span> Comment posted successfully.
          </p>
        )}
      </form>

      {/* ── Divider ── */}
      {!loadingInitial && comments.length > 0 && (
        <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest text-white/20">
          <div className="h-px flex-1 bg-white/[0.05]" />
          <span>{threadedComments.length} thread{threadedComments.length !== 1 ? 's' : ''}</span>
          <div className="h-px flex-1 bg-white/[0.05]" />
        </div>
      )}

      {/* ── Comment list ── */}
      {loadingInitial && comments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <LoadingSpinner size={28} />
          <p className="text-xs text-white/25">Loading discussions…</p>
        </div>
      ) : comments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/[0.08] py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.03]">
            <MessageCircle className="h-7 w-7 text-white/15" />
          </div>
          <p className="text-sm font-medium text-white/30">No discussions yet</p>
          <p className="mt-1 text-xs text-white/20">Be the first to share a solution or thought.</p>
          {error && (
            <button
              type="button"
              onClick={refreshComments}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-xs text-white/50 transition hover:bg-white/[0.07] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          {threadedComments.map((comment) => (
            <CommentNode
              key={comment._id}
              comment={comment as ThreadNode}
              depth={0}
              expandedComments={expandedComments}
              votedComments={votedComments}
              votingIds={votingIds}
              replyThreadsOpen={replyThreadsOpen}
              onVote={handleCommentVote}
              onReply={startReply}
              onToggleExpand={toggleExpand}
              onToggleReplies={toggleReplies}
            />
          ))}

          {canLoadMore && (
            <button
              type="button"
              onClick={() => fetchComments(page + 1, 'append')}
              disabled={loadingMore}
              className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5 text-xs font-medium text-white/40 transition-all duration-150 hover:border-white/15 hover:bg-white/[0.05] hover:text-white/60 disabled:cursor-not-allowed cursor-pointer"
            >
              {loadingMore ? <LoadingSpinner size={14} /> : <ChevronDown className="h-4 w-4" />}
              {loadingMore ? 'Loading more…' : 'Load older comments'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}