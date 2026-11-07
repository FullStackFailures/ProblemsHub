'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { SlidersHorizontal, X } from 'lucide-react';
import { Problem } from '@/types';
import ProblemRow from '@/components/problem/ProblemRow';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import FilterPanel, { Filters } from './FilterPanel';

export default function ProblemsBrowser() {
  const params = useSearchParams();
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: params.get('category') || 'all',
    status: params.get('status') || 'all',
    sort: params.get('sort') || 'newest',
  });
  const [debounced, setDebounced] = useState('');
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [failed, setFailed] = useState(false);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [sheet, setSheet] = useState(false);
  const reqId = useRef(0);

  const patch = (p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p }));

  useEffect(() => {
    const t = setTimeout(() => setDebounced(filters.search), 400);
    return () => clearTimeout(t);
  }, [filters.search]);

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then((d) => d.success && setCounts(d.data.categoryCounts || {}))
      .catch(() => {});
  }, []);

  const load = useCallback(
    async (p: number, reset: boolean) => {
      const id = ++reqId.current;
      reset ? setLoading(true) : setLoadingMore(true);
      setFailed(false);
      try {
        const qs = new URLSearchParams({ page: String(p), limit: '15', sort: filters.sort });
        if (filters.category !== 'all') qs.set('category', filters.category);
        if (filters.status !== 'all') qs.set('status', filters.status);
        if (debounced.trim()) qs.set('search', debounced.trim());
        const res = await fetch(`/api/problems?${qs}`);
        const data = await res.json();
        if (id !== reqId.current) return;
        if (data.success) {
          setProblems((prev) => (reset ? data.data.problems : [...prev, ...data.data.problems]));
          setPages(data.data.pagination.pages);
          setTotal(data.data.pagination.total);
          setPage(p);
        } else setFailed(true);
      } catch {
        if (id === reqId.current) setFailed(true);
      } finally {
        if (id === reqId.current) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [filters.category, filters.status, filters.sort, debounced]
  );

  useEffect(() => { load(1, true); }, [load]);

  useEffect(() => {
    if (!sheet) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [sheet]);

  const active: { key: keyof Filters; label: string }[] = [];
  if (filters.category !== 'all') active.push({ key: 'category', label: filters.category });
  if (filters.status !== 'all') active.push({ key: 'status', label: filters.status === 'active' ? 'Open' : filters.status === 'building' ? 'Being built' : filters.status[0].toUpperCase() + filters.status.slice(1) });
  if (debounced.trim()) active.push({ key: 'search', label: `“${debounced.trim()}”` });
  const clear = (k: keyof Filters) => patch({ [k]: k === 'search' ? '' : 'all' } as Partial<Filters>);

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:gap-14 lg:px-8 lg:py-14">
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain pr-2">
          <FilterPanel filters={filters} onChange={patch} counts={counts} idPrefix="side" />
        </div>
      </aside>

      <section aria-label="Problems">
        <div className="flex items-center justify-between gap-3 lg:hidden">
          <button type="button" onClick={() => setSheet(true)} className="btn btn-line !min-h-[44px]">
            <SlidersHorizontal className="h-4 w-4" />
            Filters{active.length > 0 ? ` (${active.length})` : ''}
          </button>
          <select
            aria-label="Sort by"
            value={filters.sort}
            onChange={(e) => patch({ sort: e.target.value })}
            className="field !w-auto !min-h-[44px] !rounded-full !py-2 font-semibold"
          >
            <option value="newest">Newest</option>
            <option value="votes">Most me-toos</option>
            <option value="comments">Most discussed</option>
          </select>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 lg:mt-0">
          <p className="text-[0.97rem] text-ink-80" aria-live="polite">
            {loading ? 'Loading problems…' : (<><strong className="text-ink">{total.toLocaleString('en-IN')}</strong> {total === 1 ? 'problem' : 'problems'}</>)}
          </p>
          {active.map((a) => (
            <button key={a.key} type="button" onClick={() => clear(a.key)} className="inline-flex items-center gap-1.5 rounded-full bg-taxi px-3 py-1 text-sm font-semibold" aria-label={`Remove filter ${a.label}`}>
              {a.label} <X className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>

        <div className="mt-4 border-t-2 border-ink">
          {loading ? (
            <div className="flex items-center justify-center gap-3 py-24 text-ink-60"><LoadingSpinner size={24} /> Loading…</div>
          ) : failed ? (
            <div className="py-20">
              <p className="font-display text-2xl font-extrabold">We couldn’t load the problems.</p>
              <p className="mt-2 text-ink-80">Check your connection, then try again.</p>
              <button type="button" onClick={() => load(1, true)} className="btn btn-ink mt-5">Try again</button>
            </div>
          ) : problems.length === 0 ? (
            <div className="py-20">
              <p className="font-display text-3xl font-extrabold">Nothing matches these filters.</p>
              <p className="mt-2 max-w-md text-ink-80">
                {debounced ? `No problems mention “${debounced}”. Try fewer or different words.` : 'No one has posted in this category yet.'}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {active.length > 0 && (
                  <button type="button" onClick={() => setFilters({ search: '', category: 'all', status: 'all', sort: filters.sort })} className="btn btn-line">Clear filters</button>
                )}
                <Link href="/submit" className="btn btn-taxi">Post the first one</Link>
              </div>
            </div>
          ) : (
            <>
              <ul>
                {problems.map((p) => (<ProblemRow key={p._id} problem={p} />))}
              </ul>
              <div className="py-10 text-center">
                {page < pages ? (
                  <button type="button" onClick={() => load(page + 1, false)} disabled={loadingMore} className="btn btn-line !px-8">
                    {loadingMore ? <><LoadingSpinner size={16} /> Loading</> : 'Show more problems'}
                  </button>
                ) : (
                  <p className="text-sm text-ink-60">That’s all {total} {total === 1 ? 'problem' : 'problems'}.</p>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {sheet && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" aria-label="Close filters" onClick={() => setSheet(false)} className="absolute inset-0 bg-ink/60" />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] animate-sheet flex-col rounded-t-3xl border-t-2 border-ink bg-white">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-2xl font-extrabold">Filters</h2>
              <button type="button" onClick={() => setSheet(false)} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink"><X className="h-5 w-5" /></button>
            </div>
            <div className="overflow-y-auto px-5 py-6">
              <FilterPanel filters={filters} onChange={patch} counts={counts} idPrefix="sheet" />
            </div>
            <div className="border-t border-line p-4">
              <button type="button" onClick={() => setSheet(false)} className="btn btn-ink w-full">
                {loading ? 'Show results' : `Show ${total} ${total === 1 ? 'problem' : 'problems'}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
