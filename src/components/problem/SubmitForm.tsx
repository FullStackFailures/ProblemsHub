'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Phone, Instagram, ChevronDown, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { problemSchema, ProblemInput } from '@/lib/utils/validation';
import { CATEGORIES } from '@/lib/constants';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { HoverButton } from '@/components/ui/hover-glow-button';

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

  const contactPlaceholders: Record<string, string> = {
    email: 'you@example.com',
    phone: '+91 9876543210',
    instagram: '@yourusername',
  };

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
        router.push(
          `/submit/success?id=${result.data.problemId}&token=${result.data.editToken}`
        );
      } else {
        setServerError(result.error || 'Submission failed. Please try again.');
      }
    } catch {
      setServerError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldLabel = (text: string, required?: boolean) => (
    <label className="block text-sm font-semibold mb-2" style={{ color: '#E9D5FF' }}>
      {text}
      {required && <span style={{ color: '#EF4444' }}> *</span>}
    </label>
  );

  const errorMsg = (msg?: string) =>
    msg ? (
      <p className="text-xs mt-1.5 flex items-center gap-1" style={{ color: '#EF4444' }}>
        ⚠ {msg}
      </p>
    ) : null;

  return (
    <form
  onSubmit={(e) => {
    e.preventDefault();              // 🚫 stop default form submit
    handleSubmit(onSubmit)(e);       // ✅ run your react-hook-form submit
}} className="space-y-6">
      {/* Honeypot */}
      <input type="text" {...register('honeypot')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

      {/* Name */}
      <div>
        {fieldLabel('Your Name', true)}
        <input
          {...register('name')}
          placeholder="John Doe"
          className="glass-input"
          maxLength={50}
        />
        {errorMsg(errors.name?.message)}
      </div>

      {/* Contact Method */}
      <div>
        {fieldLabel('How can builders reach you?', true)}
        <div className="grid grid-cols-3 gap-3 mb-3">
          {(['email', 'phone', 'instagram'] as const).map((type) => {
            const icons = { email: Mail, phone: Phone, instagram: Instagram };
            const Icon = icons[type];
            const labels = { email: 'Email', phone: 'Phone', instagram: 'Instagram' };
            const selected = contactType === type;

            return (
              <button
                key={type}
                type="button"
                onClick={() => { setValue('contactType', type); setValue('contact', ''); }}
                className="glass-card p-3 flex flex-col items-center gap-2 transition-all"
                style={{
                  border: selected
                    ? '1px solid rgba(139,92,246,0.6)'
                    : '1px solid rgba(139,92,246,0.15)',
                  background: selected ? 'rgba(139,92,246,0.12)' : 'rgba(139,92,246,0.03)',
                  cursor: 'pointer',
                }}
              >
                <Icon className="w-5 h-5" style={{ color: selected ? '#A78BFA' : '#6B7280' }} />
                <span className="text-xs font-semibold" style={{ color: selected ? '#A78BFA' : '#6B7280' }}>
                  {labels[type]}
                </span>
              </button>
            );
          })}
        </div>
        <input
          {...register('contact')}
          placeholder={contactPlaceholders[contactType]}
          className="glass-input"
        />
        {errorMsg(errors.contact?.message)}
      </div>

      {/* Category */}
      <div>
        {fieldLabel('Category', true)}
        <div className="relative">
          <select
            {...register('category')}
            className="glass-input appearance-none pr-10"
          >
            <option value="">Select a category...</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.icon} {cat.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
            style={{ color: '#6B7280' }}
          />
        </div>
        {errorMsg(errors.category?.message)}
      </div>

      {/* Title */}
      <div>
        {fieldLabel('Problem Title', true)}
        <input
          {...register('title')}
          placeholder="Keep it short and clear"
          className="glass-input"
          maxLength={100}
        />
        <div className="flex justify-between items-center mt-1">
          {errorMsg(errors.title?.message)}
          <span className="text-xs ml-auto" style={{ color: title.length > 90 ? '#F59E0B' : '#4B5563' }}>
            {title.length}/100
          </span>
        </div>
      </div>

      {/* Description */}
      <div>
        {fieldLabel('Describe the Problem', true)}
        <textarea
          {...register('description')}
          placeholder="Explain in detail — when does it happen, how often, what impact does it have? No character limit."
          className="glass-textarea"
          style={{ minHeight: '140px' }}
        />
        {errorMsg(errors.description?.message)}
        <p className="text-xs mt-1" style={{ color: '#4B5563' }}>
          {description.length} characters
        </p>
      </div>

      {/* Solution Idea */}
      <div>
        {fieldLabel('Got a Solution Idea? (Optional)')}
        <textarea
          {...register('solutionIdea')}
          placeholder="Share your thoughts on how to fix this..."
          className="glass-textarea"
          style={{ minHeight: '90px' }}
          maxLength={500}
        />
        {errorMsg(errors.solutionIdea?.message)}
        <span className="text-xs" style={{ color: solutionIdea.length > 450 ? '#F59E0B' : '#4B5563' }}>
          {solutionIdea.length}/500
        </span>
      </div>

      {/* Server error */}
      {serverError && (
        <div
          className="p-4 rounded-xl text-sm"
          style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444' }}
        >
          {serverError}
        </div>
      )}

      {/* Rate limit notice */}
      <div
        className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs"
        style={{
          background: 'rgba(59,130,246,0.15)',
          border: '1px solid rgba(96, 165, 250, 1)',
          color: '#6B7280',
        }}
      >
        <span style={{ color: '#60A5FA' }}>⏱</span>
        Each user can publish up to <strong style={{ color: '#60A5FA', margin: '0 3px' }}>3 problems per hour</strong>
      </div>

      {/* Submit */}
      <HoverButton
        onClick={handleSubmit(onSubmit)}
        disabled={submitting}
        glowColor="#A78BFA"
        backgroundColor="rgba(139,92,246,0.05)"
      >
        {submitting ? (
          <div className="flex items-center gap-2">
            <LoadingSpinner size={18} />
            <span>Publishing...</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5" />
            <span>PUBLISH PROBLEM</span>
          </div>
        )}
      </HoverButton>

      <p className="text-xs text-center" style={{ color: '#4B5563' }}>
        By submitting, you agree to share your problem & contact information publicly.
      </p>
    </form>
  );
}
