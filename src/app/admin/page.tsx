'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';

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

  const statusColor = (status: Submission['status']) => {
    if (status === 'new') return 'text-yellow-400 border-yellow-400/30';
    if (status === 'reviewed') return 'text-blue-400 border-blue-400/30';
    if (status === 'resolved') return 'text-green-400 border-green-400/30';
    return 'text-gray-400';
  };

  const renderCard = (item: Submission) => (
    <div key={item._id} className="glass-card p-5">
      <div className="flex justify-between items-start mb-3 gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
          <p className="text-xs mt-1 text-[#6B7280]">
            Submitted: {new Date(item.createdAt).toLocaleString()}
          </p>
        </div>

        <span className={`text-xs px-2 py-1 rounded-full border ${statusColor(item.status)}`}>
          {item.status}
        </span>
      </div>

      <div className="grid gap-2 text-sm mb-4">
        {Object.entries(item.payload).map(([key, value]) => (
          <div key={key} className="bg-white/5 border border-white/10 rounded-lg p-3">
            <span className="text-gray-400 text-xs block mb-1">{key}</span>
            <span className="text-[#F3E8FF] break-words">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => updateStatus(item._id, 'reviewed')}
          className="glass-button text-xs px-3 py-1 rounded-lg"
        >
          Mark Reviewed
        </button>

        <button
          onClick={() => updateStatus(item._id, 'resolved')}
          className="glass-button text-xs px-3 py-1 rounded-lg"
        >
          Mark Resolved
        </button>

        <button
          onClick={() => deleteSubmission(item._id)}
          className="text-xs px-3 py-1 rounded-lg border border-red-500/40 text-red-400 hover:bg-red-500/10"
        >
          Delete
        </button>
      </div>
    </div>
  );

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-[#090b14]">
        <div className="glass-card p-6 w-full max-w-sm text-center">
          <h1 className="text-xl font-bold mb-4 text-white">Admin Access</h1>

          <input
            type="password"
            placeholder="Enter password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="glass-input mb-3"
          />

          {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

          <button
            onClick={handleLogin}
            className="glass-button-primary w-full py-2 rounded-xl"
          >
            Enter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#090b14] text-white">
      <BackgroundAnimation />
      <div className="relative z-10">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-sm text-gray-500">
                Review bug reports and change requests
              </p>
            </div>

            <button onClick={handleLogout} className="glass-button px-4 py-2 text-sm rounded-xl">
              Logout
            </button>
          </div>

          {/* TYPE TOGGLES */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => setActiveType('bug')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                activeType === 'bug'
                  ? 'bg-violet-500/15 border-violet-500/40 text-violet-400'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
            >
              Bug Reports ({submissions.filter((s) => s.kind === 'bug').length})
            </button>

            <button
              onClick={() => setActiveType('request')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                activeType === 'request'
                  ? 'bg-blue-500/15 border-blue-500/40 text-blue-400'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
            >
              Change Requests ({submissions.filter((s) => s.kind === 'request').length})
            </button>
          </div>

          {loading ? (
            <div className="glass-card p-6 text-center text-gray-400">
              Loading...
            </div>
          ) : currentItems.length === 0 ? (
            <div className="glass-card p-6 text-center text-gray-500">
              No {activeType === 'bug' ? 'bug reports' : 'change requests'} yet.
            </div>
          ) : (
            <div className="grid gap-4">
              {currentItems.map(renderCard)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
