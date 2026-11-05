import Link from 'next/link';
import { ArrowLeft, Target, Shield, Sparkles, Zap, ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#060a06] text-white overflow-x-hidden">
      <BackgroundAnimation />

      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[15%] h-[500px] w-[500px] rounded-full bg-violet-500/[0.06] blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] h-[400px] w-[400px] rounded-full bg-sky-500/[0.05] blur-[100px]" />
        <div className="absolute top-[50%] left-[-5%] h-[300px] w-[300px] rounded-full bg-violet-500/[0.04] blur-[90px]" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 xl:max-w-7xl">

          {/* Back */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm mb-12 transition-all duration-200 hover:bg-white/[0.08] hover:border-white/15 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Back
          </Link>

          {/* ── HERO HEADER ─────────────────────────────────────────── */}
          <div className="mb-14 lg:mb-20">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.08] px-4 py-1.5 text-[10px] uppercase tracking-[0.28em] text-violet-400/80">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
              About ProblemsHub
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="text-white">Why We</span>{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-violet-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                  Build This
                </span>
                {/* underline squiggle */}
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="6"
                  viewBox="0 0 300 6"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M0 3 Q37.5 0 75 3 Q112.5 6 150 3 Q187.5 0 225 3 Q262.5 6 300 3"
                    stroke="url(#wg)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="wg" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#C4B5FD" />
                      <stop offset="0.5" stopColor="#7dd3fc" />
                      <stop offset="1" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="text-white">..?</span>
            </h1>

            <p className="mt-5 max-w-xl text-base text-white/40 sm:text-lg lg:text-xl">
              A place to share real problems and build real solutions — connecting problem-havers with solution-builders.
            </p>
          </div>

          {/* ── BENTO GRID ──────────────────────────────────────────── */}
          <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-5">

            {/* CARD 1 — Purpose (wide left) */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 sm:p-8 lg:col-span-5 lg:p-10 transition-all duration-300 hover:border-violet-500/25 hover:bg-white/[0.05]">
              {/* glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* label */}
              <div className="relative mb-6 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.28em] text-white/25 font-medium">01 / Purpose</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
                  <Target className="h-4.5 w-4.5 text-violet-400" />
                </div>
              </div>

              {/* big number */}
              <div className="relative mb-4 text-[72px] font-black leading-none tracking-tighter text-white/[0.04] select-none lg:text-[96px]">
                01
              </div>

              <div className="relative -mt-6">
                <h2 className="mb-3 text-xl font-bold text-white lg:text-2xl">Our Purpose</h2>
                <p className="text-[15px] leading-7 text-white/45">
                  ProblemsHub helps people publish painful, real-world problems so builders, developers, and independent creators can discover what actually needs solving — and design products or services that address those problems in a meaningful way.
                </p>
              </div>

              {/* bottom stat strip */}
              <div className="relative mt-8 flex items-center gap-3 border-t border-white/[0.06] pt-5">
                <div className="flex h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-xs text-white/30 tracking-wide">Connect problems with builders</span>
              </div>
            </div>

            {/* CARD 2 — Principle (narrow right top) */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 sm:p-8 lg:col-span-4 lg:p-10 transition-all duration-300 hover:border-sky-500/25 hover:bg-white/[0.05]">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/8 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative mb-6 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.28em] text-white/25 font-medium">02 / Principle</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10">
                  <Shield className="h-4.5 w-4.5 text-sky-400" />
                </div>
              </div>

              <div className="relative mb-4 text-[72px] font-black leading-none tracking-tighter text-white/[0.04] select-none lg:text-[96px]">
                02
              </div>

              <div className="relative -mt-6">
                <h2 className="mb-3 text-xl font-bold text-white lg:text-2xl">Our Principle</h2>
                <p className="text-[15px] leading-7 text-white/45">
                  Simple, transparent, and useful. No clutter. No noise. Just validated problems, thoughtful ideas, and actionable feedback.
                </p>
              </div>

              <div className="relative mt-8 flex items-center gap-3 border-t border-white/[0.06] pt-5">
                <div className="flex h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(125,211,252,0.8)]" />
                <span className="text-xs text-white/30 tracking-wide">Signal over noise</span>
              </div>
            </div>

            {/* CARD 3 — Flow steps (tall right) */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 sm:p-8 lg:col-span-3 lg:row-span-2 lg:p-8 flex flex-col">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-500/[0.04] via-transparent to-transparent" />

              <div className="relative mb-8">
                <div className="mb-4 text-[10px] uppercase tracking-[0.28em] text-white/25 font-medium">The Flow</div>
                <h2 className="text-lg font-bold text-white">How it works</h2>
              </div>

              <div className="relative flex flex-col gap-0 flex-1">
                {/* connector line */}
                <div className="absolute left-[22px] top-[52px] h-[calc(100%-68px)] w-px bg-gradient-to-b from-violet-500/30 via-sky-500/20 to-violet-500/10" />

                {[
                  { num: '01', label: 'Share', desc: 'Post a real-world problem you face', color: 'emerald' },
                  { num: '02', label: 'Build', desc: 'Builders discover and create solutions', color: 'sky' },
                  { num: '03', label: 'Improve', desc: 'Community votes and shapes the product', color: 'violet' },
                ].map((step) => (
                  <div key={step.num} className="relative flex items-start gap-4 py-4">
                    <div
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xs font-bold
                        ${step.color === 'emerald' ? 'border-violet-500/25 bg-violet-500/10 text-violet-400' : ''}
                        ${step.color === 'sky' ? 'border-sky-500/25 bg-sky-500/10 text-sky-400' : ''}
                        ${step.color === 'violet' ? 'border-violet-500/25 bg-violet-500/10 text-violet-400' : ''}
                      `}
                    >
                      {step.num}
                    </div>
                    <div className="pt-1">
                      <div className="mb-0.5 text-sm font-semibold text-white">{step.label}</div>
                      <div className="text-xs leading-relaxed text-white/35">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* bottom decoration */}
              <div className="relative mt-auto pt-6 border-t border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-white/20">Cycle repeats</span>
                  <Zap className="h-4 w-4 text-amber-400/60" />
                </div>
              </div>
            </div>

            {/* CARD 4 — Example: full width bottom */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] lg:col-span-9">
              {/* header bar */}
              <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4 sm:px-8 sm:py-5 lg:px-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
                    <Sparkles className="h-4 w-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Real Example</div>
                    <div className="text-[11px] text-white/30">From problem to product</div>
                  </div>
                </div>
                <div className="hidden items-center gap-1.5 text-[11px] text-white/25 sm:flex">
                  <span>Problem</span>
                  <ArrowRight className="h-3 w-3" />
                  <span>Solution</span>
                  <ArrowRight className="h-3 w-3" />
                  <span>Outcome</span>
                  <ArrowRight className="h-3 w-3" />
                  <span className="text-violet-400/70">Result</span>
                </div>
              </div>

              {/* 4-column flow */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    icon: '👤',
                    label: 'Problem',
                    color: 'rose',
                    content: (
                      <p className="text-[13px] leading-6 text-white/40">
                        Rahul shares:{' '}
                        <span className="italic text-white/60">
                          "Finding reliable local electricians in emergencies is stressful and time-consuming."
                        </span>
                      </p>
                    ),
                  },
                  {
                    icon: '💡',
                    label: 'Solution',
                    color: 'amber',
                    content: (
                      <div className="space-y-2">
                        <p className="text-[13px] text-white/40">A developer builds a simple app that:</p>
                        <ul className="space-y-1.5">
                          {['Verified nearby electricians', 'Instant booking system', 'Ratings & response time'].map((item) => (
                            <li key={item} className="flex items-center gap-2 text-[13px] text-white/50">
                              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ),
                  },
                  {
                    icon: '🤝',
                    label: 'Outcome',
                    color: 'sky',
                    content: (
                      <p className="text-[13px] leading-6 text-white/40">
                        Users vote and suggest features like price estimates and live tracking. The app improves continuously.
                      </p>
                    ),
                  },
                  {
                    icon: '✨',
                    label: 'Result',
                    color: 'emerald',
                    content: (
                      <p className="text-[13px] leading-6 font-medium text-violet-400">
                        A real-life problem turned into a practical, community-driven solution trusted by thousands.
                      </p>
                    ),
                    isLast: true,
                  },
                ].map((step, i) => (
                  <div
                    key={step.label}
                    className={`relative p-6 sm:p-7 lg:p-8 ${i < 3 ? 'border-b border-white/[0.06] lg:border-b-0 lg:border-r' : ''}`}
                  >
                    {/* step number */}
                    <div className="mb-5 flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm
                            ${step.color === 'rose' ? 'border border-rose-500/20 bg-rose-500/10' : ''}
                            ${step.color === 'amber' ? 'border border-amber-500/20 bg-amber-500/10' : ''}
                            ${step.color === 'sky' ? 'border border-sky-500/20 bg-sky-500/10' : ''}
                            ${step.color === 'emerald' ? 'border border-violet-500/20 bg-violet-500/10' : ''}
                          `}
                        >
                          {step.icon}
                        </div>
                        <span className="text-sm font-semibold text-white">{step.label}</span>
                      </div>
                      <span className="text-[10px] text-white/20 font-medium tabular-nums">0{i + 1}</span>
                    </div>
                    {step.content}

                    {/* connecting arrow (desktop) */}
                    {i < 3 && (
                      <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#060a06]">
                        <ArrowRight className="h-3 w-3 text-white/30" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ── BOTTOM MANIFESTO STRIP ────────────────────────────── */}
          <div className="mt-5 relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-r from-violet-950/40 via-[#060a06] to-sky-950/30 p-6 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.06),transparent_60%)]" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <div className="mb-2 text-[10px] uppercase tracking-[0.28em] text-white/25">Our belief</div>
                <p className="text-lg font-semibold text-white sm:text-xl lg:text-2xl">
                  Every great product starts with a{' '}
                  <span className="bg-gradient-to-r from-violet-400 to-teal-300 bg-clip-text text-transparent">
                    real problem
                  </span>{' '}
                  worth solving.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex flex-col items-end gap-1">
                  {['Share', 'Build', 'Improve'].map((label, i) => (
                    <div key={label} className="flex items-center gap-2">
                      <span
                        className={`text-xs font-medium ${
                          i === 0 ? 'text-violet-400' : i === 1 ? 'text-sky-400' : 'text-violet-400'
                        }`}
                      >
                        {label}
                      </span>
                      <div
                        className={`h-2 rounded-full ${
                          i === 0 ? 'w-12 bg-violet-400/40' : i === 1 ? 'w-8 bg-sky-400/40' : 'w-16 bg-violet-400/40'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}