'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { problemSchema, ProblemInput } from '@/lib/utils/validation';
import { CATEGORIES } from '@/lib/constants';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { Field, Notice } from '@/components/ui/Field';

const CONTACTS = [
  { value: 'email', label: 'Email', placeholder: 'you@example.com' },
  { value: 'phone', label: 'Phone', placeholder: '+91 98765 43210' },
  { value: 'instagram', label: 'Instagram', placeholder: '@yourusername' },
] as const;

export default function SubmitForm() {
  const router = useRouter();
  const [fingerprint, setFingerprint] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProblemInput>({
    resolver: zodResolver(problemSchema),
    defaultValues: { contactType: 'email' },
  });

  const contactType = watch('contactType');
  const description = watch('description') || '';
  const solutionIdea = watch('solutionIdea') || '';
  const title = watch('title') || '';

  useEffect(() => {
    const loadFp = async () => {
      try {
        const FingerprintJS = (await import('@fingerprintjs/fingerprintjs')).default;
        const fp = await FingerprintJS.load();
        const result = await fp.get();
        setFingerprint(result.visitorId);
      } catch {
        setFingerprint(Math.random().toString(36).substring(2));
      }
    };
    loadFp();
  }, []);

  const onSubmit = async (data: ProblemInput) => {
    setSubmitting(true);
    setServerError('');
    try {
      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, fingerprint, honeypot: '' }),
      });
      const result = await res.json();
      if (result.success) {
        router.push(`/submit/success?id=${result.data.problemId}&token=${result.data.editToken}`);
      } else {
        setServerError(result.error || 'Submission failed. Please try again.');
      }
    } catch {
      setServerError('Network error. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const current = CONTACTS.find((c) => c.value === contactType) ?? CONTACTS[0];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(onSubmit)(e);
      }}
      className="space-y-8"
      noValidate
    >
      <input type="text" {...register('honeypot')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <Field label="Your name" htmlFor="f-name" required error={errors.name?.message}>
        <input id="f-name" {...register('name')} placeholder="Riya Sharma" className="field" maxLength={50} autoComplete="name" aria-invalid={!!errors.name} />
      </Field>

      <Field
        label="Problem title"
        htmlFor="f-title"
        required
        hint="One clear sentence. 10 to 100 characters."
        error={errors.title?.message}
        counter={<span className={title.length > 90 ? 'font-bold text-signal' : ''}>{title.length}/100</span>}
      >
        <input id="f-title" {...register('title')} placeholder="Why can’t I compare local electrician prices before booking?" className="field" maxLength={100} aria-invalid={!!errors.title} />
      </Field>

      <Field label="Category" htmlFor="f-category" required error={errors.category?.message}>
        <select id="f-category" {...register('category')} className="field" aria-invalid={!!errors.category}>
          <option value="">Choose a category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
      </Field>

      <Field
        label="Describe the problem"
        htmlFor="f-desc"
        required
        hint="When does it happen, how often, and what does it cost you?"
        error={errors.description?.message}
        counter={`${description.length} characters`}
      >
        <textarea id="f-desc" {...register('description')} className="field min-h-[160px]" aria-invalid={!!errors.description} />
      </Field>

      <Field
        label="Got an idea for a fix?"
        htmlFor="f-idea"
        error={errors.solutionIdea?.message}
        counter={<span className={solutionIdea.length > 450 ? 'font-bold text-signal' : ''}>{solutionIdea.length}/500</span>}
      >
        <textarea id="f-idea" {...register('solutionIdea')} className="field min-h-[100px]" maxLength={500} />
      </Field>

      <fieldset>
        <legend className="mb-1.5 text-[0.95rem] font-bold">How can builders reach you? <span className="text-signal" aria-hidden="true">*</span></legend>
        <p className="mb-3 text-sm text-ink-60">This is shown publicly on your post.</p>
        <div role="radiogroup" className="mb-3 grid grid-cols-3 gap-2">
          {CONTACTS.map((c) => {
            const on = contactType === c.value;
            return (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => { setValue('contactType', c.value); setValue('contact', ''); }}
                className={`min-h-[46px] rounded-lg border-2 border-ink px-3 text-[0.95rem] font-bold transition-colors ${on ? 'bg-ink text-white' : 'bg-white hover:bg-taxi'}`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <label htmlFor="f-contact" className="sr-only">{current.label}</label>
        <input id="f-contact" {...register('contact')} placeholder={current.placeholder} className="field" aria-invalid={!!errors.contact} inputMode={contactType === 'phone' ? 'tel' : contactType === 'email' ? 'email' : 'text'} />
        {errors.contact?.message && <p role="alert" className="mt-1.5 text-sm font-medium text-signal">{errors.contact.message}</p>}
      </fieldset>

      {serverError && <Notice tone="error">{serverError}</Notice>}

      <div>
        <button type="submit" disabled={submitting} className="btn btn-ink !min-h-[54px] w-full text-base">
          {submitting ? <><LoadingSpinner size={18} /> Publishing</> : 'Publish problem'}
        </button>
        <p className="mt-4 text-sm text-ink-60">
          You can post up to 3 problems an hour. By publishing, you agree to show your post and contact details publicly.
        </p>
      </div>
    </form>
  );
}
