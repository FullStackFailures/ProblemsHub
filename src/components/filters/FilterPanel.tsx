'use client';

import { Search } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS } from '@/lib/constants';

export interface Filters {
  search: string;
  category: string;
  status: string;
  sort: string;
}

const STATUS_OPTIONS = [
  { value: 'all', label: 'Any status' },
  { value: 'active', label: 'Open' },
  { value: 'building', label: 'Being built' },
  { value: 'solved', label: 'Solved' },
  { value: 'closed', label: 'Closed' },
];

export default function FilterPanel({
  filters,
  onChange,
  counts,
  idPrefix,
}: {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  counts: Record<string, number>;
  idPrefix: string;
}) {
  return (
    <div className="space-y-8">
      <div>
        <label htmlFor={`${idPrefix}-search`} className="mb-2 block text-sm font-bold">Search</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-60" aria-hidden="true" />
          <input
            id={`${idPrefix}-search`}
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search problems"
            className="field !pl-10"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-sort`} className="mb-2 block text-sm font-bold">Sort by</label>
        <select id={`${idPrefix}-sort`} value={filters.sort} onChange={(e) => onChange({ sort: e.target.value })} className="field">
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-bold">Status</legend>
        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((o) => {
            const on = filters.status === o.value;
            return (
              <button
                key={o.value}
                type="button"
                aria-pressed={on}
                onClick={() => onChange({ status: o.value })}
                className={`rounded-full border-2 border-ink px-3.5 py-1.5 text-sm font-semibold transition-colors ${on ? 'bg-ink text-white' : 'bg-white hover:bg-taxi'}`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-bold">Category</legend>
        <ul className="-mx-2">
          {[{ value: 'all', label: 'All categories' }, ...CATEGORIES].map((c) => {
            const on = filters.category === c.value;
            const n = c.value === 'all' ? Object.values(counts).reduce((a, b) => a + b, 0) : counts[c.value] ?? 0;
            return (
              <li key={c.value}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange({ category: c.value })}
                  className={`flex w-full items-center justify-between gap-3 rounded-md px-2 py-2 text-left text-[0.95rem] ${on ? 'bg-taxi font-bold' : 'hover:bg-cloud'}`}
                >
                  <span>{c.label}</span>
                  <span className="text-sm tabular-nums text-ink-60">{n}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>
    </div>
  );
}
