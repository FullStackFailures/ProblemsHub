'use client';

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';

export default function ShareButton({
  path,
  label = 'Share',
  title = 'ProblemsHub',
  className = 'btn btn-line',
}: {
  path?: string;
  label?: string;
  title?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}${path ?? window.location.pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      /* cancelled */
    }
  };

  return (
    <button type="button" onClick={share} className={className}>
      {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      <span aria-live="polite">{copied ? 'Link copied' : label}</span>
    </button>
  );
}
