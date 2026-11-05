import type { Metadata, Viewport } from 'next';
import './globals.css';
import InstallPrompt from '@/components/ui/InstallPrompt';
import { SITE_URL } from '@/lib/siteUrl';

// Updated Viewport: Locked to 1:1 scale to prevent "Zoom" bugs in Brave/Quetta
export const viewport: Viewport = {
  themeColor: '#A78BFA',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ProblemsHub - Real Problems, Real Solutions',
  description:
    'Where real-world problems meet passionate builders. Share problems, discover opportunities, build solutions.',
  keywords: 'problems, solutions, startups, builders, ideas, pain points',
  manifest: '/manifest.json',
  icons: {
    icon: '/publicicon-192.png', // Point to your icon in the public folder
    apple: '/publicicon-192.png', // For iOS home screen
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'ProblemsHub',
  },
  openGraph: {
    title: 'ProblemsHub',
    description: 'Share real-world problems and discover building opportunities',
    url: '/',
    siteName: 'ProblemsHub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProblemsHub',
    description: 'Share real-world problems and discover building opportunities',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
        <InstallPrompt />
      </body>
    </html>
  );
}