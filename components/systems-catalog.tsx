'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SYSTEM_PROJECTS, type SystemCategory } from '@/lib/portfolio-data';

type FilterValue = 'all' | SystemCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'automation', label: 'Web / Automation' },
  { value: 'creative', label: 'Creative Coding' },
  { value: 'linux-lab', label: 'Linux Lab' },
];

export function SystemsCatalog() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? SYSTEM_PROJECTS
      : SYSTEM_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Page Header */}
      <section className="flex flex-col gap-gutter-md">
        <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase text-dark-on-surface tracking-widest text-balance">
          Projects &amp; Learning
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
          Concepts, UI design explorations, learning projects, and personal
          Linux experiments built to grow digital and technical capability.
        </p>

        {/* Interactive Filter Controls */}
        <div
          className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"
          role="group"
          aria-label="Filter projects by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(option.value)}
                className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                  isSelected
                    ? 'border-spidey-red bg-spidey-red text-white font-bold'
                    : 'border-arcade-frame/70 bg-dark-surface-container-high text-dark-primary hover:border-spidey-red hover:text-dark-secondary'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Projects Grid */}
      <section
        aria-label="Projects and learning list"
        className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low hover:border-dark-primary transition-colors duration-150 ease-out"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-body text-label-sm text-dark-secondary uppercase">
                    {project.categoryLabel}
                  </span>
                  <span className="font-body text-label-sm text-dark-primary">
                    {project.status}
                  </span>
                </div>
                <h2 className="font-headline font-bold text-headline-md text-dark-on-surface">
                  {project.title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {project.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-arcade-frame/40">
                <span className="font-body text-label-sm text-dark-on-surface-variant">
                  {project.stackSummary}
                </span>
                <Link
                  href={`/systems/${project.slug}`}
                  className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-lg text-dark-primary hover:text-dark-secondary whitespace-nowrap shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm"
                >
                  <span>{project.actionLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </section>
    </main>
  );
}
