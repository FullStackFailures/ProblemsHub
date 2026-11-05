'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function ShareButton({ problemId }: { problemId: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/problems/${problemId}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'ProblemsHub - Check this problem', url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // cancelled or not supported
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-2 text-sm glass-button px-4 py-2 rounded-xl transition-all"
      style={{ color: copied ? '#A78BFA' : undefined }}
    >
      {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
      {copied ? 'Copied!' : 'Share'}
    </button>
  );
}
