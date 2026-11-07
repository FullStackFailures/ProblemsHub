import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import InstallPrompt from '@/components/ui/InstallPrompt';
import { SITE_URL } from '@/lib/siteUrl';

export const viewport: Viewport = {
  themeColor: '#FFC800',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ProblemsHub: real problems, voted on, ready to be built',
    template: '%s | ProblemsHub',
  },
  description:
    'Post the problem that keeps annoying you. Others vote "me too". Builders pick the ones worth solving.',
  keywords: 'problems, startup ideas, builders, pain points, India, validated problems',
  manifest: '/manifest.json',
  icons: { icon: '/publicicon-192.png', apple: '/publicicon-192.png' },
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'ProblemsHub' },
  openGraph: {
    title: 'ProblemsHub',
    description: 'Real problems, voted on by the people who face them.',
    url: '/',
    siteName: 'ProblemsHub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProblemsHub',
    description: 'Real problems, voted on by the people who face them.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <InstallPrompt />
      </body>
    </html>
  );
}
