import type { Metadata } from 'next';
import { HARDWARE_AND_LAB } from '@/lib/portfolio-data';
import { NetworkDiagnostics } from '@/components/network-diagnostics';

export const metadata: Metadata = {
  title: 'Learning & Lab — Suyitno',
  description:
    'Live visitor latency and network speed check, personal lab hardware, and Linux focus areas.',
};

export default function AnalyticsPage() {
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Page Header */}
      <section className="flex flex-col gap-gutter-md">
        <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase text-dark-on-surface tracking-widest text-balance">
          Learning &amp; Lab
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
          Quick latency and network speed check for your connection to this
          site, alongside my personal lab hardware and focus areas.
        </p>
      </section>

      {/* Live Visitor Latency & Network Speed Strip */}
      <NetworkDiagnostics />

      {/* Hardware & Personal Lab */}
      <section
        aria-label="Personal hardware and lab focus"
        className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg"
      >
        <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-sm">
          <h2 className="font-headline font-bold text-headline-md text-dark-secondary uppercase">
            Personal Hardware
          </h2>
          <p className="font-title font-bold text-title-md text-dark-on-surface">
            {HARDWARE_AND_LAB.device}
          </p>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant tabular-nums">
            <li>CPU: {HARDWARE_AND_LAB.cpu}</li>
            <li>RAM: {HARDWARE_AND_LAB.ram}</li>
            <li>Storage: {HARDWARE_AND_LAB.storage}</li>
            <li>GPU: {HARDWARE_AND_LAB.graphics.join(' · ')}</li>
          </ul>
          <p className="font-body text-label-sm text-dark-on-surface-variant/80 pt-gutter-xs">
            {HARDWARE_AND_LAB.note}
          </p>
        </div>

        <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-arcade-frame bg-dark-surface-container-low flex flex-col gap-gutter-sm">
          <h2 className="font-headline font-bold text-headline-md text-dark-primary uppercase">
            Lab Focus
          </h2>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            {HARDWARE_AND_LAB.labFocus.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
