import Link from 'next/link';
import Logo from '@/components/brand/Logo';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { href: '/problems', label: 'All problems' },
      { href: '/submit', label: 'Post a problem' },
      { href: '/purpose', label: 'Why we built this' },
    ],
  },
  {
    title: 'Help us improve',
    links: [
      { href: '/report-issue', label: 'Report a bug' },
      { href: '/request-changes', label: 'Suggest a change' },
      { href: '/buyusavadapav', label: 'Buy us a vada pav' },
    ],
  },
  {
    title: 'Talk to the developers',
    links: [
      { href: 'mailto:patel2007.10@gmail.com', label: 'patel2007.10@gmail.com', external: true },
      { href: 'mailto:pujariayush13@gmail.com', label: 'pujariayush13@gmail.com', external: true },
      { href: 'https://instagram.com/ayush_v_p13', label: 'Instagram @ayush_v_p13', external: true },
      { href: 'https://instagram.com/patel_v10.7', label: 'Instagram @patel_v10.7', external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="on-ink bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-white/70">
              A public list of real problems, voted on by the people who face them, for builders who want to
              make something people need.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title} className={col.title.startsWith('Talk') ? 'col-span-2 sm:col-span-1' : ''}>
                <h2 className="font-sans text-sm font-bold text-taxi" style={{ letterSpacing: 0 }}>
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {'external' in l ? (
                        <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="break-all text-[0.95rem] text-white/85 hover:text-taxi">
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="text-[0.95rem] text-white/85 hover:text-taxi">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ProblemsHub. Free to use, no sign-up.</p>
          <Link href="/admin" className="hover:text-white">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
