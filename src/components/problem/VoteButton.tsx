'use client';

import { useState, useEffect } from 'react';
import { ThumbsUp } from 'lucide-react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface VoteButtonProps {
  problemId: string;
  initialVotes: number;
  size?: 'sm' | 'lg';
}

export default function VoteButton({ problemId, initialVotes, size = 'lg' }: VoteButtonProps) {
  const [votes, setVotes] = useState(initialVotes);
  const [voted, setVoted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fingerprint, setFingerprint] = useState<string>('');

  useEffect(() => {
    // Check localStorage for prior vote
    const key = `voted_${problemId}`;
    if (localStorage.getItem(key)) setVoted(true);

    // Load fingerprint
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
  }, [problemId]);

  const handleVote = async () => {
    if (voted || loading || !fingerprint) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/problems/${problemId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fingerprint }),
      });
      const data = await res.json();

      if (data.success) {
        setVotes(data.data.votes);
        setVoted(true);
        localStorage.setItem(`voted_${problemId}`, '1');
      } else if (data.error?.includes('already voted')) {
        setVoted(true);
        localStorage.setItem(`voted_${problemId}`, '1');
      }
    } catch (err) {
      console.error('Vote error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (size === 'lg') {
    return (
      <button
        onClick={handleVote}
        disabled={voted || loading}
        className="w-full glass-card p-5 flex items-center gap-4 transition-all duration-300 text-left"
        style={{
          border: voted
            ? '1px solid rgba(139,92,246,0.6)'
            : '1px solid rgba(139,92,246,0.2)',
          background: voted
            ? 'rgba(139,92,246,0.12)'
            : 'rgba(139,92,246,0.05)',
          cursor: voted ? 'default' : 'pointer',
        }}
      >
        <div
          className="flex items-center justify-center w-14 h-14 rounded-xl flex-shrink-0"
          style={{
            background: voted ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.08)',
            border: '1px solid rgba(139,92,246,0.3)',
          }}
        >
          {loading ? (
            <LoadingSpinner size={24} />
          ) : (
            <ThumbsUp
              className="w-6 h-6"
              style={{ color: voted ? '#A78BFA' : '#6B7280' }}
              fill={voted ? '#A78BFA' : 'none'}
            />
          )}
        </div>
        <div>
          <div className="text-2xl font-bold" style={{ color: voted ? '#A78BFA' : '#FFFFFF' }}>
            {votes}
          </div>
          <div className="text-sm" style={{ color: voted ? '#A78BFA' : '#6B7280' }}>
            {voted ? 'You voted for this!' : 'This problem affects me too!'}
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={handleVote}
      disabled={voted || loading}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
      style={{
        background: voted ? 'rgba(139,92,246,0.15)' : 'rgba(139,92,246,0.08)',
        border: `1px solid ${voted ? 'rgba(139,92,246,0.5)' : 'rgba(139,92,246,0.2)'}`,
        color: voted ? '#A78BFA' : '#6B7280',
        cursor: voted ? 'default' : 'pointer',
      }}
    >
      {loading ? <LoadingSpinner size={14} /> : <ThumbsUp className="w-3.5 h-3.5" fill={voted ? '#A78BFA' : 'none'} />}
      <span>{votes}</span>
    </button>
  );
}
