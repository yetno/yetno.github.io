import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Resume — Suyitno',
  description:
    'Work experience, skills, languages, and education of Suyitno.',
};

export default function ResumePage() {
  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase text-dark-on-surface tracking-widest text-balance">
            Resume
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface">
            Suyitno — Logistics Operations Specialist &amp; Data Automation
            Developer · Bojonegoro, Jawa Timur
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-spidey-red border border-spidey-red text-white font-label font-bold text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-dark-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
        >
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Contact Suyitno</span>
        </Link>
      </section>

      {/* Experience Timeline */}
      <section aria-label="Work experience" className="flex flex-col gap-gutter-md">
        <h2 className="font-headline font-bold text-headline-md text-dark-secondary uppercase">
          Experience
        </h2>

        <div className="flex flex-col gap-gutter-md">
          {EXPERIENCE_TIMELINE.map((item) => (
            <article
              key={item.role}
              className="p-gutter-lg rounded-md border border-arcade-frame/60 border-l-4 border-l-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-sm"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                <h3 className="font-title font-bold text-title-md text-dark-on-surface">
                  {item.role}
                </h3>
                <span
                  className={`font-body text-label-sm tabular-nums ${
                    item.tone === 'secondary'
                      ? 'text-dark-secondary'
                      : 'text-dark-primary'
                  }`}
                >
                  {item.period}
                </span>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Skills & Education */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-sm">
          <h2 className="font-headline font-bold text-headline-md text-dark-secondary uppercase">
            Skills &amp; Languages
          </h2>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            <li>Ops: Floor Control, Warehousing, First/Last-Mile, Hub Admin</li>
            <li>Dev: Python, Playwright, BeautifulSoup, Google Apps Script</li>
            <li>Systems: Arch Linux (bspwm), Networking, HTML/CSS/JS/Three.js</li>
            <li>
              Languages: Bahasa Indonesia (Native), English (Reading/Listening)
            </li>
          </ul>
        </div>

        <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-arcade-frame bg-dark-surface-container-low flex flex-col gap-gutter-sm">
          <h2 className="font-headline font-bold text-headline-md text-dark-primary uppercase">
            Education
          </h2>
          <p className="font-title font-bold text-title-md text-dark-on-surface">
            SMK — Teknik Komputer dan Jaringan (TKJ)
          </p>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Graduated 2019 · Computer &amp; Network Engineering
          </p>
        </div>
      </section>
    </main>
  );
}
