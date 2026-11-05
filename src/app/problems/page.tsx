'use client';

import { useState, useEffect, useCallback } from 'react';
import Masonry from 'react-masonry-css';
import { Layers, RefreshCw } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';
import FilterBar from '@/components/filters/FilterBar';
import ProblemCard from '@/components/problem/ProblemCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { Problem } from '@/types';

const BREAKPOINTS = { default: 3, 1100: 2, 640: 1 };

export default function ProblemsPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const fetchProblems = useCallback(async (p: number, reset: boolean) => {
    if (reset) setLoading(true); else setLoadingMore(true);

    try {
      const params = new URLSearchParams({
        page: String(p),
        limit: '15',
        sort,
        ...(category !== 'all' && { category }),
        ...(debouncedSearch && { search: debouncedSearch }),
      });

      const res = await fetch(`/api/problems?${params}`);
      const data = await res.json();

      if (data.success) {
        setProblems(prev => reset ? data.data.problems : [...prev, ...data.data.problems]);
        setTotalPages(data.data.pagination.pages);
        setTotal(data.data.pagination.total);
        setPage(p);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [category, sort, debouncedSearch]);

  // Reset on filter change
  useEffect(() => {
    fetchProblems(1, true);
  }, [fetchProblems]);

  const loadMore = () => {
    if (!loadingMore && page < totalPages) {
      fetchProblems(page + 1, false);
    }
  };

  return (
    <div className="relative min-h-screen" style={{ background: '#090b14' }}>
      <BackgroundAnimation />
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <FilterBar
          search={search}
          onSearch={setSearch}
          category={category}
          onCategory={setCategory}
          sort={sort}
          onSort={setSort}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Result count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm" style={{ color: '#6B7280' }}>
              {loading ? 'Loading...' : (
                <>
                  <span style={{ color: '#A78BFA', fontWeight: 700 }}>{total.toLocaleString()}</span>{' '}
                  problem{total !== 1 ? 's' : ''} found
                  {category !== 'all' && ` in ${category}`}
                  {debouncedSearch && ` matching "${debouncedSearch}"`}
                </>
              )}
            </p>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <LoadingSpinner size={40} />
              <p className="text-sm" style={{ color: '#4B5563' }}>Loading problems...</p>
            </div>
          ) : problems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}
              >
                <Layers className="w-8 h-8" style={{ color: '#A78BFA' }} />
              </div>
              <h3 className="text-xl font-bold" style={{ color: '#FFFFFF' }}>No problems found</h3>
              <p className="text-sm max-w-sm" style={{ color: '#6B7280' }}>
                {debouncedSearch
                  ? `No results for "${debouncedSearch}". Try a different search term.`
                  : 'No problems in this category yet. Be the first to share one!'}
              </p>
            </div>
          ) : (
            <>
              <Masonry
                breakpointCols={BREAKPOINTS}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column"
              >
                {problems.map((problem) => (
                  <div key={problem._id}>
                    <ProblemCard problem={problem} />
                  </div>
                ))}
              </Masonry>

              {/* Load more */}
              {page < totalPages && (
                <div className="flex justify-center mt-10">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="glass-button flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold"
                  >
                    {loadingMore ? (
                      <><LoadingSpinner size={18} /> Loading...</>
                    ) : (
                      <><RefreshCw className="w-4 h-4" /> Load More Problems</>
                    )}
                  </button>
                </div>
              )}

              {page >= totalPages && problems.length > 0 && (
                <p className="text-center mt-10 text-sm" style={{ color: '#4B5563' }}>
                  You&apos;ve seen all {total} problem{total !== 1 ? 's' : ''}
                </p>
              )}
            </>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
