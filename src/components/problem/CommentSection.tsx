'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, ChevronDown, MessageCircle, RefreshCw, Send, X } from 'lucide-react';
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

/* ─── avatar ─── */
const AVATARS = [
  ['#FFC800', '#0E1B4D'],
  ['#0E1B4D', '#FFFFFF'],
  ['#E5322D', '#FFFFFF'],
  ['#1E9E5A', '#FFFFFF'],
  ['#FFF3C2', '#0E1B4D'],
  ['#C3C8D9', '#0E1B4D'],
];

function avatarColors(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATARS[Math.abs(hash) % AVATARS.length];
}

function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const [bg, fg] = avatarColors(name);
  const initials = name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 select-none items-center justify-center rounded-full border-2 border-ink font-display font-extrabold"
      style={{ width: size, height: size, fontSize: size * 0.38, background: bg, color: fg }}
    >
      {initials}
    </div>
  );
}

const actionBtn =
  'inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ink-80 hover:bg-taxi hover:text-ink';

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

function CommentNode(props: CommentNodeProps) {
  const { comment, depth, rootId, expandedComments, votedComments, votingIds, replyThreadsOpen, onVote, onReply, onToggleExpand, onToggleReplies } = props;
  const currentRootId = depth === 0 ? comment._id : rootId!;

  const renderChildren = () =>
    comment.replies.map((reply) => (
      <CommentNode key={reply._id} {...props} comment={reply as ThreadNode} depth={depth + 1} rootId={currentRootId} />
    ));

  if (comment.isGhost) {
    return (
      <li className="list-none">
        <p className="rounded-lg border border-dashed border-ink-40 px-4 py-3 text-sm italic text-ink-60">
          The comment this replies to isn’t loaded yet. Load older comments to see it.
        </p>
        {comment.replies.length > 0 && <ul className="mt-3 space-y-3 border-l-2 border-line pl-4 sm:pl-6">{renderChildren()}</ul>}
      </li>
    );
  }

  const isVoted = votedComments.has(comment._id);
  const isVoting = votingIds.has(comment._id);
  const isExpanded = expandedComments.has(comment._id);
  const hasReplies = comment.replies && comment.replies.length > 0;
  const repliesOpen = replyThreadsOpen.has(comment._id);
  const long = comment.content.length > 240 || comment.content.split('\n').length > 4;

  return (
    <li className="list-none">
      <article className="flex gap-3 sm:gap-4">
        <Avatar name={comment.name} size={depth === 0 ? 40 : 32} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-bold">{comment.name}</span>
            <span className="text-sm text-ink-60">{timeAgo(comment.createdAt)}</span>
          </div>

          <p
            className="mt-1.5 whitespace-pre-wrap break-words text-[1rem] leading-7"
            style={isExpanded ? undefined : { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 4, overflow: 'hidden' }}
          >
            {depth > 0 && comment.replyToName && <span className="mr-1.5 rounded bg-taxi-soft px-1 font-bold">@{comment.replyToName}</span>}
            {comment.content}
          </p>

          <div className="-ml-3 mt-2 flex flex-wrap items-center gap-1">
            <button type="button" onClick={() => onVote(comment._id)} disabled={isVoted || isVoting} aria-label={`Upvote, ${comment.votes} so far`} className={`${actionBtn} disabled:cursor-default ${isVoted ? '!bg-taxi !text-ink' : ''}`}>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              {isVoting ? '…' : comment.votes}
            </button>
            <button type="button" onClick={() => onReply(comment, currentRootId)} className={actionBtn}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Reply
            </button>
            {hasReplies && (
              <button type="button" onClick={() => onToggleReplies(comment._id)} aria-expanded={repliesOpen} className={actionBtn}>
                <ChevronDown className={`h-4 w-4 transition-transform ${repliesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                {repliesOpen ? 'Hide replies' : `${comment.replies.length} ${comment.replies.length === 1 ? 'reply' : 'replies'}`}
              </button>
            )}
            {long && (
              <button type="button" onClick={() => onToggleExpand(comment._id)} className={actionBtn}>
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>

          {hasReplies && repliesOpen && <ul className="mt-4 space-y-5 border-l-2 border-line pl-4 sm:pl-6">{renderChildren()}</ul>}
        </div>
      </article>
    </li>
  );
}

/* ══════════ MAIN EXPORT ══════════ */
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
    <div id="comments" className="max-w-3xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold">Solutions and discussion</h2>
          <p className="mt-2 text-ink-80">
            {total} {total === 1 ? 'contribution' : 'contributions'}. Share a fix, a workaround or a question.
          </p>
        </div>
        <button type="button" onClick={refreshComments} className="btn btn-line !min-h-[40px] !px-4 text-sm">
          <RefreshCw className={`h-4 w-4 ${loadingInitial ? 'spinner' : ''}`} aria-hidden="true" /> Refresh
        </button>
      </div>

      <form ref={composerRef} onSubmit={handleSubmit} className="mt-8 space-y-4 border-2 border-ink bg-cloud p-5 sm:p-6" noValidate>
        <h3 className="font-display text-xl font-extrabold">{replyingTo ? 'Write a reply' : 'Add to the discussion'}</h3>

        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold">Your name</label>
          <input id="c-name" type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={50} autoComplete="name" className="field" />
        </div>

        {replyingTo && (
          <div className="flex items-center justify-between gap-3 rounded-lg bg-taxi px-4 py-2.5 text-sm">
            <span className="min-w-0 truncate">Replying to <strong>@{replyingTo.name}</strong></span>
            <button type="button" onClick={clearReply} className="inline-flex shrink-0 items-center gap-1 font-bold underline underline-offset-2">
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Cancel
            </button>
          </div>
        )}

        <div>
          <label htmlFor="c-body" className="mb-1.5 block text-sm font-bold">{replyingTo ? `Your reply to @${replyingTo.name}` : 'Your comment'}</label>
          <textarea id="c-body" ref={textareaRef} value={content} onChange={(e) => setContent(e.target.value)} maxLength={500} rows={4} className="field min-h-[110px]" />
          <p className={`mt-1.5 text-right text-sm tabular-nums ${content.length > 450 ? 'font-bold text-signal' : 'text-ink-60'}`}>{content.length}/500</p>
        </div>

        {error && <p role="alert" className="rounded-lg border-l-4 border-signal bg-signal-soft px-4 py-2.5 text-sm font-medium text-[#8F1A17]">{error}</p>}
        {success && <p role="status" className="rounded-lg border-l-4 border-leaf bg-leaf-soft px-4 py-2.5 text-sm font-medium text-[#0F6B3A]">Posted.</p>}

        <button type="submit" disabled={submitting || !fingerprint} className="btn btn-ink">
          {submitting ? <LoadingSpinner size={16} /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {submitting ? 'Posting' : replyingTo ? 'Post reply' : 'Post comment'}
        </button>
      </form>

      <div className="mt-10">
        {loadingInitial && comments.length === 0 ? (
          <div className="flex items-center gap-3 py-12 text-ink-60"><LoadingSpinner size={22} /> Loading the discussion…</div>
        ) : comments.length === 0 ? (
          <div className="border-2 border-dashed border-ink-40 px-6 py-12">
            <p className="font-display text-2xl font-extrabold">No comments yet.</p>
            <p className="mt-2 text-ink-80">Be the first to suggest a fix or say how you handle this today.</p>
            {error && <button type="button" onClick={refreshComments} className="btn btn-line mt-5">Try again</button>}
          </div>
        ) : (
          <>
            <ul className="space-y-8">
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
            </ul>
            {canLoadMore && (
              <button type="button" onClick={() => fetchComments(page + 1, 'append')} disabled={loadingMore} className="btn btn-line mt-8 w-full">
                {loadingMore ? <LoadingSpinner size={16} /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
                {loadingMore ? 'Loading' : 'Load older comments'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
