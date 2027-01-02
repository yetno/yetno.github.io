import type { Metadata } from 'next';
import { Silkscreen, Space_Mono } from 'next/font/google';
import './globals.css';
import { ArcadeShell } from '@/components/arcade-shell';

const silkscreen = Silkscreen({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-silkscreen',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Suyitno — Logistics Operations & Floor Control',
  description:
    'Portfolio of Suyitno (Yitno) — Logistics operations, warehouse administration (WMS), and floor control professional based in Bojonegoro, Indonesia.',
  openGraph: {
    title: 'Suyitno — Logistics Operations & Floor Control',
    description:
      'Portfolio of Suyitno (Yitno) — Logistics operations, warehouse administration (WMS), and floor control professional based in Bojonegoro, Indonesia.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suyitno — Logistics Operations & Floor Control',
    description:
      'Portfolio of Suyitno (Yitno) — Logistics operations, warehouse administration (WMS), and floor control professional based in Bojonegoro, Indonesia.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${silkscreen.variable} ${spaceMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-accent selection:text-dark-on-primary"
      >
        <ArcadeShell>{children}</ArcadeShell>
      </body>
    </html>
  );
}
