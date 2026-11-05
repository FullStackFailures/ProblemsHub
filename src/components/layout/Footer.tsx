'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { Layers, Mail, Instagram, X, Sparkles, Link2 } from 'lucide-react';

export default function Footer() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  // Custom Vada Pav SVG with high detail
  function VadaPavSVG({ size = 20 }: { size?: number }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="VadaPav"
      >
        <ellipse cx="32" cy="26" rx="24" ry="15" fill="#C8843A" />
        <ellipse cx="32" cy="21" rx="22" ry="12" fill="#D9944A" />
        <ellipse
          cx="26"
          cy="16"
          rx="8"
          ry="4"
          fill="rgba(255,220,150,0.28)"
          transform="rotate(-15 26 16)"
        />
        <ellipse cx="22" cy="14" rx="1.8" ry="0.9" fill="#F5E0B0" transform="rotate(-25 22 14)" />
        <ellipse cx="30" cy="11" rx="1.8" ry="0.9" fill="#F5E0B0" transform="rotate(5 30 11)" />
        <ellipse cx="38" cy="13" rx="1.8" ry="0.9" fill="#F5E0B0" transform="rotate(20 38 13)" />
        <ellipse cx="44" cy="18" rx="1.6" ry="0.8" fill="#F5E0B0" transform="rotate(10 44 18)" />
        <rect x="8" y="32" width="48" height="5" rx="2.5" fill="#3DAA5C" />
        <rect x="8" y="32" width="48" height="2.5" rx="1.5" fill="#52C472" />
        <ellipse cx="32" cy="35" rx="16" ry="9" fill="#7A4E1E" />
        <ellipse cx="32" cy="34" rx="14" ry="7.5" fill="#9B6228" />
        <circle cx="26" cy="33" r="1.2" fill="rgba(0,0,0,0.18)" />
        <circle cx="32" cy="31" r="1.2" fill="rgba(0,0,0,0.18)" />
        <circle cx="38" cy="33" r="1.2" fill="rgba(0,0,0,0.18)" />
        <circle cx="29" cy="36" r="1" fill="rgba(0,0,0,0.15)" />
        <circle cx="35" cy="36.5" r="1" fill="rgba(0,0,0,0.15)" />
        <ellipse cx="32" cy="46" rx="24" ry="10" fill="#C8843A" />
        <ellipse cx="32" cy="51" rx="22" ry="6" fill="#B87030" />
        <ellipse cx="32" cy="53" rx="20" ry="4" fill="#A86028" />
      </svg>
    );
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle body scroll lock when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Handle Escape key to close modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (open) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const openModal = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpen(true);
  };

  const closeModal = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 220);
  };

  return (
    <footer className="glass-card mt-20 mx-4 mb-4 rounded-2xl">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col items-center gap-6">
          
          {/* Brand Logo Section */}
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
                boxShadow: '0 0 12px rgba(139,92,246,0.3)',
              }}
            >
              <Layers className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg" style={{ color: '#A78BFA' }}>
              ProblemsHub
            </span>
          </div>

          <p className="text-sm text-center" style={{ color: '#6B7280' }}>
            Where real-world problems meet passionate builders
          </p>

          <div className="w-full border-t border-green-800 opacity-90" />

          {/* Action Buttons Section */}
          <div className="flex flex-col items-center gap-3 w-full max-w-xs">
            {/* Connect Button */}
            <button
              onClick={openModal}
              className="w-full px-5 py-2.5 rounded-xl border border-violet-500/35 flex items-center justify-center gap-2 transition-all duration-300 hover:bg-violet-500/10 hover:shadow-[0_0_30px_rgba(139,92,246,0.18)] hover:-translate-y-0.5"
              style={{
                color: '#F3E8FF',
                background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(124,58,237,0.04))',
                backdropFilter: 'blur(14px)',
              }}
            >
              <Link2 className="w-4 h-4" />
              <span className="text-sm font-semibold">Connect With Developer</span>
            </button>

            {/* Vada Pav Button - Styled like Navbar mobile link */}
            <Link
              href="/buyusavadapav"
              className="group w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 border border-amber-400/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400/20 hover:shadow-[0_0_30px_rgba(251,191,36,0.2)]"
              style={{
                color: '#FDE68A', // Amber-200
                background: 'linear-gradient(135deg, rgba(251,191,36,0.15), rgba(217,119,6,0.1))',
                backdropFilter: 'blur(14px)',
              }}
            >
              <span className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <VadaPavSVG size={22} />
              </span>
              <span className="text-sm font-semibold">Buy Us a VadaPav</span>
            </Link>
          </div>

          {/* Portal Modal */}
          {mounted && open && typeof document !== 'undefined'
            ? createPortal(
                <div className="fixed inset-0 z-[9999]">
                  <button
                    aria-label="Close contact popup"
                    onClick={closeModal}
                    className={`absolute inset-0 w-full h-full bg-black/70 backdrop-blur-md transition-opacity duration-200 ${
                      open ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div className="fixed inset-0 flex items-center justify-center p-4 sm:p-6">
                    <div
                      className={`relative w-full max-w-2xl overflow-hidden rounded-3xl border border-violet-400/20 shadow-[0_30px_120px_rgba(0,0,0,0.65)] transition-all duration-200 ${
                        open ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
                      }`}
                      style={{
                        background: 'linear-gradient(180deg, rgba(10,12,22,0.92) 0%, rgba(13,16,29,0.86) 100%)',
                        backdropFilter: 'blur(28px)',
                        WebkitBackdropFilter: 'blur(28px)',
                      }}
                    >
                      {/* Glow effects */}
                      <div
                        className="pointer-events-none absolute -top-24 -right-20 h-48 w-48 rounded-full blur-3xl opacity-30"
                        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(139,92,246,0.0) 70%)' }}
                      />
                      
                      {/* Header */}
                      <div className="relative px-6 sm:px-7 py-5 sm:py-6 border-b border-white/10 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-[11px] font-medium tracking-[0.22em] uppercase text-violet-200">
                            <Sparkles className="w-3 h-3" /> Connect
                          </span>
                          <h2 className="text-xl sm:text-2xl font-semibold text-green-50 mt-2">Connect With Developer</h2>
                        </div>
                        <button onClick={closeModal} className="group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-violet-50/85 hover:bg-white/10 hover:border-violet-300/30">
                          <X className="h-5 w-5 group-hover:rotate-90 transition-transform" />
                        </button>
                      </div>

                      {/* Modal Links Grid */}
                      <div className="relative p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Mail */}
                        <div className="space-y-3">
                           <div className="flex items-center gap-2">
                             <Mail className="h-4 w-4 text-violet-300" />
                             <h3 className="text-sm font-semibold text-green-50">Mail</h3>
                           </div>
                           <a href="mailto:patel2007.10@gmail.com" className="block p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-violet-400/10 transition-all">
                             <span className="text-sm text-violet-50/90">patel2007.10@gmail.com</span>
                           </a>
                           <a href="mailto:pujariayush13@gmail.com" className="block p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-violet-400/10 transition-all">
                             <span className="text-sm text-violet-50/90">pujariayush13@gmail.com</span>
                           </a>
                        </div>
                        {/* Instagram */}
                        <div className="space-y-3">
                           <div className="flex items-center gap-2">
                             <Instagram className="h-4 w-4 text-violet-300" />
                             <h3 className="text-sm font-semibold text-green-50">Instagram</h3>
                           </div>
                           <a href="https://instagram.com/ayush_v_p13" target="_blank" className="block p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-violet-400/10 transition-all">
                             <span className="text-sm text-violet-50/90">@ayush_v_p13</span>
                           </a>
                           <a href="https://instagram.com/patel_v10.7" target="_blank" className="block p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-violet-400/10 transition-all">
                             <span className="text-sm text-violet-50/90">@patel_v10.7</span>
                           </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>,
                document.body
              )
            : null}

          {/* Footer Copyright */}
          <p className="text-xs mt-4" style={{ color: '#4B5563' }}>
            © {new Date().getFullYear()} ProblemsHub • Made with{' '}
            <span style={{ color: '#A78BFA' }}>♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}