'use client';

import { useState } from 'react';
import SupportPage from '@/components/support/SupportPage';
import { Field, Notice } from '@/components/ui/Field';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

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
    const get = (k: string) => String(formData.get(k) || '').trim();

    const payload = {
      category: get('category'),
      severity: get('severity'),
      steps: get('steps'),
      expected: get('expected'),
      actual: get('actual'),
      browser: get('browser'),
      contact: get('contact'),
    };

    try {
      const res = await fetch('/api/support/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'bug', title: get('title'), payload }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to send the bug report.');
      } else {
        setSuccess(true);
        form.reset();
      }
    } catch {
      setError('Network error. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SupportPage
      title="Report a bug"
      intro="Something broken, confusing or ugly? Tell us and we’ll look at it."
      tips={[
        'Say which page you were on.',
        'Describe the exact thing you did before it went wrong.',
        'Tell us your browser and phone or laptop so we can reproduce it.',
      ]}
    >
      <form onSubmit={handleSubmit} className="space-y-7">
        <Field label="Short title" htmlFor="b-title" required>
          <input id="b-title" name="title" required className="field" placeholder="Vote button does nothing on Safari" />
        </Field>

        <div className="grid gap-7 sm:grid-cols-2">
          <Field label="Where did it happen?" htmlFor="b-cat" required>
            <select id="b-cat" name="category" required className="field" defaultValue="">
              <option value="" disabled>Choose an area</option>
              <option value="ui">Layout or design</option>
              <option value="auth">Access</option>
              <option value="submission">Posting a problem</option>
              <option value="comments">Comments</option>
              <option value="pwa">Installing the app</option>
              <option value="other">Something else</option>
            </select>
          </Field>
          <Field label="How bad is it?" htmlFor="b-sev" required>
            <select id="b-sev" name="severity" required className="field" defaultValue="">
              <option value="" disabled>Choose severity</option>
              <option value="low">Low. Annoying</option>
              <option value="medium">Medium. Gets in the way</option>
              <option value="high">High. Blocks me</option>
              <option value="critical">Critical. Site is broken</option>
            </select>
          </Field>
        </div>

        <Field label="What did you do?" htmlFor="b-steps" required hint="List the steps, in order.">
          <textarea id="b-steps" name="steps" required rows={4} className="field" />
        </Field>
        <Field label="What did you expect to happen?" htmlFor="b-exp" required>
          <textarea id="b-exp" name="expected" required rows={3} className="field" />
        </Field>
        <Field label="What happened instead?" htmlFor="b-act" required>
          <textarea id="b-act" name="actual" required rows={3} className="field" />
        </Field>
        <Field label="Browser and device" htmlFor="b-browser">
          <input id="b-browser" name="browser" className="field" placeholder="Chrome on Android 14" />
        </Field>
        <Field label="Email, if you want a reply" htmlFor="b-contact">
          <input id="b-contact" name="contact" type="email" className="field" placeholder="you@example.com" />
        </Field>

        {error && <Notice tone="error">{error}</Notice>}
        {success && <Notice tone="success">Thanks. Your bug report has been sent.</Notice>}

        <button type="submit" disabled={loading} className="btn btn-ink !min-h-[52px] w-full">
          {loading ? <><LoadingSpinner size={18} /> Sending</> : 'Send bug report'}
        </button>
      </form>
    </SupportPage>
  );
}
