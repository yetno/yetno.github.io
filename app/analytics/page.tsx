import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ANALYTICS_METRICS, ANALYTICS_PROJECTS } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Analytics — Suyitno',
  description:
    'Turning operational logistics data, Football Manager match exports, and web scraping pipelines into actionable insights.',
};

export default function AnalyticsPage() {
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Page Header */}
      <section className="flex flex-col gap-gutter-md">
        <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase text-dark-on-surface tracking-widest text-balance">
          Analytics
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
          Turning operational logistics data, Football Manager match exports,
          and web scraping pipelines into actionable insights.
        </p>
      </section>

      {/* Key Metrics Strip */}
      <section
        aria-label="Observability highlights"
        className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md"
      >
        {ANALYTICS_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-xs"
          >
            <span className="font-body text-label-sm text-dark-on-surface-variant uppercase">
              {metric.label}
            </span>
            <span
              className={`font-display font-bold text-display-md-mobile tabular-nums ${
                metric.tone === 'secondary'
                  ? 'text-dark-secondary'
                  : 'text-dark-primary'
              }`}
            >
              {metric.value}
            </span>
            <span className="font-body text-body-md text-dark-on-surface-variant">
              {metric.sublabel}
            </span>
          </div>
        ))}
      </section>

      {/* Analytics Projects List */}
      <section aria-label="Analytics projects" className="flex flex-col gap-gutter-md">
        {ANALYTICS_PROJECTS.map((project) => (
          <article
            key={project.title}
            className="p-gutter-lg rounded-md border border-arcade-frame/60 border-l-4 border-l-spidey-red bg-dark-surface-container-low hover:border-dark-primary transition-colors duration-150 ease-out flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-body text-label-sm text-dark-secondary uppercase">
                  {project.stack}
                </span>
              </div>
              <h2 className="font-headline font-bold text-headline-md text-dark-on-surface">
                {project.title}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {project.description}
              </p>
            </div>
            <Link
              href={project.href}
              className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-lg text-dark-primary hover:text-dark-secondary whitespace-nowrap shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm"
            >
              <span>{project.cta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
