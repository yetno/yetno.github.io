import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { PixelAvatar } from '@/components/pixel-avatar';
import {
  INTERESTS,
  PROFESSIONAL_SUMMARY,
  PROFILE,
  SKILLS,
} from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'About — Suyitno',
  description:
    'Profile, logistics experience highlights, career direction, skills, and interests of Suyitno (Yitno).',
};

export default function AboutPage() {
  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Hero Profile Row */}
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-gutter-xl pt-gutter-md">
        <PixelAvatar priority />

        <div className="flex flex-col gap-gutter-md text-center sm:text-left">
          <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase text-dark-on-surface tracking-widest text-balance">
            About {PROFILE.displayName}
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
            {PROFILE.shortBio}
          </p>
          <p className="font-body text-label-sm text-dark-primary">
            Based in {PROFILE.location.publicDisplay} ·{' '}
            {PROFILE.education.level} — {PROFILE.education.fieldOfStudy} (
            {PROFILE.education.graduationYear})
          </p>
        </div>
      </section>

      {/* Experience Highlights & Career Direction */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm border-l-2 border-spidey-red pl-gutter-md">
          <h2 className="font-headline font-bold text-headline-md text-dark-secondary">
            Experience Highlights
          </h2>
          <p className="font-body text-label-sm text-dark-primary">
            Industry: {PROFESSIONAL_SUMMARY.industry.join(' · ')}
          </p>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant text-pretty">
            {PROFESSIONAL_SUMMARY.experienceHighlights.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm border-l-2 border-arcade-frame pl-gutter-md">
          <h2 className="font-headline font-bold text-headline-md text-dark-primary">
            Career Direction
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            {PROFILE.positioning}
          </p>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            {PROFESSIONAL_SUMMARY.careerDirection.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Skills separated by proven experience vs learning */}
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline font-bold text-headline-md text-dark-on-surface">
            Skills &amp; Technologies
          </h2>
          <p className="font-body text-label-sm text-dark-on-surface-variant text-pretty">
            {SKILLS.levelNote}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-sm">
            <h3 className="font-title font-bold text-title-md text-dark-secondary">
              Logistics &amp; Warehouse
            </h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-label-sm text-dark-on-surface-variant">
              {SKILLS.logisticsAndWarehouse.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-arcade-frame bg-dark-surface-container-low flex flex-col gap-gutter-sm">
            <h3 className="font-title font-bold text-title-md text-dark-primary">
              Technical &amp; Basic IT
            </h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-label-sm text-dark-on-surface-variant">
              {SKILLS.technicalAndIt.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-sm">
            <h3 className="font-title font-bold text-title-md text-dark-secondary">
              Software &amp; Learning
            </h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-label-sm text-dark-on-surface-variant">
              {SKILLS.softwareAndTools.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline font-bold text-headline-md text-dark-on-surface">
          Interests
        </h2>
        <div className="flex flex-wrap gap-gutter-sm">
          {INTERESTS.map((interest, idx) => (
            <span
              key={interest}
              className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full border bg-dark-surface-container-high font-label text-label-sm ${
                idx % 2 === 0
                  ? 'border-spidey-red/70 text-dark-secondary'
                  : 'border-arcade-frame/70 text-dark-primary'
              }`}
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      {/* Direct Contact CTA */}
      <section className="p-gutter-lg rounded-md border border-arcade-frame/60 border-l-4 border-l-spidey-red bg-dark-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-title font-bold text-title-md text-dark-on-surface">
            Want to connect or collaborate?
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Open to conversations about warehouse operations, floor control,
            systems, and workflow automation.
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
