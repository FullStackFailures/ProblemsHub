import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Why we built this' };

const FLOW = [
  { t: 'Share', b: 'Someone posts a real problem they face.' },
  { t: 'Build', b: 'A builder finds it and makes something that fixes it.' },
  { t: 'Improve', b: 'People vote and comment, and the product gets better.' },
];

const EXAMPLE = [
  { label: 'The problem', body: 'Rahul posts: “Finding a reliable local electrician in an emergency is stressful and slow.”' },
  { label: 'The fix', body: 'A developer builds an app with verified nearby electricians, instant booking, and ratings with response times.' },
  { label: 'The feedback', body: 'Users vote for price estimates and live tracking. The app keeps improving.' },
  { label: 'The result', body: 'A real problem becomes a practical product that thousands of people trust.' },
];

export default function PurposePage() {
  return (
    <>
      <section className="border-b-2 border-ink bg-taxi">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <h1 className="max-w-4xl text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[0.96]">
            Every good product starts with a real problem.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed">
            ProblemsHub connects the people who have problems with the people who can build solutions. It is simple,
            transparent and useful, with no clutter and no noise.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-8">
          <div>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">What we’re here to do</h2>
            <p className="mt-5 max-w-lg text-[1.08rem] leading-8 text-ink-80">
              We help people publish painful, real-world problems so builders, developers and independent creators can see what
              actually needs solving, then design products and services that address it in a meaningful way.
            </p>
            <p className="mt-4 max-w-lg text-[1.08rem] leading-8 text-ink-80">
              Our principle is signal over noise: validated problems, thoughtful ideas and feedback you can act on.
            </p>
          </div>

          <ol className="border-t-2 border-ink">
            {FLOW.map((f, i) => (
              <li key={f.t} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line py-6">
                <span className="font-display text-4xl font-extrabold text-taxi-deep">{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-extrabold">{f.t}</h3>
                  <p className="mt-1 text-ink-80">{f.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t-2 border-ink bg-cloud py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold">A real example</h2>
          <p className="mt-3 text-lg text-ink-80">From a problem to a product.</p>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {EXAMPLE.map((e, i) => (
              <li key={e.label} className={`border-2 border-ink p-6 ${i === 3 ? 'bg-taxi' : 'bg-white'}`}>
                <h3 className="text-xl font-extrabold">{e.label}</h3>
                <p className="mt-3 leading-relaxed text-ink-80" style={i === 3 ? { color: '#0E1B4D' } : undefined}>{e.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/submit" className="btn btn-ink">Post a problem</Link>
            <Link href="/problems" className="btn btn-line">Browse problems</Link>
          </div>
        </div>
      </section>
    </>
  );
}
