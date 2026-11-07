import { ProblemStatus } from '@/types';
import { STATUS_CONFIG } from '@/lib/constants';

export default function StatusBadge({ status, size = 'sm' }: { status: ProblemStatus; size?: 'sm' | 'md' }) {
  const c = STATUS_CONFIG[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full font-semibold"
      style={{
        color: c.color,
        background: c.bg,
        border: `1px solid ${c.border}`,
        fontSize: size === 'sm' ? '0.75rem' : '0.85rem',
        padding: size === 'sm' ? '2px 9px' : '4px 12px',
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
      {c.label}
    </span>
  );
}
