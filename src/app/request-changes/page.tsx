'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Wand2, Sparkles, Send } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';

export default function RequestChangesPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      type: String(formData.get('type') || '').trim(),
      priority: String(formData.get('priority') || '').trim(),
      summary: String(formData.get('summary') || '').trim(),
      details: String(formData.get('details') || '').trim(),
      contact: String(formData.get('contact') || '').trim(),
    };

    try {
      const res = await fetch('/api/support/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'request',
          title: String(formData.get('title') || '').trim(),
          payload,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to submit request.');
      } else {
        setSuccess(true);
        form.reset();
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#090b14] text-white">
      <BackgroundAnimation />
      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 glass-button px-4 py-2 rounded-xl text-sm mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>

          <section className="glass-card rounded-2xl border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-500/15 border border-blue-500/20">
                <Wand2 className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Suggest Changes</h1>
                <p className="text-sm text-[#6B7280]">Suggest features, improvements, or product updates.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4">
              <input name="title" required placeholder="Request title" className="glass-input" />

              <div className="grid gap-4 sm:grid-cols-2">
                <select name="type" required className="glass-input">
                  <option value="">Suggestion type</option>
                  <option value="feature">New Feature</option>
                  <option value="improvement">Improvement</option>
                  <option value="workflow">Workflow change</option>
                  <option value="design">Design update</option>
                  <option value="performance">Performance</option>
                </select>

                <select name="priority" required className="glass-input">
                  <option value="">Priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <textarea name="summary" required rows={3} placeholder="Short summary" className="glass-input" />
              <textarea name="details" required rows={5} placeholder="Describe the change/update and why it matters" className="glass-input" />
              <input name="contact" placeholder="Optional contact email" className="glass-input" />

              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-[#9CA3AF]">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 mt-0.5 text-blue-400" />
                  <p>
                    Best suggestion include the problem, the desired outcome, and a concrete example.
                  </p>
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}
              {success && <p className="text-sm text-violet-400">Change request submitted successfully.</p>}

              <button
                type="submit"
                disabled={loading}
                className="glass-button-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
