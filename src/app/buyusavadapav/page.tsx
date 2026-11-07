'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, ExternalLink } from 'lucide-react';

// ─── Constants ───────────────────────────────────────────────────────────────

const UPI_ID = 'patel2007.10@okicici';
const PAYEE_NAME = 'ProblemsHub';
const DEFAULT_NOTE = 'Thanks for treating the founders of ProblemsHub 🤝';

function buildUpiUri(amount?: number, note: string = DEFAULT_NOTE) {
  const params = new URLSearchParams({ pa: UPI_ID, pn: PAYEE_NAME, cu: 'INR', tn: note });
  if (amount) params.set('am', String(amount));
  return `upi://pay?${params.toString()}`;
}

const BASE_UPI_URI = buildUpiUri();

const TREATS = [
  {
    id: 'vada-1',
    amount: 20,
    title: '1 vada pav',
    desc: 'One founder gets fed. The other keeps fixing bugs.',
    note: 'Thanks for treating one founder of ProblemsHub 🤝',
  },
  {
    id: 'vada-2',
    amount: 40,
    title: '2 vada pavs',
    desc: 'Both founders survive the sprint.',
    note: 'Thanks for treating both founders of ProblemsHub 🤝',
  },
  {
    id: 'combo',
    amount: 60,
    title: '2 vada pavs and 2 chai',
    desc: 'The full party package. We’ll give you a shout-out on our Insta.' ,
    note: 'We’ll shout you out on insta DM us on @the.fullstack.failures',
  },
];

const SPEND = [
  { label: 'Extra green chutney', pct: 40 },
  { label: 'Server bills', pct: 35 },
  { label: 'Debugging fuel (chai)', pct: 25 },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function SupportPage() {
  const [qrCode, setQrCode] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(BASE_UPI_URI, { width: 320, margin: 2, color: { dark: '#0E1B4D', light: '#ffffff' } })
      .then((url: string) => { if (alive) setQrCode(url); })
      .catch(() => { if (alive) setQrCode(''); });
    return () => { alive = false; };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <>
      <section className="border-b-2 border-ink bg-taxi">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <h1 className="text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[0.96]">Buy us a vada pav</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
            ProblemsHub is free, with no ads and no sign-up. It runs on code, chai and very small snacks. If it helped
            you, you can send a treat. Every rupee goes to the two founders.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_380px] lg:gap-16 lg:px-8">
        <section aria-labelledby="treat-heading">
          <h2 id="treat-heading" className="text-[clamp(2rem,4vw,3rem)] font-extrabold">Pick a treat</h2>
          <p className="mt-2 text-ink-80">Tap one on your phone to open your UPI app with the amount filled in.</p>

          <ul className="mt-8 border-t-2 border-ink">
            {TREATS.map((t) => (
              <li key={t.id} className="border-b border-line">
                <a
                  href={buildUpiUri(t.amount, t.note)}
                  aria-label={`Pay ₹${t.amount} for ${t.title}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 hover:bg-taxi-soft sm:gap-8 sm:px-3"
                >
                  <span className="font-display text-5xl font-extrabold leading-none tabular-nums sm:text-6xl">₹{t.amount}</span>
                  <span className="min-w-0">
                    <span className="block text-xl font-extrabold">{t.title}</span>
                    <span className="mt-1 block text-[0.97rem] text-ink-80">{t.desc}</span>
                  </span>
                  <span className="btn btn-ink !min-h-[44px] !px-5 group-hover:bg-ink">Pay</span>
                </a>
              </li>
            ))}
          </ul>

           <p className="mt-4 max-w-xl text-[clamp(1rem,2vw,1.25rem)] font-extrabold text-[#0A1E42]">
              <span className="underline decoration-yellow-400 decoration-4 underline-offset-8">
                  Else
              </span>
                , We're open to a whole 7-star dinner party too.
           </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={BASE_UPI_URI} className="btn btn-taxi">
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Pay even more
            </a>
            <button type="button" onClick={handleCopy} className="btn btn-line">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite">{copied ? 'Copied' : 'Copy UPI ID'}</span>
            </button>
          </div>
          
          <div className="mt-7 grid gap-10 border-t-2 border-ink pt-10 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-extrabold">Where your money goes</h3>
              <ul className="mt-5 space-y-4">
                {SPEND.map((s) => (
                  <li key={s.label}>
                    <div className="flex justify-between text-[0.95rem] font-semibold">
                      <span>{s.label}</span>
                      <span className="tabular-nums">{s.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-3 border-2 border-ink bg-white" role="presentation">
                      <div className="h-full bg-taxi" style={{ width: `${s.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm italic text-ink-60">100% accurate, totally not made up.</p>
            </div>
            <div>
              <h3 className="text-2xl font-extrabold">From outside India</h3>
              <p className="mt-3 leading-relaxed text-ink-80">
                International payments aren’t ready yet. The founders are still sorting out a proper payout setup. When it
                exists, we’ll add it here.
              </p>
            </div>
          </div>
        </section>

        <aside aria-label="Pay with a QR code">
          <div className="border-2 border-ink bg-white p-6 shadow-stamp lg:sticky lg:top-24">
            <h2 className="text-2xl font-extrabold">Scan to pay</h2>
            <p className="mt-1 text-sm text-ink-80">Works with any UPI app.</p>
            <div className="mt-5 flex aspect-square items-center justify-center border-2 border-ink bg-white">
              {qrCode ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrCode} alt={`UPI QR code for ${UPI_ID}`} className="h-full w-full" />
              ) : (
                <span className="text-sm text-ink-60">Making your QR code…</span>
              )}
            </div>
            <p className="mt-5 text-sm text-ink-60">UPI ID</p>
            <p className="break-all font-display text-xl font-extrabold">{UPI_ID}</p>
          </div>
        </aside>
      </div>
    </>
  );
}

