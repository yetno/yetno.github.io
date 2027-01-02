import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PixelAvatar } from '@/components/pixel-avatar';
import { PROFILE } from '@/lib/portfolio-data';

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col items-center px-page-margin pt-gutter-xl pb-section">
      {/* Hero Name & Subtitle */}
      <section className="w-full max-w-4xl text-center pt-gutter-sm sm:pt-gutter-md pb-gutter-xl">
        <h1 className="font-display font-bold text-display-lg-mobile md:text-display-lg uppercase text-dark-on-surface tracking-widest text-balance">
          {PROFILE.displayName}
        </h1>

        <p className="mt-gutter-md">
          <span className="font-headline font-bold text-label-sm sm:text-headline-md uppercase text-dark-secondary tracking-widest">
            {PROFILE.headline}
          </span>
        </p>

        <p className="mt-gutter-sm font-body text-label-sm text-dark-primary">
          {PROFILE.location.publicDisplay}
        </p>
      </section>

      {/* Signature Circular Pixel-Art Avatar */}
      <div className="mt-gutter-md mb-gutter-xl flex justify-center">
        <PixelAvatar priority />
      </div>

      {/* Minimalist Intro Content */}
      <div className="w-full max-w-md mx-auto flex flex-col gap-gutter-lg">
        <section className="flex flex-col gap-gutter-lg text-left">
          <p className="font-body text-body-lg text-dark-on-surface text-pretty">
            Hi, I&apos;m {PROFILE.preferredName}.
          </p>

          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            {PROFILE.shortBio}
          </p>

          <p className="font-body text-body-md text-dark-on-surface text-pretty">
            {PROFILE.positioning}
          </p>
        </section>

        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <Link
            href="/resume"
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-spidey-red border border-spidey-red text-white font-label font-bold text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-dark-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <span>View Resume</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            href="/systems"
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-arcade-frame bg-dark-surface-container-high text-dark-primary font-label font-bold text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:border-spidey-red hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <span>Projects &amp; Learning</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
