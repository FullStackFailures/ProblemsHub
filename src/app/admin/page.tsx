'use client';

import { useEffect, useState } from 'react';

type Submission = {
  _id: string;
  kind: 'bug' | 'request';
  title: string;
  payload: Record<string, string>;
  status: 'new' | 'reviewed' | 'resolved';
  createdAt: string;
};

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASS || '';

export default function AdminPage() {
  const [input, setInput] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeType, setActiveType] = useState<'bug' | 'request'>('bug');

  useEffect(() => {
    const saved = localStorage.getItem('admin_auth');
    if (saved === 'true') setAuthenticated(true);
  }, []);

  useEffect(() => {
    if (!authenticated) return;

    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/support/submissions');
        const data = await res.json();
        if (data.success) {
          setSubmissions(data.data.submissions || []);
        } else {
          setError('Failed to load submissions.');
        }
      } catch {
        setError('Failed to load submissions.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [authenticated]);

  const handleLogin = () => {
    if (input === ADMIN_PASSWORD) {
      localStorage.setItem('admin_auth', 'true');
      setAuthenticated(true);
      setError('');
    } else {
      setError('Wrong password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    setAuthenticated(false);
    setInput('');
    setSubmissions([]);
  };

  const updateStatus = async (id: string, status: Submission['status']) => {
    try {
      const res = await fetch('/api/support/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to update status');

      setSubmissions((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );
    } catch {
      alert('Failed to update status');
    }
  };

  const deleteSubmission = async (id: string) => {
    if (!confirm('Delete this submission?')) return;

    try {
      const res = await fetch(`/api/support/submissions?id=${id}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Delete failed');

      setSubmissions((prev) => prev.filter((item) => item._id !== id));
    } catch {
      alert('Delete failed');
    }
  };

  const currentItems = submissions.filter((item) => item.kind === activeType);

  const STATUS_STYLE: Record<Submission['status'], string> = {
    new: 'bg-taxi text-ink',
    reviewed: 'bg-cloud text-ink',
    resolved: 'bg-leaf-soft text-[#0F6B3A]',
  };

  const renderCard = (item: Submission) => (
    <li key={item._id} className="border-2 border-ink bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-extrabold leading-snug">{item.title}</h3>
          <p className="mt-1 text-sm text-ink-60">Sent {new Date(item.createdAt).toLocaleString('en-IN')}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-bold capitalize ${STATUS_STYLE[item.status]}`}>{item.status}</span>
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {Object.entries(item.payload).map(([key, value]) => (
          <div key={key} className="rounded-lg bg-cloud p-3">
            <dt className="text-xs font-bold capitalize text-ink-60">{key}</dt>
            <dd className="mt-0.5 break-words text-[0.95rem]">{value || 'Not provided'}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => updateStatus(item._id, 'reviewed')} className="btn btn-line !min-h-[40px] !px-4 text-sm">Mark reviewed</button>
        <button type="button" onClick={() => updateStatus(item._id, 'resolved')} className="btn btn-line !min-h-[40px] !px-4 text-sm">Mark resolved</button>
        <button type="button" onClick={() => deleteSubmission(item._id)} className="btn !min-h-[40px] !border-signal !px-4 text-sm !text-signal hover:!bg-signal-soft">Delete</button>
      </div>
    </li>
  );

  if (!authenticated) {
    return (
      <div className="bg-cloud">
        <div className="mx-auto max-w-md px-4 py-20 sm:px-6 md:py-28">
          <h1 className="text-4xl font-extrabold">Admin</h1>
          <p className="mt-2 text-ink-80">Enter the password to review bug reports and suggestions.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); handleLogin(); }}
            className="mt-8 space-y-4 border-2 border-ink bg-white p-6 shadow-stamp"
          >
            <div>
              <label htmlFor="admin-pass" className="mb-1.5 block text-sm font-bold">Password</label>
              <input id="admin-pass" type="password" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="current-password" className="field" />
              {error && <p role="alert" className="mt-1.5 text-sm font-medium text-signal">{error}</p>}
            </div>
            <button type="submit" className="btn btn-ink w-full">Enter</button>
          </form>
        </div>
      </div>
    );
  }

  const bugCount = submissions.filter((s) => s.kind === 'bug').length;
  const reqCount = submissions.filter((s) => s.kind === 'request').length;
  const tabs = [
    { key: 'bug' as const, label: 'Bug reports', n: bugCount },
    { key: 'request' as const, label: 'Suggestions', n: reqCount },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold">Admin</h1>
          <p className="mt-2 text-ink-80">Review bug reports and suggestions from users.</p>
        </div>
        <button type="button" onClick={handleLogout} className="btn btn-line !min-h-[40px] text-sm">Log out</button>
      </div>

      <div role="tablist" aria-label="Submission type" className="mt-8 flex gap-2 border-b-2 border-ink">
        {tabs.map((t) => {
          const on = activeType === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActiveType(t.key)}
              className={`-mb-[2px] border-2 border-b-0 px-5 py-3 font-bold ${on ? 'border-ink bg-taxi' : 'border-transparent hover:bg-cloud'}`}
            >
              {t.label} ({t.n})
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {loading ? (
          <p className="py-12 text-ink-60">Loading…</p>
        ) : currentItems.length === 0 ? (
          <p className="py-12 text-lg text-ink-80">No {activeType === 'bug' ? 'bug reports' : 'suggestions'} yet.</p>
        ) : (
          <ul className="space-y-5">{currentItems.map(renderCard)}</ul>
        )}
      </div>
    </div>
  );
}
