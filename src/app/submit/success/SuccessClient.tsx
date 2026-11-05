'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Copy, Check, Eye, PlusCircle, AlertTriangle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const token = searchParams.get('token');
  const [copied, setCopied] = useState(false);

  const editUrl = `${window.location.origin}/edit/${token}`;
  const problemUrl = `${window.location.origin}/problems/${id}`;

  const handleCopyEdit = async () => {
    try {
      await navigator.clipboard.writeText(editUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // fallback: select the text
    }
  };

  if (!id || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#090b14' }}>
        <div className="glass-card p-8 text-center max-w-md mx-4">
          <p style={{ color: '#EF4444' }}>Invalid success page. No submission data found.</p>
          <Link href="/submit" className="glass-button-primary inline-block mt-4 px-6 py-3 rounded-xl text-sm">
            Try Again
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen" style={{ background: '#090b14' }}>
      <BackgroundAnimation />
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />

        <main className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
          {/* Success icon */}
          <div className="flex justify-center mb-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(139,92,246,0.15)',
                border: '2px solid rgba(139,92,246,0.5)',
                boxShadow: '0 0 40px rgba(139,92,246,0.3)',
              }}
            >
              <CheckCircle className="w-10 h-10" style={{ color: '#A78BFA' }} />
            </div>
          </div>

          <h1 className="text-3xl font-extrabold mb-3" style={{ color: '#FFFFFF' }}>
            Problem Published!
          </h1>
          <p className="mb-8" style={{ color: '#6B7280' }}>
            Your problem is now live and visible to builders. Spread the word to get more votes!
          </p>

          {/* Edit link — IMPORTANT */}
          <div
            className="glass-card p-6 mb-6 text-left"
            style={{ borderColor: 'rgba(245,158,11,0.4)', background: 'rgba(245,158,11,0.05)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" style={{ color: '#F59E0B' }} />
              <p className="font-bold text-sm" style={{ color: '#60a5fa' }}>
                Save this link — you won&apos;t see it again!
              </p>
            </div>
            <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
              Use this private link to update your problem status when a builder starts working on it or it gets solved.
            </p>

            <div
              className="flex items-center gap-2 p-3 rounded-xl mb-3"
              style={{ background: 'rgba(10,15,10,0.6)', border: '1px solid rgba(245,158,11,0.2)' }}
            >
              <span
                className="text-xs flex-1 break-all font-mono"
                style={{ color: '#E9D5FF' }}
              >
                {editUrl}
              </span>
              <button
                onClick={handleCopyEdit}
                className="flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: copied ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.1)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  color: copied ? '#A78BFA' : '#6B7280',
                }}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <p className="text-xs" style={{ color: '#60A5FA' }}>
              💡 Bookmark this page or save the link somewhere safe.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={problemUrl}
              className="glass-button flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
            >
              <Eye className="w-4 h-4" />
              View Your Problem
            </Link>
            <Link
              href="/submit"
              className="glass-button-primary flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
            >
              <PlusCircle className="w-4 h-4" />
              Add Another
            </Link>
          </div>

          <Link
            href="/problems"
            className="inline-block mt-6 text-sm underline underline-offset-4"
            style={{ color: '#4B5563' }}
          >
            Browse all problems
          </Link>
        </main>
      </div>
    </div>
  );
}
