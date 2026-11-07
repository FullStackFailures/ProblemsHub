import { ReactNode } from 'react';

export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  counter,
  children,
}: {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  counter?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[0.95rem] font-bold">
        {label}
        {required ? <span className="text-signal" aria-hidden="true"> *</span> : <span className="ml-1 font-medium text-ink-60">(optional)</span>}
      </label>
      {hint && <p className="mb-2 text-sm text-ink-60">{hint}</p>}
      {children}
      {(error || counter) && (
        <div className="mt-1.5 flex items-start justify-between gap-3 text-sm">
          <p role={error ? 'alert' : undefined} className="font-medium text-signal">{error}</p>
          {counter && <span className="ml-auto shrink-0 tabular-nums text-ink-60">{counter}</span>}
        </div>
      )}
    </div>
  );
}

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'error' | 'success'; children: ReactNode }) {
  const styles = {
    info: 'bg-taxi-soft border-taxi-deep',
    error: 'bg-signal-soft border-signal text-[#8F1A17]',
    success: 'bg-leaf-soft border-leaf text-[#0F6B3A]',
  }[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-lg border-l-4 px-4 py-3 text-[0.95rem] ${styles}`}>
      {children}
    </div>
  );
}
