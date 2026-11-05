'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { Download, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

// Only used for drag-clamping, not for initial position
const FAB_WIDTH  = 200;
const FAB_HEIGHT = 56;
const MARGIN     = 16;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export default function InstallPrompt() {
  const pathname = usePathname();

  const hideTimerRef = useRef<number | null>(null);
  const lastScrollY  = useRef(0);

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner,    setShowBanner]    = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [visible,       setVisible]       = useState(true);

  // ── Drag offset from the bottom-right anchor (negative = toward top-left) ──
  const fabX = useMotionValue(0);
  const fabY = useMotionValue(0);

  // ── INITIAL SETUP ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(display-mode: standalone)').matches) return;

    // Migrate old absolute-position key → new offset key
    localStorage.removeItem('pwa_fab_position');

    const savedOffset = localStorage.getItem('pwa_fab_offset');
    if (savedOffset) {
      try {
        const { dx, dy } = JSON.parse(savedOffset);
        fabX.set(dx ?? 0);
        fabY.set(dy ?? 0);
      } catch { /* ignore corrupt data */ }
    }
    // No else: default is (0, 0) → CSS right/bottom anchor handles placement

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => {
        setBannerDismissed(false);
        setShowBanner(true);
      }, 3000);
    };

    const onInstalled = () => {
      setShowBanner(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [fabX, fabY]);

  // ── ROUTE CHANGE ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!deferredPrompt) return;
    setBannerDismissed(false);
    setShowBanner(false);
    const t = setTimeout(() => setShowBanner(true), 3000);
    return () => clearTimeout(t);
  }, [pathname, deferredPrompt]);

  // ── SCROLL BEHAVIOR ───────────────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setVisible(!(current > lastScrollY.current && current > 80));
      lastScrollY.current = current;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── INSTALL ───────────────────────────────────────────────────────────────
  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowBanner(false);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    setBannerDismissed(true);
  };

  // ── DRAG END ──────────────────────────────────────────────────────────────
  const handleFabDragEnd = () => {
    // Clamp so the button never leaves the viewport.
    // Since we're anchored bottom-right:
    //   x: 0 = right edge flush (default). Negative = moved left.
    //   y: 0 = bottom edge flush (default). Negative = moved up.
    // Allow dragging right/down only to the extent the window allows.
    const maxRight = window.innerWidth  - FAB_WIDTH  - MARGIN * 2; // left-ward max
    const maxDown  = window.innerHeight - FAB_HEIGHT - MARGIN * 2; // up-ward max

    const cx = clamp(fabX.get(), -maxRight, maxRight);
    const cy = clamp(fabY.get(), -maxDown,  maxDown);

    fabX.set(cx);
    fabY.set(cy);

    localStorage.setItem('pwa_fab_offset', JSON.stringify({ dx: cx, dy: cy }));
  };

  return (
    <>
      {/* ── iOS-STYLE BANNER ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {showBanner && !bannerDismissed && visible && (
          <motion.div
            initial={{ opacity: 0, y: -80, x: '-50%' }}
            animate={{ opacity: 1, y: 0,   x: '-50%' }}
            exit={{    opacity: 0, y: -80, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            
            // ── MULTI-DIRECTIONAL SWIPE DISMISS ──
            drag
            dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
            dragElastic={0.7} 
            onDragEnd={(_, info) => {
              const SWIPE_THRESHOLD = 50; // Distance in px to trigger dismiss
              
              const swipedUp = info.offset.y < -SWIPE_THRESHOLD;
              const swipedLeft = info.offset.x < -SWIPE_THRESHOLD;
              const swipedRight = info.offset.x > SWIPE_THRESHOLD;

              if (swipedUp || swipedLeft || swipedRight) {
                handleDismiss();
              }
            }}
            
            className="fixed left-1/2 z-[10000] cursor-grab active:cursor-grabbing touch-none"
            style={{
              top: 'calc(env(safe-area-inset-top, 0px) + 70px)',
              width: 'min(420px, calc(100vw - 32px))',
            }}
          >
            <div
              className="relative overflow-hidden rounded-2xl p-4 flex items-center gap-4 border"
              style={{
                background:    'rgba(9, 11, 20, 0.75)',
                backdropFilter: 'blur(22px)',
                borderColor:   'rgba(139,92,246,0.3)',
                boxShadow:     '0 20px 50px rgba(0,0,0,0.5)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent pointer-events-none" />

              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-violet-500 flex-shrink-0">
                <Download className="w-5 h-5 text-white" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm truncate">Install ProblemsHub</p>
                <p className="text-xs text-gray-400">Make it easier to Access</p>
              </div>

              <button
                onClick={handleInstall}
                className="bg-violet-500 text-white px-3 py-1 rounded-lg text-xs flex-shrink-0"
              >
                Install
              </button>

              <button onClick={handleDismiss} className="flex-shrink-0">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FLOATING BUTTON ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {deferredPrompt && (
          <motion.button
            // Entry / exit
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1,   opacity: 1 }}
            exit={{    scale: 0.8, opacity: 0 }}

            // ── THE KEY FIX ──────────────────────────────────────────────
            // Anchor to bottom-right via CSS — no window.innerWidth math.
            // `x` / `y` are framer-motion transform offsets applied on top.
            // This works identically on every browser, screen size, and
            // regardless of browser chrome height or safe-area variations.
            style={{
              position: 'fixed',
              right:  MARGIN,
              bottom: `calc(env(safe-area-inset-bottom, 0px) + ${MARGIN}px)`,
              x: fabX,
              y: fabY,
              width:  'fit-content',
              height: FAB_HEIGHT,
              zIndex: 9999,
              background:           'rgba(10, 25, 20, 0.75)',
              backdropFilter:       'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              boxShadow:            '0 10px 30px rgba(0,0,0,0.4), 0 0 15px rgba(139,92,246,0.2)',
            }}

            // Drag config
            drag
            dragMomentum={false}
            dragElastic={0}
            onDragEnd={handleFabDragEnd}
            onClick={handleInstall}

            className="flex items-center justify-center gap-3 rounded-full border border-white/20 px-5 py-3 cursor-grab active:cursor-grabbing hover:bg-white/10 transition-colors select-none"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg,#A78BFA,#7C3AED)' }}
            >
              <Download className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-white tracking-tight whitespace-nowrap pr-1">
              Install as WebApp
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}