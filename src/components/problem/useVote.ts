'use client';

import { useCallback, useEffect, useState } from 'react';

async function getFingerprint(): Promise<string> {
  try {
    const stored = window.localStorage.getItem('ph_fingerprint');
    if (stored) return stored;
    const FingerprintJS = (await import('@fingerprintjs/fingerprintjs')).default;
    const fp = await FingerprintJS.load();
    const result = await fp.get();
    const id = result.visitorId || Math.random().toString(36).slice(2);
    window.localStorage.setItem('ph_fingerprint', id);
    return id;
  } catch {
    return Math.random().toString(36).slice(2);
  }
}

/** One "me too" vote per person per problem. Same API + storage keys as before. */
export function useVote(problemId: string, initialVotes: number) {
  const [votes, setVotes] = useState(initialVotes);
  const [voted, setVoted] = useState(false);
  const [justVoted, setJustVoted] = useState(false);
  const [voting, setVoting] = useState(false);
  const [fingerprint, setFingerprint] = useState('');

  useEffect(() => {
    setVotes(initialVotes);
    setJustVoted(false);
    setVoted(!!localStorage.getItem(`voted_${problemId}`));
    let alive = true;
    getFingerprint().then((id) => alive && setFingerprint(id));
    return () => { alive = false; };
  }, [problemId, initialVotes]);

  const vote = useCallback(async () => {
    if (voted || voting) return;
    setVoting(true);
    try {
      const fp = fingerprint || (await getFingerprint());
      const res = await fetch(`/api/problems/${problemId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fingerprint: fp }),
      });
      const data = await res.json();
      if (data.success) {
        setVotes(data.data.votes);
        setVoted(true);
        setJustVoted(true);
        localStorage.setItem(`voted_${problemId}`, '1');
      } else if (data.error?.includes('already')) {
        setVoted(true);
        localStorage.setItem(`voted_${problemId}`, '1');
      }
    } catch (err) {
      console.error('Vote error:', err);
    } finally {
      setVoting(false);
    }
  }, [voted, voting, fingerprint, problemId]);

  return { votes, voted, justVoted, voting, vote, ready: !!fingerprint };
}
