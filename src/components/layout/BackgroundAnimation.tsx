'use client';

export default function BackgroundAnimation() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(139,92,246,0.35) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div
        className="absolute -top-52 left-[-6rem] h-[600px] w-[600px] rounded-full blur-[120px]"
        style={{ background: '#A78BFA', opacity: 0.15 }}
      />
      <div
        className="absolute bottom-[10%] right-[-5rem] h-[400px] w-[400px] rounded-full blur-[120px]"
        style={{ background: '#22D3EE', opacity: 0.1 }}
      />
    </div>
  );
}
