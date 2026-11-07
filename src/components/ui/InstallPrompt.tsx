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
            <div className="flex items-center gap-4 border-2 border-ink bg-white p-4 shadow-stamp">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-taxi">
                <Download className="h-5 w-5 text-ink" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-ink">Install ProblemsHub</p>
                <p className="text-xs text-ink-60">Open it from your home screen.</p>
              </div>

              <button onClick={handleInstall} className="btn btn-ink !min-h-[36px] !px-4 text-xs">
                Install
              </button>

              <button onClick={handleDismiss} aria-label="Dismiss" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-cloud">
                <X className="h-4 w-4 text-ink" />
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
              background: '#FFC800',
              boxShadow: '3px 3px 0 0 #0E1B4D',
            }}

            // Drag config
            drag
            dragMomentum={false}
            dragElastic={0}
            onDragEnd={handleFabDragEnd}
            onClick={handleInstall}

            className="flex cursor-grab select-none items-center justify-center gap-3 rounded-full border-2 border-ink px-5 py-3 active:cursor-grabbing"
          >
            <Download className="h-5 w-5 text-ink" />
            <span className="whitespace-nowrap pr-1 text-sm font-bold text-ink">
              Install app
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}