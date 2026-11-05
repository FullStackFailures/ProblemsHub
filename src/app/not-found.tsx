import Link from 'next/link';
import { Layers } from 'lucide-react';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: '#090b14' }}
    >
      <div className="glass-card p-10 text-center max-w-md">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)' }}
        >
          <Layers className="w-8 h-8" style={{ color: '#A78BFA' }} />
        </div>
        <h1 className="text-5xl font-extrabold mb-3" style={{ color: '#A78BFA' }}>404</h1>
        <p className="text-lg font-semibold mb-2" style={{ color: '#FFFFFF' }}>Page not found</p>
        <p className="text-sm mb-8" style={{ color: '#6B7280' }}>
          The page you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="glass-button-primary px-6 py-3 rounded-xl text-sm font-semibold">
            Go Home
          </Link>
          <Link href="/problems" className="glass-button px-6 py-3 rounded-xl text-sm font-semibold">
            Browse Problems
          </Link>
        </div>
      </div>
    </div>
  );
}
