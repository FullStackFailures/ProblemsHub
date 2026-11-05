'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bug, AlertTriangle, Paperclip, Send } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';

export default function ReportIssuePage() {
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
      category: String(formData.get('category') || '').trim(),
      severity: String(formData.get('severity') || '').trim(),
      steps: String(formData.get('steps') || '').trim(),
      expected: String(formData.get('expected') || '').trim(),
      actual: String(formData.get('actual') || '').trim(),
      browser: String(formData.get('browser') || '').trim(),
      contact: String(formData.get('contact') || '').trim(),
    };

    try {
      const res = await fetch('/api/support/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'bug',
          title: String(formData.get('title') || '').trim(),
          payload,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to submit bug report.');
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
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-violet-500/15 border border-violet-500/20">
                <Bug className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Report Issue / Bug</h1>
                <p className="text-sm text-[#6B7280]">Submit app bugs, broken flows, or visual issues.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4">
              <input name="title" required placeholder="Short issue title" className="glass-input" />

              <div className="grid gap-4 sm:grid-cols-2">
                <select name="category" required className="glass-input">
                  <option value="">Select area</option>
                  <option value="ui">UI / Layout</option>
                  <option value="auth">Auth / Access</option>
                  <option value="submission">Submission Flow</option>
                  <option value="comments">Comments</option>
                  <option value="pwa">PWA / Install</option>
                  <option value="other">Other</option>
                </select>

                <select name="severity" required className="glass-input">
                  <option value="">Severity</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              <textarea name="steps" required rows={4} placeholder="Whats' the Problem.?" className="glass-input" />
              <textarea name="expected" required rows={3} placeholder="Expected behavior" className="glass-input" />
              <textarea name="actual" required rows={3} placeholder="Actual behavior" className="glass-input" />
              <input name="browser" placeholder="Browser / device details" className="glass-input" />
              <input name="contact" placeholder="Optional contact email" className="glass-input" />

              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-[#9CA3AF]">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 text-amber-400" />
                  <p>
                    Keep it specific. Good reports include page name, exact action, and what went wrong.
                  </p>
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}
              {success && <p className="text-sm text-violet-400">Bug report submitted successfully.</p>}

              <button
                type="submit"
                disabled={loading}
                className="glass-button-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {loading ? 'Submitting...' : 'Submit Bug Report'}
              </button>
            </form>
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
