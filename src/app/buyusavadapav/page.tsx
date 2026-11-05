'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { ArrowLeft, Copy, Check, ExternalLink, Zap, Globe } from "lucide-react";

// ─── Constants ───────────────────────────────────────────────────────────────

const UPI_ID = "8369002660@fam";
const PAYEE_NAME = "ProblemsHub";
const DEFAULT_NOTE = "Thanks for treating the founders of ProblemsHub 🤝";

function buildUpiUri(amount?: number, note: string = DEFAULT_NOTE) {
  const params = new URLSearchParams({ pa: UPI_ID, pn: PAYEE_NAME, cu: "INR", tn: note });
  if (amount) params.set("am", String(amount));
  return `upi://pay?${params.toString()}`;
}

const BASE_UPI_URI = buildUpiUri();

const treats = [
  {
    id: "vada-1",
    amount: 18,
    title: "1 VadaPav",
    vadaCount: 1,
    desc: "One founder gets fed. The other keeps fixing bugs.",
    badge: "Treat For One",
    note: "Thanks for treating one founder of ProblemsHub 🤝",
    color: "emerald",
    accent: "#A78BFA",
    tint: "rgba(139,92,246,0.10)",
    border: "rgba(139,92,246,0.22)",
    tier: "normal",
  },
  {
    id: "vada-2",
    amount: 36,
    title: "2 VadaPavs",
    vadaCount: 2,
    desc: "Balanced ecosystem. Both founders survive the sprint.",
    badge: "Treat For Both",
    note: "Thanks for treating both founders of ProblemsHub 🤝",
    color: "emerald",
    accent: "#A78BFA",
    tint: "rgba(139,92,246,0.10)",
    border: "rgba(139,92,246,0.22)",
    tier: "normal",
  },
  {
    id: "combo",
    amount: 46,
    title: "2 VadaPav + 2 Chai",
    vadaCount: 1,
    withChai: true,
    desc: "Full Party Package Bro 🥳🎉 — We'll shout you out on our Insta!",
    badge: "Deluxe combo",
    note: "We'll shout you out on insta DM us on @the.fullstack.failures",
    color: "sky",
    accent: "#38BDF8",
    tint: "rgba(56,189,248,0.10)",
    border: "rgba(56,189,248,0.22)",
    tier: "deluxe",
  },
] as const;

// ─── VadaPav SVG Illustration ─────────────────────────────────────────────────

function VadaPavSVG({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="VadaPav"
    >
      {/* ── Top Pav (bun dome) ── */}
      <ellipse cx="32" cy="26" rx="24" ry="15" fill="#C8843A" />
      <ellipse cx="32" cy="21" rx="22" ry="12" fill="#D9944A" />
      {/* shine highlight on top bun */}
      <ellipse cx="26" cy="16" rx="8" ry="4" fill="rgba(255,220,150,0.28)" transform="rotate(-15 26 16)" />
      {/* sesame seeds */}
      <ellipse cx="22" cy="14" rx="1.8" ry="0.9" fill="#F5E0B0" transform="rotate(-25 22 14)" />
      <ellipse cx="30" cy="11" rx="1.8" ry="0.9" fill="#F5E0B0" transform="rotate(5 30 11)" />
      <ellipse cx="38" cy="13" rx="1.8" ry="0.9" fill="#F5E0B0" transform="rotate(20 38 13)" />
      <ellipse cx="44" cy="18" rx="1.6" ry="0.8" fill="#F5E0B0" transform="rotate(10 44 18)" />

      {/* ── Green Chutney stripe ── */}
      <rect x="8" y="32" width="48" height="5" rx="2.5" fill="#3DAA5C" />
      <rect x="8" y="32" width="48" height="2.5" rx="1.5" fill="#52C472" />

      {/* ── Vada (fried potato ball) ── */}
      {/* outer crispy layer */}
      <ellipse cx="32" cy="35" rx="16" ry="9" fill="#7A4E1E" />
      {/* inner golden layer */}
      <ellipse cx="32" cy="34" rx="14" ry="7.5" fill="#9B6228" />
      {/* texture dots on vada */}
      <circle cx="26" cy="33" r="1.2" fill="rgba(0,0,0,0.18)" />
      <circle cx="32" cy="31" r="1.2" fill="rgba(0,0,0,0.18)" />
      <circle cx="38" cy="33" r="1.2" fill="rgba(0,0,0,0.18)" />
      <circle cx="29" cy="36" r="1" fill="rgba(0,0,0,0.15)" />
      <circle cx="35" cy="36.5" r="1" fill="rgba(0,0,0,0.15)" />

      {/* ── Bottom Pav ── */}
      <ellipse cx="32" cy="46" rx="24" ry="10" fill="#C8843A" />
      <ellipse cx="32" cy="51" rx="22" ry="6" fill="#B87030" />
      {/* bottom bun bottom curve */}
      <ellipse cx="32" cy="53" rx="20" ry="4" fill="#A86028" />
    </svg>
  );
}

function ChaiSVG({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Chai">
      {/* steam wiggles */}
      <path d="M18 10 Q16 7 18 4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M24 9 Q22 6 24 3" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M30 10 Q28 7 30 4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      {/* cup body */}
      <path d="M10 16 L13 42 H35 L38 16 Z" fill="#D4722A" rx="2"/>
      <path d="M10 16 L13 42 H35 L38 16 Z" fill="url(#chaiGrad)" />
      {/* tea surface */}
      <ellipse cx="24" cy="16" rx="14" ry="4" fill="#E8892E" />
      <ellipse cx="24" cy="16" rx="11" ry="2.5" fill="#F0A050" />
      {/* handle */}
      <path d="M38 20 Q46 22 46 30 Q46 38 38 36" stroke="#B85A1A" strokeWidth="3" strokeLinecap="round" fill="none"/>
      {/* saucer */}
      <ellipse cx="24" cy="43" rx="18" ry="3.5" fill="#C06820" />
      <ellipse cx="24" cy="42.5" rx="15" ry="2" fill="#D4722A" />
      <defs>
        <linearGradient id="chaiGrad" x1="10" y1="16" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8892E"/>
          <stop offset="100%" stopColor="#B85A1A"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function DonatePage() {
  const [qrCode, setQrCode] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(BASE_UPI_URI, { width: 200, margin: 2, color: { dark: "#000000", light: "#ffffff" } })
      .then((url: string) => { if (alive) setQrCode(url); })
      .catch(() => { if (alive) setQrCode(""); });
    return () => { alive = false; };
  }, []);

  async function handleCopy() {
    await navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#060a06] text-white">

      {/* ── ambient blobs ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-sky-500/[0.04] blur-[120px]" />
        <div className="absolute top-1/2 left-0 h-[300px] w-[300px] rounded-full bg-amber-500/[0.03] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">

        {/* back */}
        <Link
          href="/"
          className="group mb-10 inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm text-white/50 transition-all duration-200 hover:bg-white/[0.08] hover:text-white/80"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          Back
        </Link>

        {/* ── HERO ── */}
        <div className="mb-12 text-center">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em]"
            style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.22)", color: "#C4B5FD" }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
            Support the project
          </div>

          <h1
            className="mb-5 leading-[1.0] tracking-[-0.04em]"
            style={{ fontSize: "clamp(3rem,8vw,5.5rem)", fontWeight: 900, fontFamily: "'Manrope','Inter',sans-serif" }}
          >
            Buy us a{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#A78BFA 0%,#C4B5FD 45%,#FCD34D 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              VadaPav
            </span>
          </h1>

          {/* animated vadapav row */}
          {/* animated vadapav row */}
          <div className="mx-auto mb-5 flex items-end justify-center gap-3">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{ 
                  animationDelay: `${i * 0.2}s`, 
                  display: "inline-block", 
                  animation: "phBob 2.2s ease-in-out infinite" 
                }}
              >
                {/* Check if it's the middle index (1) to show Chai, else show VadaPav */}
                {i === 1 ? (
                  <ChaiSVG size={52} />
                ) : (
                  <VadaPavSVG size={52} />
                )}
              </span>
            ))}
          </div>

          <p className="mx-auto max-w-[600px] text-[0.95rem] leading-[1.8] text-white/40">
            ProblemsHub runs on caffeine, code, and suspiciously small snacks. If the product made you smile, send a treat. If not — send one anyway. We promise to spend it on debugging, delivery, and <em className="text-white/60 not-italic">maybe one extra chutney</em>.
          </p>
        </div>

        {/* ── MAIN GRID ── */}
        <div className="grid gap-6 xl:grid-cols-[1fr_380px]">

          {/* ─────── LEFT: UPI Panel ─────── */}
          <div
            className="relative rounded-3xl border p-7 sm:p-9"
            style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.08)" }}
          >
            {/* top glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-[260px] w-[440px] -translate-x-1/2 rounded-full bg-violet-500/[0.07] blur-[90px]" />

            {/* ── Header: Title + QR side by side ── */}
            <div className="relative mb-8 flex items-start justify-between gap-6">
              <div className="flex-1">
                <div
                  className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em]"
                  style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.22)", color: "#A78BFA" }}
                >
                  <Zap className="h-3 w-3" />
                  India / UPI
                </div>
                <h2
                  className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
                  style={{ fontFamily: "'Manrope','Inter',sans-serif" }}
                >
                  Treat via UPI
                </h2>
                <p className="mt-2 text-sm text-white/40">
                  UPI ID:{" "}
                  <span className="font-semibold text-white/80">{UPI_ID}</span>
                </p>
              </div>

              {/* QR Code */}
              <div className="shrink-0 flex flex-col items-center">
                {qrCode ? (
                  <div
                    className="rounded-2xl p-3"
                    style={{ background: "#fff", border: "4px solid rgba(139,92,246,0.25)" }}
                  >
                    <img src={qrCode} alt="UPI QR Code" className="h-28 w-28 rounded-lg lg:h-32 lg:w-32" />
                  </div>
                ) : (
                  <div
                    className="flex h-28 w-28 items-center justify-center rounded-2xl text-[0.65rem] text-white/30 lg:h-32 lg:w-32"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    Loading…
                  </div>
                )}
                <p className="mt-2 text-center text-[0.6rem] uppercase tracking-wider text-white/30">Scan to Treat Us</p>
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="relative my-7 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
              </div>
              <span className="relative px-4 text-xs uppercase tracking-wider text-white bg-[#090b14]/0 backdrop-blur-sm">
                choose your treat
              </span>
            </div>

            {/* ── Treat Cards Grid ── */}
            {/* Normal treats: 2-col on desktop */}
            <div className="mb-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/30">Normal Treat</span>
                <div className="flex-1 border-t border-white/[0.06]" />
                <span className="text-[0.6rem] text-white/20">low-cost heroics</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {treats.filter((t) => t.tier === "normal").map((item) => (
                  <TreatCard key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Deluxe combo */}
            <div className="mb-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/30">Pure Survival Combo</span>
                <div className="flex-1 border-t border-white/[0.06]" />
                <span className="text-[0.6rem] text-white/20">premium appreciation</span>
              </div>
              {treats.filter((t) => t.tier === "deluxe").map((item) => (
                <TreatCard key={item.id} item={item} />
              ))}
            </div>

            <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />

            <p className="mb-4 text-center text-[0.88rem] leading-[1.7] text-white/60">
              <span className="font-semibold text-white"> OR</span> treat us <span className="font-semibold text-white">even more</span> — 
              we're open for a{" "}
              {/* This break only triggers on mobile */}
              <br className="sm:hidden" /> 
              whole <span className="text-amber-300">7-star dinner party</span>
              <span className="font-semibold text-white"> Too</span> 😎
            </p>

            {/* Mobile-only action buttons */}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <a
                href={BASE_UPI_URI}
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-black transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg,#7C3AED,#A78BFA)",
                  boxShadow: "0 4px 20px rgba(139,92,246,0.38)",
                }}
              >
                <ExternalLink className="h-4 w-4" />
                Open UPI App
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.06]"
                style={{ borderColor: "rgba(255,255,255,0.12)", color: copied ? "#C4B5FD" : "rgba(255,255,255,0.7)" }}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy UPI ID"}
              </button>
            </div>
          </div>

          {/* ─────── RIGHT: International + Stats ─────── */}
          <div className="flex flex-col gap-6">

            {/* International Card */}
            <div
              className="relative overflow-hidden rounded-3xl border p-7 flex-1"
              style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-[240px] w-[240px] rounded-full bg-sky-500/[0.06] blur-[70px]" />

              <div className="relative">
                <div
                  className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em]"
                  style={{ background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.22)", color: "#38BDF8" }}
                >
                  <Globe className="h-3 w-3" />
                  International
                </div>

                <h2
                  className="mb-3 text-xl font-bold text-white leading-tight xl:text-2xl"
                  style={{ fontFamily: "'Manrope','Inter',sans-serif" }}
                >
                  PayPal /{" "}
                  <span className="text-white/40">Burger Protocol</span>
                </h2>

                <p className="mb-6 text-[0.85rem] leading-[1.7] text-white/40">
                  International payments are not ready yet. The founders are still negotiating with reality, banks, and menu prices.
                </p>

                {/* placeholder visual */}
                <div
                  className="mb-6 flex flex-col items-center gap-4 rounded-2xl py-7 px-4 text-center"
                  style={{ background: "rgba(56,189,248,0.04)", border: "1px solid rgba(56,189,248,0.12)" }}
                >
                  <div className="text-5xl">🌍</div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-white/70">Coming soon-ish</p>
                    <p className="text-xs leading-relaxed text-white/35">
                      Once a proper payout setup exists, we'll happily accept international support — without pretending a hamburger is a financial plan.
                    </p>
                  </div>
                </div>

                <Link
                  href="/"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold transition-all duration-200 hover:bg-white/[0.05]"
                  style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to home
                </Link>
              </div>
            </div>

            {/* Fun Stats / Founders Card */}
            <div
              className="relative overflow-hidden rounded-3xl border p-7"
              style={{ background: "rgba(255,255,255,0.018)", borderColor: "rgba(255,255,255,0.07)" }}
            >
              <div className="pointer-events-none absolute -top-10 -left-10 h-[180px] w-[180px] rounded-full bg-amber-500/[0.05] blur-[60px]" />
              <div className="relative">
                <p className="mb-4 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/25">Where your money goes</p>
                <div className="space-y-3">
                  {[
                    { label: "Extra green chutney", pct: 40, color: "#A78BFA" },
                    { label: "Server bills", pct: 35, color: "#38BDF8" },
                    { label: "Debugging fuel (chai)", pct: 25, color: "#F59E0B" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="mb-1 flex justify-between text-[0.75rem]">
                        <span className="text-white/50">{stat.label}</span>
                        <span className="font-bold" style={{ color: stat.color }}>{stat.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                        <div
                          className="h-1.5 rounded-full transition-all"
                          style={{ width: `${stat.pct}%`, background: `linear-gradient(90deg, ${stat.color}88, ${stat.color})` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[0.7rem] text-white/20 italic">*100% accurate, totally not made up</p>
              </div>
            </div>

          </div>
        </div>

        {/* ── bottom note ── */}
        <p className="mt-10 text-center text-[0.75rem] text-white/20">
          All payments go directly to the founders of ProblemsHub · No processing fees on our end 🙏
        </p>
      </div>

      <style>{`
        @keyframes phBob {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-7px); }
        }
      `}</style>
    </main>
  );
}

// ─── Treat Card Component ────────────────────────────────────────────────────

type Treat = (typeof treats)[number];

function TreatCard({ item }: { item: Treat }) {
  const uri = buildUpiUri(item.amount, item.note);
  const isDeluxe = item.tier === "deluxe";

  return (
    <a
      href={uri}
      className="group relative block overflow-hidden rounded-2xl border transition-all duration-250 hover:-translate-y-1 hover:shadow-lg"
      style={{
        background: item.tint,
        borderColor: item.border,
        boxShadow: `0 0 0 0 ${item.accent}00`,
      }}
      aria-label={`Pay ₹${item.amount} — ${item.title}`}
    >
      {/* hover sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at top left, ${item.tint.replace("0.10", "0.20")}, transparent 60%)` }}
      />

      <div className="relative p-5">
        {/* top row: badge + direct pay */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className="rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.1em] shrink-0"
            style={{ background: item.tint, border: `1px solid ${item.border}`, color: item.accent }}
          >
            {item.badge}
          </span>
          <span className="text-[0.58rem] text-white/25 shrink-0">direct pay</span>
        </div>

        {/* body: icon+title + price */}
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1.5 flex items-center gap-2">
              {/* Custom VadaPav SVGs */}
              <div className="flex items-center gap-0.5 shrink-0">
                {Array.from({ length: (item as any).vadaCount ?? 1 }).map((_, i) => (
                  <VadaPavSVG key={i} size={28} />
                ))}
                {(item as any).withChai && <ChaiSVG size={26} />}
              </div>
              <p className="text-sm font-bold text-white truncate">{item.title}</p>
            </div>
            <p className="text-[0.78rem] leading-[1.55] text-white/45">{item.desc}</p>
          </div>

          {/* price badge — now outside any overflow-clipping context */}
          <div
            className="shrink-0 rounded-2xl px-3 py-2.5 text-right ml-2"
            style={{ background: "rgba(0,0,0,0.30)", border: `1px solid ${item.border}` }}
          >
            <p
              className="text-2xl font-extrabold leading-none"
              style={{ color: item.accent, fontFamily: "'Manrope','Inter',sans-serif" }}
            >
              ₹{item.amount}
            </p>
            <p className="mt-0.5 text-[0.55rem] uppercase tracking-[0.1em] text-white/30">tap to pay</p>
          </div>
        </div>
      </div>
    </a>
  );
}