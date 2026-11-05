'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Layers } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StatusBadge from '@/components/ui/StatusBadge';
import { Problem, ProblemStatus } from '@/types';
import { STATUS_CONFIG } from '@/lib/constants';

const TRANSITIONS: Record<ProblemStatus, ProblemStatus[]> = {
  active: ['building', 'solved', 'closed'],
  building: ['solved', 'closed'],
  solved: ['closed'],
  closed: [],
};

export default function EditStatusPage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();

  const [problem, setProblem] = useState<Problem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<ProblemStatus | null>(null);
  const [updating, setUpdating] = useState(false);
  const [success, setSuccess] = useState(false);

  // Find problem by edit token via a search
  useEffect(() => {
    const find = async () => {
      setLoading(true);
      try {
        // We search for a problem with this token via a dedicated scan
        const res = await fetch(`/api/edit/${token}`);
        const data = await res.json();
        if (data.success && data.data) {
          setProblem(data.data);
        } else {
          setError('Invalid or expired edit link. Please make sure you copied the correct URL.');
        }
      } catch {
        setError('Failed to load problem. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    if (token) find();
  }, [token]);

  const handleUpdate = async () => {
    if (!selected || !problem) return;
    setUpdating(true);

    try {
      const res = await fetch(`/api/problems/${problem._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, status: selected }),
      });
      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setProblem((prev) => prev ? { ...prev, status: selected } : prev);
        setTimeout(() => router.push(`/problems/${problem._id}`), 2500);
      } else {
        setError(data.error || 'Failed to update status.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#090b14' }}>
        <LoadingSpinner size={48} />
      </div>
    );
  }

  if (error && !problem) {
    return (
      <div className="relative min-h-screen" style={{ background: '#090b14' }}>
        <BackgroundAnimation />
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
          <div className="glass-card p-8 text-center max-w-md">
            <p className="text-lg font-semibold mb-2" style={{ color: '#EF4444' }}>Invalid Edit Link</p>
            <p className="text-sm mb-6" style={{ color: '#6B7280' }}>{error}</p>
            <Link href="/" className="glass-button-primary px-6 py-3 rounded-xl text-sm inline-block">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }



  if (!problem) {
  return (
    <div className="relative min-h-screen" style={{ background: '#090b14' }}>
      <BackgroundAnimation />
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="glass-card p-8 text-center max-w-md">
          <p className="text-lg font-semibold mb-2" style={{ color: '#EF4444' }}>
            Problem not found
          </p>
          <p className="text-sm mb-6" style={{ color: '#6B7280' }}>
            This edit link is invalid or the problem no longer exists.
          </p>
          <Link href="/" className="glass-button-primary px-6 py-3 rounded-xl text-sm inline-block">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}



  const validTransitions = problem ? TRANSITIONS[problem.status] : [];

  return (
    <div className="relative min-h-screen" style={{ background: '#090b14' }}>
      <BackgroundAnimation />
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />

        <main className="max-w-lg mx-auto px-4 sm:px-6 py-12">
          <Link
            href={`/problems/${problem?._id}`}
            className="flex items-center gap-2 text-sm glass-button px-4 py-2 rounded-xl mb-8 w-fit"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to problem
          </Link>

          <div className="glass-card p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #A78BFA, #7C3AED)', boxShadow: '0 0 20px rgba(139,92,246,0.3)' }}
              >
                <Layers className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg" style={{ color: '#FFFFFF' }}>Update Status</h1>
                <p className="text-xs" style={{ color: '#6B7280' }}>Let the community know what&apos;s happening</p>
              </div>
            </div>

            {/* Problem title */}
            <div
              className="p-4 rounded-xl mb-6"
              style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.15)' }}
            >
              <p className="text-xs mb-1" style={{ color: '#6B7280' }}>Your problem</p>
              <p className="font-semibold text-sm" style={{ color: '#FFFFFF' }}>
                &ldquo;{problem?.title}&rdquo;
              </p>
              <div className="mt-2">
                <StatusBadge status={problem.status} />
              </div>
            </div>

            {success ? (
              <div className="text-center py-6">
                <CheckCircle className="w-12 h-12 mx-auto mb-3" style={{ color: '#A78BFA' }} />
                <p className="font-bold text-lg mb-1" style={{ color: '#FFFFFF' }}>Status Updated!</p>
                <p className="text-sm" style={{ color: '#6B7280' }}>Redirecting to your problem...</p>
              </div>
            ) : validTransitions.length === 0 ? (
              <div className="text-center py-6">
                <p className="font-semibold mb-2" style={{ color: '#6B7280' }}>No further status updates available.</p>
                <p className="text-sm" style={{ color: '#4B5563' }}>This problem is already {problem?.status}.</p>
              </div>
            ) : (
              <>
                <p className="text-sm font-semibold mb-4" style={{ color: '#E9D5FF' }}>Update to:</p>
                <div className="grid grid-cols-1 gap-3 mb-6">
                  {validTransitions.map((s) => {
                    const cfg = STATUS_CONFIG[s];
                    const isSelected = selected === s;

                    return (
                      <button
                        key={s}
                        onClick={() => setSelected(s)}
                        className="p-4 rounded-xl text-left transition-all"
                        style={{
                          background: isSelected ? cfg.bg : 'rgba(139,92,246,0.03)',
                          border: isSelected ? `2px solid ${cfg.border}` : '1px solid rgba(139,92,246,0.1)',
                          cursor: 'pointer',
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ background: cfg.color, boxShadow: isSelected ? `0 0 8px ${cfg.color}` : 'none' }}
                          />
                          <div>
                            <p className="font-bold text-sm" style={{ color: cfg.color }}>{cfg.label}</p>
                            <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>
                              {s === 'building' && 'A builder has started working on this problem'}
                              {s === 'solved' && 'This problem has been solved or a solution exists'}
                              {s === 'closed' && 'This problem is no longer relevant or active'}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {error && (
                  <p className="text-sm mb-4 p-3 rounded-xl" style={{ color: '#EF4444', background: 'rgba(239,68,68,0.1)' }}>
                    {error}
                  </p>
                )}

                <button
                  onClick={handleUpdate}
                  disabled={!selected || updating}
                  className="w-full glass-button-primary flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold"
                  style={{ opacity: !selected ? 0.5 : 1 }}
                >
                  {updating ? <><LoadingSpinner size={18} /> Updating...</> : 'Confirm Update'}
                </button>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
