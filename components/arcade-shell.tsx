'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig, motion } from 'motion/react';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/systems', label: 'Systems' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact Me' },
];

export function ArcadeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-dark-surface-container crt-scanlines border-4 border-arcade-frame">
        {/* Top Navigation Bar */}
        <header className="relative z-20 bg-nav-bar border-b-2 border-arcade-frame">
          <nav aria-label="Primary" className="max-w-5xl mx-auto px-page-margin">
            <ul className="flex flex-wrap items-center justify-center gap-x-gutter-md gap-y-0 sm:gap-gutter-xl">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`inline-block py-gutter-md font-label font-bold text-label-lg whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                        active
                          ? 'text-dark-primary border-spidey-red'
                          : 'text-dark-on-surface-variant border-transparent hover:text-dark-on-surface'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </header>

        {/* Arcade Horizon Arc & Spider-Web Background */}
        <div className="relative flex-1 flex flex-col">
          {/* Curved Horizon Layer */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden z-0 ${
              isHome ? 'h-72 sm:h-80' : 'h-64 sm:h-72'
            }`}
          >
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M0,0 L1440,0 L1440,190 Q720,305 0,190 Z"
                className="fill-horizon"
              />
              <path
                d="M0,190 Q720,305 1440,190"
                fill="none"
                strokeWidth="3"
                className="stroke-spidey-red/80"
              />
            </svg>
          </div>

          {/* Spider-Man Web Motif Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden z-0"
          >
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full opacity-45"
            >
              {/* Top-Left Corner Web */}
              <g
                className="stroke-dark-outline-variant"
                strokeWidth="1.25"
                fill="none"
              >
                <line x1="0" y1="180" x2="420" y2="180" />
                <line x1="0" y1="180" x2="400" y2="320" />
                <line x1="0" y1="180" x2="320" y2="450" />
                <line x1="0" y1="180" x2="190" y2="540" />
                <line x1="0" y1="180" x2="0" y2="580" />
                <path d="M 110,180 Q 95,215 103,220 Q 80,250 78,255 Q 48,275 45,278 Q 20,288 0,290" />
                <path d="M 215,180 Q 190,235 205,252 Q 160,300 162,318 Q 105,350 96,365 Q 45,380 0,390" />
                <path d="M 325,180 Q 290,260 308,286 Q 240,355 245,382 Q 160,425 145,448 Q 70,468 0,485" />
              </g>
              {/* Top-Right Corner Web */}
              <g
                className="stroke-dark-outline-variant"
                strokeWidth="1.25"
                fill="none"
              >
                <line x1="1440" y1="180" x2="1020" y2="180" />
                <line x1="1440" y1="180" x2="1040" y2="320" />
                <line x1="1440" y1="180" x2="1120" y2="450" />
                <line x1="1440" y1="180" x2="1250" y2="540" />
                <line x1="1440" y1="180" x2="1440" y2="580" />
                <path d="M 1330,180 Q 1345,215 1337,220 Q 1360,250 1362,255 Q 1392,275 1395,278 Q 1420,288 1440,290" />
                <path d="M 1225,180 Q 1250,235 1235,252 Q 1280,300 1278,318 Q 1335,350 1344,365 Q 1395,380 1440,390" />
                <path d="M 1115,180 Q 1150,260 1132,286 Q 1200,355 1195,382 Q 1280,425 1295,448 Q 1370,468 1440,485" />
              </g>
              {/* Bottom-Right Web */}
              <g
                className="stroke-dark-outline-variant"
                strokeWidth="1.25"
                fill="none"
              >
                <line x1="1440" y1="900" x2="1160" y2="900" />
                <line x1="1440" y1="900" x2="1190" y2="780" />
                <line x1="1440" y1="900" x2="1280" y2="680" />
                <line x1="1440" y1="900" x2="1440" y2="630" />
                <path d="M 1340,900 Q 1350,860 1344,854 Q 1368,822 1376,818 Q 1408,798 1440,795" />
                <path d="M 1240,900 Q 1258,835 1246,818 Q 1295,765 1312,756 Q 1375,720 1440,712" />
              </g>
              {/* Subtle Center Spider Emblem on Home */}
              {isHome && (
                <g
                  className="fill-dark-outline-variant/20 stroke-dark-outline-variant/35"
                  strokeWidth="1.5"
                >
                  <ellipse cx="720" cy="495" rx="18" ry="26" />
                  <circle cx="720" cy="462" r="10" />
                  <polyline points="708,468 668,428 652,375" fill="none" />
                  <polyline points="732,468 772,428 788,375" fill="none" />
                  <polyline points="704,485 654,470 634,435" fill="none" />
                  <polyline points="736,485 786,470 806,435" fill="none" />
                  <polyline points="704,504 654,522 638,568" fill="none" />
                  <polyline points="736,504 786,522 802,568" fill="none" />
                  <polyline points="710,518 674,564 664,616" fill="none" />
                  <polyline points="730,518 766,564 776,616" fill="none" />
                </g>
              )}
              {/* Red Web Anchor Nodes */}
              <circle cx="205" cy="252" r="3" className="fill-spidey-red" />
              <circle cx="1235" cy="252" r="3" className="fill-spidey-red" />
              <circle cx="1312" cy="756" r="3" className="fill-spidey-red" />
            </svg>
          </div>

          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 flex-1 flex flex-col"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
