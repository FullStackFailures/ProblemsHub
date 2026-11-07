'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { Notice } from '@/components/ui/Field';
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
      <div className="flex min-h-[50vh] items-center justify-center text-ink-60">
        <LoadingSpinner size={36} />
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <h1 className="text-4xl font-extrabold">This edit link doesn’t work.</h1>
        <p className="mt-3 text-lg text-ink-80">{error || 'The link is invalid or the problem no longer exists. Check that you copied the whole URL.'}</p>
        <Link href="/problems" className="btn btn-ink mt-6">Browse problems</Link>
      </div>
    );
  }

  const validTransitions = TRANSITIONS[problem.status];
  const DESCRIPTIONS: Partial<Record<ProblemStatus, string>> = {
    building: 'A builder has started working on this problem.',
    solved: 'This problem has been solved, or a solution exists.',
    closed: 'This problem is no longer relevant.',
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 md:py-20">
      <Link href={`/problems/${problem._id}`} className="inline-flex items-center gap-2 text-sm font-bold hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to your problem
      </Link>

      <h1 className="mt-6 text-[clamp(2.4rem,6vw,4rem)] font-extrabold">Update status</h1>
      <p className="mt-3 text-lg text-ink-80">Let the community know where this problem stands.</p>

      <div className="mt-8 border-2 border-ink bg-cloud p-5">
        <p className="text-sm text-ink-60">Your problem</p>
        <p className="mt-1 font-display text-xl font-extrabold leading-snug">{problem.title}</p>
        <div className="mt-3"><StatusBadge status={problem.status} /></div>
      </div>

      {success ? (
        <div className="mt-8">
          <Notice tone="success">
            <span className="inline-flex items-center gap-2 font-bold"><Check className="h-4 w-4" /> Status updated.</span> Taking you back to your problem…
          </Notice>
        </div>
      ) : validTransitions.length === 0 ? (
        <p className="mt-8 text-lg text-ink-80">This problem is already {STATUS_CONFIG[problem.status].label.toLowerCase()}, so there are no further updates.</p>
      ) : (
        <fieldset className="mt-8">
          <legend className="mb-3 text-lg font-extrabold">Change status to</legend>
          <div role="radiogroup" className="space-y-3">
            {validTransitions.map((s) => {
              const cfg = STATUS_CONFIG[s];
              const on = selected === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSelected(s)}
                  className={`flex w-full items-start gap-4 border-2 border-ink p-4 text-left transition-colors ${on ? 'bg-taxi' : 'bg-white hover:bg-taxi-soft'}`}
                >
                  <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-ink ${on ? 'bg-ink' : 'bg-white'}`}>
                    {on && <span className="h-2 w-2 rounded-full bg-taxi" />}
                  </span>
                  <span>
                    <span className="block font-bold">{cfg.label}</span>
                    <span className="block text-sm text-ink-80">{DESCRIPTIONS[s]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {error && <div className="mt-4"><Notice tone="error">{error}</Notice></div>}

          <button type="button" onClick={handleUpdate} disabled={!selected || updating} className="btn btn-ink mt-6 w-full !min-h-[52px]">
            {updating ? <><LoadingSpinner size={18} /> Updating</> : 'Confirm update'}
          </button>
        </fieldset>
      )}
    </div>
  );
}
