import Link from 'next/link';
import { getStatsData, EMPTY_STATS } from '@/lib/services/stats';
import { getTopProblems, ProblemSummary } from '@/lib/services/problems';
import { CATEGORIES } from '@/lib/constants';
import HeroSlip from '@/components/home/HeroSlip';
import TopRail from '@/components/home/TopRail';
import ShareButton from '@/components/ui/ShareButton';

export const revalidate = 0;

const STEPS = [
  { title: 'Post it', body: 'Describe the problem in a few lines. There is no account and no sign-up.' },
  { title: 'Collect me-toos', body: 'People who face the same thing vote. More votes means more people are affected.' },
  { title: 'Get it built', body: 'Builders read the list and pick one. You mark it Being built, then Solved.' },
];

export default async function HomePage() {
  const [stats, top] = await Promise.all([
    getStatsData().catch(() => EMPTY_STATS),
    getTopProblems(10).catch(() => [] as ProblemSummary[]),
  ]);

  const categories = CATEGORIES.map((c) => ({ ...c, count: stats.categoryCounts[c.value] ?? 0 }));

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden border-b-2 border-ink bg-taxi">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8 lg:py-24">
          <div>
            <h1 className="text-[clamp(3rem,7.2vw,6.25rem)] font-extrabold leading-[0.95]">
              Got a problem? Let a builder fix it.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed sm:text-xl">
              Post the thing that keeps annoying you. People who feel the same vote “me too”. Builders pick the
              problems worth solving.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/submit" className="btn btn-ink !min-h-[52px] !px-7 text-base">Post a problem</Link>
              <Link href="/problems" className="text-base font-bold underline decoration-2 underline-offset-[6px] hover:decoration-4">
                Browse all problems
              </Link>
            </div>
            <p className="mt-10 max-w-lg text-[0.97rem] leading-relaxed">
              {stats.totalProblems > 0 ? (
                <>
                  <strong>{stats.totalProblems.toLocaleString('en-IN')}</strong> problems posted so far, with{' '}
                  <strong>{stats.totalVotes.toLocaleString('en-IN')}</strong> me-toos.{' '}
                  <strong>{stats.beingBuilt.toLocaleString('en-IN')}</strong> are being built and{' '}
                  <strong>{stats.solved.toLocaleString('en-IN')}</strong> are solved.
                </>
              ) : (
                <>Nothing posted yet. Yours could be the first.</>
              )}
            </p>
          </div>

          <div className="mx-auto w-full max-w-[520px] lg:max-w-none lg:pl-6">
            <HeroSlip problems={top.slice(0, 5)} />
          </div>
        </div>
      </section>

      {/* Top 10 */}
      {top.length > 0 && (
        <section className="bg-white py-16 md:py-24" aria-labelledby="top-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="top-heading" className="text-[clamp(2.2rem,5vw,3.75rem)] font-extrabold">The {top.length} most felt problems</h2>
                <p className="mt-3 max-w-xl text-lg text-ink-80">Ranked by me-toos. If you want an idea people already need, start here.</p>
              </div>
            </div>
            <div className="mt-6">
              <TopRail problems={top} />
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="border-y-2 border-ink bg-cloud py-16 md:py-24" aria-labelledby="how-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="how-heading" className="max-w-2xl text-[clamp(2.2rem,5vw,3.75rem)] font-extrabold">
            How a problem becomes a product
          </h2>

          <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            <span aria-hidden="true" className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-[3px] bg-ink md:left-0 md:top-[11px] md:h-[3px] md:w-full" />
            {STEPS.map((s, idx) => (
              <li key={s.title} className="relative pl-12 md:pl-0 md:pt-12">
                <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-ink bg-taxi md:top-0" aria-hidden="true" />
                <p className="text-sm font-bold text-ink-60">Stop {idx + 1}</p>
                <h3 className="mt-1 text-3xl font-extrabold">{s.title}</h3>
                <p className="mt-3 max-w-sm text-[1.02rem] leading-relaxed text-ink-80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="cat-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="cat-heading" className="text-[clamp(2.2rem,5vw,3.75rem)] font-extrabold">Browse by category</h2>
          <ul className="mt-10 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12">
            {categories.map((c) => (
              <li key={c.value} className="border-b border-line">
                <Link href={`/problems?category=${encodeURIComponent(c.value)}`} className="group flex items-baseline justify-between gap-4 py-4 hover:bg-taxi-soft sm:px-2">
                  <span className="text-lg font-bold group-hover:underline decoration-2 underline-offset-4">{c.label}</span>
                  <span className="text-sm tabular-nums text-ink-60">{c.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing band */}
      <section className="border-t-2 border-ink bg-taxi py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-8">
          <div>
            <h2 className="text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[0.98]">
              Your annoyance is someone’s next product.
            </h2>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/submit" className="btn btn-ink !min-h-[52px] !px-7 text-base">Post a problem</Link>
              <ShareButton title="ProblemsHub" label="Share with a builder" className="btn btn-line !min-h-[52px] !px-6 text-base" />
            </div>
          </div>
          <p className="max-w-sm text-[1.02rem] leading-relaxed">
            ProblemsHub is free and run by its two founders. If it helped you, you can chip in from{' '}
            <Link href="/buyusavadapav" className="font-bold underline decoration-2 underline-offset-4">₹18 for a vada pav</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
