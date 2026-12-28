import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { PixelAvatar } from '@/components/pixel-avatar';
import { CORE_TOOLKIT } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'About — Suyitno',
  description:
    'Background, engineering approach, and core toolkit of Suyitno.',
};

export default function AboutPage() {
  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Hero Profile Row */}
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-gutter-xl pt-gutter-md">
        <PixelAvatar priority />

        <div className="flex flex-col gap-gutter-md text-center sm:text-left">
          <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase text-dark-on-surface tracking-widest text-balance">
            About Suyitno
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
            I&apos;m a Bojonegoro-based Logistics Operations Specialist and Data
            Automation Developer, currently serving as a Floor Controller at SPX
            Express while building practical automation tools in Python and
            Google Apps Script.
          </p>
        </div>
      </section>

      {/* Narrative & Principles */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm border-l-2 border-spidey-red pl-gutter-md">
          <h2 className="font-headline font-bold text-headline-md text-dark-secondary">
            How I Work
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            I bridge hands-on warehouse floor operations with clean automation.
            Whether coordinating first-mile to last-mile parcel flow or writing
            Google Apps Script and Playwright pipelines, I focus on tools that
            cut manual friction.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm border-l-2 border-arcade-frame pl-gutter-md">
          <h2 className="font-headline font-bold text-headline-md text-dark-primary">
            Outside the Terminal
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            Away from the warehouse and keyboard, I write songs with acoustic
            guitar (low baritone G#2–G#3), analyze Persibo Bojonegoro tactics,
            produce short workplace drama clips, and play Football Manager &amp;
            eFootball.
          </p>
        </div>
      </section>

      {/* Core Toolkit Chips */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline font-bold text-headline-md text-dark-on-surface">
          Core Toolkit
        </h2>
        <div className="flex flex-wrap gap-gutter-sm">
          {CORE_TOOLKIT.map((item) => (
            <span
              key={item.label}
              className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full border bg-dark-surface-container-high font-label text-label-sm ${
                item.tone === 'secondary'
                  ? 'border-spidey-red/70 text-dark-secondary'
                  : 'border-arcade-frame/70 text-dark-primary'
              }`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </section>

      {/* Direct Contact CTA */}
      <section className="p-gutter-lg rounded-md border border-arcade-frame/60 border-l-4 border-l-spidey-red bg-dark-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-title font-bold text-title-md text-dark-on-surface">
            Want to collaborate?
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Open for logistics operations, data automation scripts, and custom
            Apps Script builds.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-spidey-red border border-spidey-red text-white font-label font-bold text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-dark-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
        >
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Get in Touch</span>
        </Link>
      </section>
    </main>
  );
}
