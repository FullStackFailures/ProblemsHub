'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ThumbsUp, MessageCircle, Share2, Clock, User } from 'lucide-react';
import { color, motion } from 'framer-motion';
import { Problem } from '@/types';
import { timeAgo } from '@/lib/utils/timeAgo';
import { CATEGORIES } from '@/lib/constants';
import StatusBadge from '@/components/ui/StatusBadge';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface ProblemCardProps {
  problem: Problem;
  index?: number;
}

export default function ProblemCard({ problem, index = 0 }: ProblemCardProps) {
  const [votes, setVotes] = useState(problem.votes);
  const [voted, setVoted] = useState(false);
  const [voting, setVoting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fingerprint, setFingerprint] = useState('');
  const category = CATEGORIES.find((c) => c.value === problem.category);

  useEffect(() => {
    // Check prior vote
    if (localStorage.getItem(`voted_${problem._id}`)) setVoted(true);

    // Load fingerprint lazily
    const loadFp = async () => {
      try {
        const FingerprintJS = (await import('@fingerprintjs/fingerprintjs')).default;
        const fp = await FingerprintJS.load();
        const result = await fp.get();
        setFingerprint(result.visitorId);
      } catch {
        setFingerprint(Math.random().toString(36).substring(2));
      }
    };
    loadFp();
  }, [problem._id]);

  const handleVote = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (voted || voting || !fingerprint) return;
    setVoting(true);

    try {
      const res = await fetch(`/api/problems/${problem._id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fingerprint }),
      });
      const data = await res.json();
      if (data.success) {
        setVotes(data.data.votes);
        setVoted(true);
        localStorage.setItem(`voted_${problem._id}`, '1');
      } else if (data.error?.includes('already')) {
        setVoted(true);
        localStorage.setItem(`voted_${problem._id}`, '1');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setVoting(false);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/problems/${problem._id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -6 }}
      className="glass-card cursor-pointer overflow-hidden group"
      style={{ transition: 'box-shadow 0.3s ease, border-color 0.3s ease' }}
    >
      {/* Clickable body — opens detail */}
      <Link href={`/problems/${problem._id}`} className="block p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="category-chip text-xs">{category?.icon} {problem.category}</span>
          <StatusBadge status={problem.status} />
        </div>

        {/* Title */}
        <h3 className="font-semibold text-base mb-2 line-clamp-2 leading-snug" style={{ color: '#FFFFFF' }}>
          {problem.title}
        </h3>

        {/* Description */}
        <p className="text-sm line-clamp-3 mb-4 leading-relaxed" style={{ color: '#6B7280' }}>
          {problem.description}
        </p>





        {/* Author + contact */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: '#4B5563' }}>
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex items-center gap-1 whitespace-nowrap"><User className="w-3 h-3" />{problem.name}</span>
            <span className="flex items-center gap-1 whitespace-nowrap"><Clock className="w-3 h-3" />{timeAgo(problem.createdAt)}</span>
          </div>
          <span
            className="text-xs px-2 py-1 rounded-lg flex-shrink-0 max-w-[120px] truncate"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', color: '#60A5FA', }}
            title={problem.contact}
          >
            {problem.contactType === 'email' ? '📧' : problem.contactType === 'phone' ? '📱' : '🅾'} {problem.contact}
          </span>
        </div>
      </Link>




      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(16, 185, 129, 0.55)', margin: '0 24px' }} />

      {/* Action bar — vote is functional HERE, comment scrolls to #comments */}
      <div className="flex items-center gap-2 p-4">

        {/* VOTE BUTTON — works inline, no page navigation */}
        <motion.button
          whileHover={!voted ? { scale: 1.06 } : {}}
          whileTap={!voted ? { scale: 0.93 } : {}}
          onClick={handleVote}
          disabled={voted || voting}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-bold transition-all"
          style={{
            background: voted ? 'rgba(139,92,246,0.18)' : 'rgba(139,92,246,0.08)',
            border: `1px solid ${voted ? 'rgba(139,92,246,0.55)' : 'rgba(139,92,246,0.2)'}`,
            color: voted ? '#A78BFA' : '#E9D5FF',
            cursor: voted ? 'default' : 'pointer',
            boxShadow: voted ? '0 0 12px rgba(139,92,246,0.2)' : 'none',
          }}
        >
          {voting ? (
            <LoadingSpinner size={14} />
          ) : (
            <ThumbsUp
              className="w-3.5 h-3.5"
              fill={voted ? '#A78BFA' : 'none'}
              style={{ color: voted ? '#A78BFA' : '#E9D5FF' }}
            />
          )}
          <span>{votes}</span>
          {voted && <span className="text-xs opacity-75">✓</span>}
        </motion.button>

        {/* COMMENT — links to problem detail with #comments anchor */}
        <Link
          href={`/problems/${problem._id}#comments`}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{
            background: 'rgba(59,130,246,0.08)',
            border: '1px solid rgba(59,130,246,0.2)',
            color: '#60A5FA',
          }}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>{problem.commentCount}</span>
        </Link>

        {/* SHARE */}
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.93 }}
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{
            background: 'rgba(107,114,128,0.08)',
            border: '1px solid rgba(107,114,128,0.2)',
            color: copied ? '#A78BFA' : '#6B7280',
          }}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copied ? 'Copied!' : 'Share'}</span>
        </motion.button>

      </div>
    </motion.div>
  );
}
