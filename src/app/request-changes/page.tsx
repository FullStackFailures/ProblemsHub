'use client';

import { useState } from 'react';
import SupportPage from '@/components/support/SupportPage';
import { Field, Notice } from '@/components/ui/Field';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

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
    const get = (k: string) => String(formData.get(k) || '').trim();

    const payload = {
      type: get('type'),
      priority: get('priority'),
      summary: get('summary'),
      details: get('details'),
      contact: get('contact'),
    };

    try {
      const res = await fetch('/api/support/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'request', title: get('title'), payload }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to send your suggestion.');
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
      title="Suggest a change"
      intro="Want a feature, a better flow or a cleaner screen? Tell us what would make ProblemsHub more useful."
      tips={[
        'Start with the problem you’re running into, not the solution.',
        'Say who it would help and how often.',
        'Small, specific ideas are easiest for us to build.',
      ]}
    >
      <form onSubmit={handleSubmit} className="space-y-7">
        <Field label="Short title" htmlFor="r-title" required>
          <input id="r-title" name="title" required className="field" placeholder="Let me follow a problem and get updates" />
        </Field>

        <div className="grid gap-7 sm:grid-cols-2">
          <Field label="What kind of change?" htmlFor="r-type" required>
            <select id="r-type" name="type" required className="field" defaultValue="">
              <option value="" disabled>Choose a type</option>
              <option value="feature">New feature</option>
              <option value="improvement">Improvement</option>
              <option value="workflow">Workflow change</option>
              <option value="design">Design update</option>
              <option value="performance">Performance</option>
            </select>
          </Field>
          <Field label="How important is it?" htmlFor="r-priority" required>
            <select id="r-priority" name="priority" required className="field" defaultValue="">
              <option value="" disabled>Choose priority</option>
              <option value="low">Low. Nice to have</option>
              <option value="medium">Medium</option>
              <option value="high">High. I need this</option>
            </select>
          </Field>
        </div>

        <Field label="Summary" htmlFor="r-summary" required hint="Two sentences at most.">
          <textarea id="r-summary" name="summary" required rows={3} className="field" />
        </Field>
        <Field label="Details" htmlFor="r-details" required hint="What should change, and why does it matter?">
          <textarea id="r-details" name="details" required rows={5} className="field" />
        </Field>
        <Field label="Email, if you want a reply" htmlFor="r-contact">
          <input id="r-contact" name="contact" type="email" className="field" placeholder="you@example.com" />
        </Field>

        {error && <Notice tone="error">{error}</Notice>}
        {success && <Notice tone="success">Thanks. Your suggestion has been sent.</Notice>}

        <button type="submit" disabled={loading} className="btn btn-ink !min-h-[52px] w-full">
          {loading ? <><LoadingSpinner size={18} /> Sending</> : 'Send suggestion'}
        </button>
      </form>
    </SupportPage>
  );
}
