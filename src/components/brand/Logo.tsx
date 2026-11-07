export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#FFC800" stroke="#0E1B4D" strokeWidth="2" />
      <rect x="14" y="7" width="4" height="12" rx="2" fill="#0E1B4D" />
      <circle cx="16" cy="24" r="2.4" fill="#0E1B4D" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <LogoMark />
      <span className={`font-display text-[1.15rem] font-extrabold sm:text-[1.35rem] tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        ProblemsHub
      </span>
    </span>
  );
}
