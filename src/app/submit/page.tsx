import type { Metadata } from 'next';
import SubmitForm from '@/components/problem/SubmitForm';

export const metadata: Metadata = { title: 'Post a problem' };

const TIPS = [
  { t: 'Say when it happens', b: 'Describe the moment it bites you and how often it happens.' },
  { t: 'Say what it costs you', b: 'Time, money or stress. Concrete costs get more me-toos.' },
  { t: 'Keep the title searchable', b: 'Write it the way someone would type it into a search box.' },
];

export default function SubmitPage() {
  return (
    <div className="lg:grid lg:grid-cols-[5fr_7fr]">
      <section className="border-b-2 border-ink bg-taxi lg:border-b-0 lg:border-r-2">
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:sticky lg:top-16 lg:mx-0 lg:max-w-none lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <h1 className="text-[clamp(2.6rem,5.5vw,4.5rem)] font-extrabold leading-[0.98]">Post a problem</h1>
          <p className="mt-5 text-lg leading-relaxed">
            It goes live straight away. No sign-up, no approval queue. Builders and people who share the problem can find it.
          </p>

          <h2 className="mt-10 font-sans text-base font-extrabold" style={{ letterSpacing: 0 }}>What makes a good post</h2>
          <ul className="mt-4 space-y-5">
            {TIPS.map((tip) => (
              <li key={tip.t} className="border-l-4 border-ink pl-4">
                <p className="font-bold">{tip.t}</p>
                <p className="mt-0.5 text-[0.97rem] text-ink-80">{tip.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:mx-0 lg:py-20 lg:pl-12 lg:pr-8">
          <SubmitForm />
        </div>
      </section>
    </div>
  );
}
