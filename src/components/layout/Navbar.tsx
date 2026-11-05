'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Plus, Bug, Wand2, Info, Shield,  } from 'lucide-react';

function VadaPavIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 64 64" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="32" cy="26" rx="24" ry="15" fill="#C8843A" />
      <ellipse cx="32" cy="21" rx="22" ry="12" fill="#D9944A" />
      <rect x="8" y="32" width="48" height="5" rx="2.5" fill="#3DAA5C" />
      <ellipse cx="32" cy="35" rx="16" ry="9" fill="#7A4E1E" />
      <ellipse cx="32" cy="34" rx="14" ry="7.5" fill="#9B6228" />
      <ellipse cx="32" cy="46" rx="24" ry="10" fill="#C8843A" />
      <ellipse cx="32" cy="51" rx="22" ry="6" fill="#B87030" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const onScroll = () => {
      const y = window.scrollY;
      // Added a small threshold to prevent flickering on mobile bounce-scroll
      if (y > 80 && y > lastScrollY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: '/report-issue', label: 'Report Issue/Bug', icon: Bug },
    { href: '/request-changes', label: 'Suggest Changes/Updates', icon: Wand2 },
    { href: '/purpose', label: 'Purpose', icon: Info },
    { href: '/admin', label: 'Admin', icon: Shield },
    // 👇 ADD THIS
    { href: '/buyusavadapav', label: 'Buy Us a VadaPav', icon: VadaPavIcon },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: hidden ? -100 : 0 }} // Slightly more clearance
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="sticky top-0 z-50 w-full"
      >
        <div className="mx-3 mt-3">
          <div className="glass-card rounded-2xl border border-violet-700 backdrop-blur-xl max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 gap-2">
              
              {/* Left side: hamburger + brand */}
              <div className="flex items-center gap-2 min-w-0 flex-shrink">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="glass-button w-10 h-10 flex-shrink-0 rounded-xl flex items-center justify-center p-0"
                  aria-label="Open menu"
                >
                  {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                <Link href="/" className="flex items-center min-w-0">
                  <span className="font-bold text-base sm:text-lg truncate select-none" style={{ color: '#A78BFA' }}>
                    ProblemsHub
                  </span>
                </Link>
              </div>

              {/* Right side: Fixed buttons */}
              <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
                <Link
                  href="/problems"
                  className="glass-button px-3 py-2 rounded-xl text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-transform active:scale-95"
                >
                  Browse
                </Link>

                <Link
                  href="/submit"
                  className="inline-flex items-center gap-1.5 glass-button-primary px-3 py-2 rounded-xl text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-transform active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Problem</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop to prevent interaction while menu is open */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-[55] backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-3 top-[85px] z-[60]"
            >
              <div className="glass-card rounded-2xl border border-white/10 p-2 shadow-2xl backdrop-blur-2xl">
                <div className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all
                        ${item.href === '/buyusavadapav'
                          ? 'bg-amber-400/10 border border-amber-400/20 text-amber-200 hover:bg-amber-400/20'
                          : 'hover:bg-white/10 active:bg-white/5'
                        }`}
                        style={{ color: '#E5E7EB' }}
                      >
                        <Icon 
                          className={`${
                            item.href === '/buyusavadapav' ? 'w-7 h-7' : 'w-5 h-5'
                          } opacity-80 transition-all`} 
                        />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}