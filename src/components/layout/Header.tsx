'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/brand/Logo';

const NAV = [
  { href: '/problems', label: 'Explore Problems' },
  { href: '/purpose', label: 'Why we built this' },
  { href: '/buyusavadapav', label: 'Buy us a Vadapav 😋' },
];

const MORE = [
  { href: '/report-issue', label: 'Report a bug' },
  { href: '/request-changes', label: 'Suggest a change' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="ProblemsHub home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`text-[0.95rem] font-semibold ${isActive(item.href) ? 'u-link' : 'text-ink-80 hover:text-ink'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/submit" aria-label="Post a problem" className="btn btn-taxi !min-h-[40px] !px-3.5 text-[13px] sm:!px-5 sm:text-sm">
            <span className="max-[379px]:hidden">Post a problem</span>
            <span className="min-[380px]:hidden">Post</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-taxi md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-4 py-6">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="border-b-2 border-ink py-5 font-display text-3xl font-extrabold">
                {item.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              {MORE.map((item) => (
                <Link key={item.href} href={item.href} className="py-1 text-lg font-semibold underline underline-offset-4">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
