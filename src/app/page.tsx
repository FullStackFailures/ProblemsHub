import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';
import { getStatsData } from '@/lib/services/stats';

// Force dynamic rendering on every request
export const revalidate = 0; 

// 1. Move static data OUTSIDE the component
const steps = [
  {
    number: '01',
    title: 'Share Your Problem',
    description: 'Post real pain points you face daily. No login needed — just share and publish instantly.',
    icon: 'target',
    accent: '#A78BFA',
    tint: 'rgba(139,92,246,0.12)',
    border: 'rgba(139,92,246,0.25)',
    tags: ['# productivity', '# devtools'],
  },
  {
    number: '02',
    title: 'Community Validates',
    description: 'Others who face the same problem vote, confirming that it is a genuine, widespread issue.',
    icon: 'validate',
    accent: '#3B82F6',
    tint: 'rgba(59,130,246,0.12)',
    border: 'rgba(59,130,246,0.25)',
    metrics: [
      { value: '+47', label: 'avg upvotes', color: '#3B82F6' },
      { value: '92%', label: 'resonance', color: '#3B82F6' },
    ],
  },
  {
    number: '03',
    title: 'Builders Discover',
    description: 'Developers and entrepreneurs find validated problems to build real solutions around.',
    icon: 'rocket',
    accent: '#F59E0B',
    tint: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.25)',
    metrics: [
      { value: '24', label: 'active builders', color: '#F59E0B' },
      { value: '5', label: 'shipped today', color: '#F59E0B' },
    ],
  },
] as const;

const trendTags = [
  { label: '# SaaS Tools', color: '#60A5FA', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.25)' },
  { label: '# Productivity', color: '#A78BFA', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)' },
  { label: '# Finance', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
  { label: '# Health', color: '#E9D5FF', bg: 'rgba(233,213,255,0.08)', border: 'rgba(233,213,255,0.2)' },
  { label: '# Dev Tools', color: '#93C5FD', bg: 'rgba(59,130,246,0.06)', border: 'rgba(59,130,246,0.18)' },
  { label: '# Education', color: '#C4B5FD', bg: 'rgba(139,92,246,0.06)', border: 'rgba(139,92,246,0.16)' },
] as const;

// 2. Only ONE HomePage function declaration
export default async function HomePage() {
  const stats = await getStatsData();
  const totals = stats;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#090b14] text-white">
      <BackgroundAnimation />

      <div className="relative z-10">
        <Navbar />

        <main>
          <section className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
            <div
              className="mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.04em] sm:mb-10"
              style={{
                background: 'rgba(139,92,246,0.1)',
                border: '1px solid rgba(139,92,246,0.3)',
                color: '#A78BFA',
              }}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
              Real problems · Real builders · Real solutions
            </div>

            <div
              className="mb-7 flex h-[72px] w-[72px] items-center justify-center rounded-[20px] sm:mb-8"
              style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
                boxShadow: '0 0 50px rgba(139,92,246,0.5), 0 0 100px rgba(139,92,246,0.15)',
              }}
            >
              <LogoMark className="h-9 w-9" />
            </div>

            <h1
              className="mb-4 text-[clamp(2.8rem,8vw,5.5rem)] font-extrabold leading-[1.05] tracking-[-0.02em] sm:mb-5"
              style={{
                fontFamily: "'Manrope', 'Inter', sans-serif",
                background: 'linear-gradient(135deg,#A78BFA 0%,#3B82F6 55%,#E9D5FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ProblemsHub
            </h1>

            <p
              className="mb-3 text-[clamp(1.1rem,2.5vw,1.4rem)] font-semibold"
              style={{ fontFamily: "'Manrope', 'Inter', sans-serif", color: '#fff' }}
            >
              Discover Problems. Build Solutions.
            </p>

            <p className="mb-9 max-w-[520px] text-[clamp(0.95rem,2vw,1.05rem)] leading-[1.65] text-[#6B7280] sm:mb-10">
              Where real-world problems meet passionate builders. Share your pain points, discover genuine opportunities.
            </p>

            <div className="mb-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row">
              <Link
                href="/submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-8 py-4 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'rgba(139,92,246,0.14)',
                  borderColor: 'rgba(139,92,246,0.65)',
                  color: '#E9D5FF',
                  boxShadow: '0 4px 18px rgba(139,92,246,0.25)',
                }}
              >
                <RocketIcon accent="#E9D5FF" />
                Share a Problem
              </Link>
              <Link
                href="/problems"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-8 py-4 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'rgba(139,92,246,0.07)',
                  borderColor: 'rgba(139,92,246,0.28)',
                  color: '#A78BFA',
                }}
              >
                <BookIcon accent="#A78BFA" />
                Browse Probs
              </Link>
            </div>

            <div
              className="mb-12 grid w-full max-w-[600px] grid-cols-2 overflow-hidden rounded-[16px] border px-5 py-5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-7 sm:px-9 sm:py-5"
              style={{
                background: 'rgba(139,92,246,0.05)',
                borderColor: 'rgba(139,92,246,0.55)',
                boxShadow: '0 8px 32px rgba(139,92,246,0.1)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <StatItem value={totals.totalProblems} label="problems shared" color="#A78BFA" />
              <div className="hidden h-[30px] w-px bg-[rgba(139,92,246,0.2)] sm:block" />
              <StatItem value={totals.beingBuilt} label="being built" color="#F59E0B" />
              <div className="hidden h-[30px] w-px bg-[rgba(139,92,246,0.2)] sm:block" />
              <StatItem value={totals.solved} label="solved" color="#3B82F6" />
              <div className="hidden h-[30px] w-px bg-[rgba(139,92,246,0.2)] sm:block" />
              <StatItem value={totals.totalVotes} label="total votes" color="#E9D5FF" />
            </div>

            <div className="flex animate-bounce flex-col items-center gap-2 opacity-60">
              <span className="text-[0.7rem] uppercase tracking-[0.06em] text-[#4B5563]">scroll to explore</span>
              <ChevronDownIcon />
            </div>
          </section>

          {/* ══════════════════════════  HOW IT WORKS  ══════════════════════════ */}
          <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

            {/* section label */}
            <div className="mb-16 flex flex-col items-center text-center">
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em]"
                style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', color: '#A78BFA' }}
              >
                The Flow
              </div>
              <h2
                className="mb-3 leading-tight text-white"
                style={{ fontFamily: "'Manrope','Inter',sans-serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 800 }}
              >
                How it{' '}
                <span
                  style={{
                    background: 'linear-gradient(90deg, #A78BFA, #C4B5FD)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  works
                </span>
              </h2>
              <p className="max-w-[420px] text-[0.92rem] leading-[1.7] text-white/38">
                From frustration to funded product — in three simple steps.
              </p>
            </div>

            {/* bento grid */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">

              {/* Step cards */}
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="group relative overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 lg:col-span-4 lg:min-h-[290px]"
                  style={{ background: 'rgba(255,255,255,0.025)', borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  {/* hover tint */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-[inherit]"
                    style={{ background: `radial-gradient(circle at top left, ${step.tint}, transparent 60%)` }}
                  />

                  {/* ghost number */}
                  <span
                    className="pointer-events-none absolute right-4 top-4 select-none text-[5rem] font-black leading-none"
                    style={{ color: step.accent, opacity: 0.07, fontFamily: "'Manrope','Inter',sans-serif" }}
                  >
                    {step.number}
                  </span>

                  <div className="relative">
                    {/* step pill */}
                    <div
                      className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em]"
                      style={{ background: step.tint, border: `1px solid ${step.border}`, color: step.accent }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: step.accent }} />
                      Step {step.number}
                    </div>

                    {/* icon */}
                    <div
                      className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{ background: step.tint, border: `1px solid ${step.border}` }}
                    >
                      <StepIcon kind={step.icon} accent={step.accent} />
                    </div>

                    <h3
                      className="mb-2.5 text-[1.1rem] font-bold text-white"
                      style={{ fontFamily: "'Manrope','Inter',sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[0.87rem] leading-[1.7] text-white/38">{step.description}</p>

                    {'tags' in step && step.tags && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {step.tags.map((tag, i) => (
                          <span
                            key={tag}
                            className="rounded-full px-3 py-1 text-[0.68rem] font-semibold"
                            style={{
                              background: i === 0 ? 'rgba(139,92,246,0.1)' : 'rgba(139,92,246,0.06)',
                              border: `1px solid ${i === 0 ? 'rgba(139,92,246,0.25)' : 'rgba(139,92,246,0.15)'}`,
                              color: i === 0 ? '#A78BFA' : '#E9D5FF',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {'metrics' in step && step.metrics && (
                      <div className="mt-5 flex gap-6">
                        {step.metrics.map((m) => (
                          <div key={m.label} className="flex flex-col gap-0.5">
                            <span
                              className="text-[1.4rem] font-extrabold leading-none"
                              style={{ color: m.color, fontFamily: "'Manrope','Inter',sans-serif" }}
                            >
                              {m.value}
                            </span>
                            <span className="text-[0.65rem] text-white/30">{m.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}

              {/* Validated problems — wide card */}
              <article
                className="group relative overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 lg:col-span-8 lg:min-h-[260px]"
                style={{ background: 'rgba(255,255,255,0.025)', borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-[inherit]"
                  style={{ background: 'radial-gradient(circle at top left, rgba(139,92,246,0.08), transparent 55%)' }}
                />

                <span
                  className="pointer-events-none absolute right-4 top-4 select-none text-[5rem] font-black leading-none"
                  style={{ color: '#A78BFA', opacity: 0.06, fontFamily: "'Manrope','Inter',sans-serif" }}
                >
                  04
                </span>

                <div className="relative">
                  <div
                    className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em]"
                    style={{ background: 'rgba(139,92,246,0.08)', borderColor: 'rgba(139,92,246,0.22)', color: '#A78BFA' }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-violet-400"
                      style={{ boxShadow: '0 0 6px rgba(52,211,153,0.8)' }}
                    />
                    Validated Problems
                  </div>

                  <div
                    className="mb-1 text-[3.2rem] font-extrabold leading-none"
                    style={{
                      fontFamily: "'Manrope','Inter',sans-serif",
                      background: 'linear-gradient(90deg, #A78BFA, #C4B5FD)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    100%
                  </div>
                  <p className="mb-2 text-[1.05rem] font-bold text-white" style={{ fontFamily: "'Manrope','Inter',sans-serif" }}>
                    Community-Verified Opportunities
                  </p>
                  <p className="mb-6 max-w-[660px] text-[0.85rem] leading-[1.65] text-white/38">
                    Every problem on ProblemsHub is voted on by real people experiencing it. No guesswork — only validated pain points worth solving.
                  </p>

                  <div className="flex flex-wrap gap-4">
                    {[
                      { val: 'Free', sub: 'to submit' },
                      { val: '<2 min', sub: 'to post' },
                      { val: 'No login', sub: 'required' },
                    ].map((m) => (
                      <div key={m.sub} className="flex flex-col gap-0.5">
                        <span
                          className="text-[1.3rem] font-extrabold leading-none text-violet-400"
                          style={{ fontFamily: "'Manrope','Inter',sans-serif" }}
                        >
                          {m.val}
                        </span>
                        <span className="text-[0.65rem] text-white/30">{m.sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              {/* Trending categories */}
              <article
                className="group relative overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 lg:col-span-4 lg:min-h-[260px]"
                style={{ background: 'rgba(255,255,255,0.025)', borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-[inherit]"
                  style={{ background: 'radial-gradient(circle at top left, rgba(59,130,246,0.07), transparent 55%)' }}
                />

                <span
                  className="pointer-events-none absolute right-4 top-4 select-none text-[5rem] font-black leading-none"
                  style={{ color: '#3B82F6', opacity: 0.06, fontFamily: "'Manrope','Inter',sans-serif" }}
                >
                  05
                </span>

                <div className="relative flex h-full flex-col gap-5">
                  <div>
                    <div
                      className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em]"
                      style={{ background: 'rgba(59,130,246,0.08)', borderColor: 'rgba(59,130,246,0.22)', color: '#60A5FA' }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-blue-400"
                        style={{ boxShadow: '0 0 6px rgba(96,165,250,0.8)' }}
                      />
                      Trending Now
                    </div>
                    <p className="text-[1rem] font-bold text-white" style={{ fontFamily: "'Manrope','Inter',sans-serif" }}>
                      Top Problem Categories
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {trendTags.map((tag) => (
                      <span
                        key={tag.label}
                        className="cursor-pointer rounded-full px-3 py-1.5 text-[0.68rem] font-semibold transition-all duration-150 hover:scale-105 hover:brightness-110"
                        style={{ background: tag.bg, border: `1px solid ${tag.border}`, color: tag.color }}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="mx-auto max-w-3xl px-4 py-10 pb-20 text-center sm:px-6 lg:px-8 lg:py-12 lg:pb-24">
            <div
              className="rounded-[24px] border px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16"
              style={{
                background: 'rgba(139,92,246,0.05)',
                borderColor: 'rgba(139,92,246,0.35)',
                boxShadow: '0 8px 32px rgba(139,92,246,0.1)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <div
                className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.04em]"
                style={{
                  background: 'rgba(139,92,246,0.1)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  color: '#A78BFA',
                }}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                It&apos;s completely free
              </div>

              <h2 className="mb-3 text-[clamp(1.6rem,4vw,2.4rem)] font-bold leading-tight text-white" style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}>
                Ready to share your problem?
              </h2>
              <p className="mb-8 text-[0.95rem] leading-[1.65] text-[#6B7280]">
                Your pain point could be the next startup idea. Share it in under 2 minutes.
              </p>
              <Link
                href="/submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-8 py-4 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'rgba(139,92,246,0.14)',
                  borderColor: 'rgba(139,92,246,0.65)',
                  color: '#E9D5FF',
                  boxShadow: '0 4px 18px rgba(139,92,246,0.25)',
                }}
              >
                <RocketIcon accent="#E9D5FF" />
                Share a Problem — It&apos;s Free
              </Link>
            </div>
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}

// Sub-components
function StatItem({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 py-1 sm:py-0">
      <span className="text-[1.5rem] font-extrabold leading-none" style={{ color, fontFamily: "'Manrope', 'Inter', sans-serif" }}>
        {value ? value.toLocaleString() : '0'}
      </span>
      <span className="text-[0.7rem] text-[#6B7280]">{label}</span>
    </div>
  );
}

function MiniMetric({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[1.35rem] font-bold text-[#A78BFA]" style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}>
        {value}
      </span>
      <span className="text-[0.68rem] text-[#6B7280]">{label}</span>
    </div>
  );
}

function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2 2 7l10 5 10-5-10-5Z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

function RocketIcon({ accent }: { accent: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547Z" />
    </svg>
  );
}

function BookIcon({ accent }: { accent: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  );
}

function StepIcon({ kind, accent }: { kind: 'target' | 'validate' | 'rocket'; accent: string }) {
  const stroke = accent;
  if (kind === 'target') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    );
  }

  if (kind === 'validate') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547Z" />
    </svg>
  );
}