'use client';

import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/constants';

interface FilterBarProps {
  search: string;
  onSearch: (v: string) => void;
  category: string;
  onCategory: (v: string) => void;
  sort: string;
  onSort: (v: string) => void;
}

const SORT_BUTTONS = [
  { value: 'newest', label: 'Most Recent' },
  { value: 'votes', label: 'Most Voted' },
  { value: 'comments', label: 'Most Discussed' },
];

export default function FilterBar({ search, onSearch, category, onCategory, sort, onSort }: FilterBarProps) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 80 && y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.div
      animate={{ y: hidden ? -250 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="sticky z-40 w-full"
      style={{ top: '76px' }} // FIXED: 12px (Navbar mt-3) + 64px (Navbar h-16)
    >
      {/* Container aligned to match Navbar width exactly */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8"> 
        {/* mt-2 here gives a consistent gap that matches your Navbar's outer spacing */}
        <div 
          className="p-3 sm:p-4 rounded-2xl border transition-all duration-300 mt-2"
          style={{ 
            background: 'rgba(9, 11, 20, 0.85)', 
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderColor: 'rgba(16, 185, 129, 0.6)', 
            boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.5)'
          }}
        >

          {/* Top Row: Search (Full on Mobile) and Sort (Desktop Only) */}
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative w-full md:flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-500/50" />
              <input 
                type="text" 
                placeholder="Search problems..." 
                value={search} 
                onChange={(e) => onSearch(e.target.value)} 
                className="w-full bg-black/20 rounded-xl py-2 pl-10 pr-4 text-sm text-white outline-none transition-all duration-300 
                  /* Permanent Border */
                  border border-violet-500/50 
                  /* Focus State: Border brightens and adds glow */
                  focus:border-violet-500 focus:ring-4 focus:ring-violet-500/20"
              />
            </div>

            {/* Desktop-only Sort Buttons */}
            <div className="hidden md:flex gap-2 shrink-0">
              {SORT_BUTTONS.map((btn) => {
                const active = sort === btn.value;
                return (
                  <button 
                    key={btn.value} 
                    onClick={() => onSort(btn.value)} 
                    className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                      active 
                        ? 'bg-violet-500/10 border-violet-500/50 text-violet-500' 
                        : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile-only Sort Buttons (Shown when screen is small) */}
          <div className="flex md:hidden gap-2 mt-3">
            {SORT_BUTTONS.map((btn) => {
              const active = sort === btn.value;
              return (
                <button 
                  key={btn.value} 
                  onClick={() => onSort(btn.value)} 
                  className="flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all" 
                  style={{ 
                    background: active ? 'rgba(16, 185, 129, 0.12)' : 'rgba(255, 255, 255, 0.03)', 
                    border: `1px solid ${active ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.05)'}`, 
                    color: active ? '#A78BFA' : '#64748B' 
                  }}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* Scrolling Categories Row */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar items-center">
            <style jsx>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
            <button 
              onClick={() => onCategory('all')} 
              className={`category-chip shrink-0 ${category === 'all' ? 'active' : ''}`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.value} 
                onClick={() => onCategory(cat.value)} 
                className={`category-chip shrink-0 ${category === cat.value ? 'active' : ''}`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}