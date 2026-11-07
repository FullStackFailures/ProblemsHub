'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Check, Copy, KeyRound } from 'lucide-react';
import ShareButton from '@/components/ui/ShareButton';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const token = searchParams.get('token');
  const [copied, setCopied] = useState(false);

  if (!id || !token) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
        <h1 className="text-4xl font-extrabold">Nothing to show here.</h1>
        <p className="mt-3 text-lg text-ink-80">This page opens after you publish a problem.</p>
        <Link href="/submit" className="btn btn-ink mt-6">Post a problem</Link>
      </div>
    );
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const editUrl = `${origin}/edit/${token}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(editUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      /* user can select the text manually */
    }
  };

  return (
    <div className="bg-taxi">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <h1 className="text-[clamp(2.8rem,7vw,5.5rem)] font-extrabold leading-[0.96]">Your problem is live.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">
          Share the link with people who feel the same. Every “me too” moves it up the list.
        </p>

        <div className="mt-10 border-2 border-ink bg-white p-6 shadow-stamp sm:p-8">
          <div className="flex items-start gap-3">
            <KeyRound className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-2xl font-extrabold">Save your private edit link</h2>
              <p className="mt-2 text-[0.97rem] text-ink-80">
                It’s the only way to mark your problem Being built or Solved. We can’t show it to you again.
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <code className="min-w-0 flex-1 break-all rounded-lg bg-cloud px-4 py-3 text-sm">{editUrl}</code>
            <button type="button" onClick={copy} className="btn btn-ink">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href={`/problems/${id}`} className="btn btn-ink">View your problem</Link>
          <ShareButton path={`/problems/${id}`} title="My problem on ProblemsHub" label="Share it" className="btn btn-line" />
          <Link href="/submit" className="text-[0.97rem] font-bold underline decoration-2 underline-offset-4">Post another</Link>
        </div>
      </div>
    </div>
  );
}
