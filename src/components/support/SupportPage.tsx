import { ReactNode } from 'react';

/** Shared two-column layout for the bug report and suggestion pages. */
export default function SupportPage({
  title,
  intro,
  tips,
  children,
}: {
  title: string;
  intro: string;
  tips: string[];
  children: ReactNode;
}) {
  return (
    <div className="lg:grid lg:grid-cols-[5fr_7fr]">
      <section className="border-b-2 border-ink bg-taxi lg:border-b-0 lg:border-r-2">
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:sticky lg:top-16 lg:mx-0 lg:max-w-none lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <h1 className="text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98]">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed">{intro}</p>
          <ul className="mt-8 space-y-3">
            {tips.map((t) => (
              <li key={t} className="border-l-4 border-ink pl-4 text-[0.97rem]">{t}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:mx-0 lg:py-20 lg:pl-12 lg:pr-8">{children}</div>
      </section>
    </div>
  );
}
