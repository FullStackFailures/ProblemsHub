import { ProblemStatus } from '@/types';
import { STATUS_CONFIG } from '@/lib/constants';

interface StatusBadgeProps {
  status: ProblemStatus;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className="status-badge"
      style={{
        color: config.color,
        background: config.bg,
        border: `1px solid ${config.border}`,
        fontSize: size === 'sm' ? '0.7rem' : '0.8rem',
        padding: size === 'sm' ? '3px 8px' : '5px 12px',
      }}
    >
      <span
        className="inline-block w-1.5 h-1.5 rounded-full"
        style={{ background: config.color, boxShadow: `0 0 6px ${config.color}` }}
      />
      {config.label}
    </span>
  );
}
