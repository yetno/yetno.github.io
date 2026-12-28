'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  DraftingCompass,
  LayoutDashboard,
  Link2,
  ShieldCheck,
} from 'lucide-react';
import type { SystemProject } from '@/lib/portfolio-data';

type DetailTab = 'architecture' | 'workflow';

export function SystemDetailView({ project }: { project: SystemProject }) {
  const [activeTab, setActiveTab] = useState<DetailTab>('architecture');
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    const url =
      typeof window !== 'undefined' ? window.location.href : '';
    if (url && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Contextual Back Link */}
      <div>
        <Link
          href="/systems"
          className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-lg text-dark-primary hover:text-accent transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to Systems</span>
        </Link>
      </div>

      {/* Entity Header */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-spidey-red/70 bg-dark-surface-container-high text-dark-on-surface font-label text-label-sm">
            <LayoutDashboard
              className="w-3.5 h-3.5 text-dark-secondary shrink-0"
              aria-hidden="true"
            />
            <span>{project.detailPillLabel}</span>
          </span>
          <span className="font-body text-label-sm text-dark-primary tabular-nums">
            {project.detailHighlight}
          </span>
        </div>

        <h1 className="font-display font-bold text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
          {project.title}
        </h1>

        <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
          {project.detailDescription}
        </p>
      </section>

      {/* Key Attributes Grid */}
      <section
        aria-label="Key system attributes"
        className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md p-gutter-lg rounded border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low"
      >
        {project.attributes.map((attr) => (
          <div key={attr.label} className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-sm text-dark-on-surface-variant uppercase">
              {attr.label}
            </span>
            <span
              className={`font-title font-bold text-title-md tabular-nums ${
                attr.tone === 'primary'
                  ? 'text-dark-primary'
                  : 'text-dark-secondary'
              }`}
            >
              {attr.value}
            </span>
          </div>
        ))}
      </section>

      {/* Key Actions Row */}
      <section
        aria-label="Key actions"
        className="flex flex-wrap items-center gap-gutter-md"
      >
        <button
          type="button"
          aria-pressed={activeTab === 'architecture'}
          onClick={() => setActiveTab('architecture')}
          className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border font-label font-bold text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
            activeTab === 'architecture'
              ? 'bg-spidey-red border-spidey-red text-white hover:bg-dark-secondary-container'
              : 'bg-dark-surface-container-high border-arcade-frame text-dark-primary hover:border-spidey-red hover:text-dark-secondary'
          }`}
        >
          <DraftingCompass className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{project.primaryTabLabel}</span>
        </button>

        <button
          type="button"
          aria-pressed={activeTab === 'workflow'}
          onClick={() => setActiveTab('workflow')}
          className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border font-label font-bold text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
            activeTab === 'workflow'
              ? 'bg-spidey-red border-spidey-red text-white hover:bg-dark-secondary-container'
              : 'bg-dark-surface-container-high border-arcade-frame text-dark-primary hover:border-spidey-red hover:text-dark-secondary'
          }`}
        >
          <ShieldCheck
            className={`w-4 h-4 shrink-0 ${
              activeTab === 'workflow' ? 'text-white' : 'text-dark-secondary'
            }`}
            aria-hidden="true"
          />
          <span>{project.secondaryTabLabel}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-arcade-frame/70 bg-dark-surface-container-high text-dark-on-surface font-label font-bold text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ease-out hover:border-spidey-red hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
        >
          {copied ? (
            <Check
              className="w-4 h-4 text-dark-secondary shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Link2
              className="w-4 h-4 text-dark-primary shrink-0"
              aria-hidden="true"
            />
          )}
          <span>{copied ? 'Link Copied' : 'Copy Case Study Link'}</span>
        </button>
      </section>

      {/* Interactive Architecture / Approval Flow Output Preview */}
      <section className="p-gutter-lg rounded border border-arcade-frame/60 border-l-4 border-l-spidey-red bg-dark-surface-container-lowest flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm border-b border-arcade-frame/40 pb-gutter-sm">
          <span className="font-body text-label-sm text-dark-secondary uppercase">
            {activeTab === 'architecture'
              ? project.architectureTitle
              : project.workflowTitle}
          </span>
          <span className="font-body text-label-sm text-dark-primary tabular-nums">
            {project.architectureTag}
          </span>
        </div>

        {activeTab === 'architecture' ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {project.architectureSpecs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-sm text-dark-on-surface-variant">
                  {spec.label}
                </span>
                <span
                  className={`font-headline font-bold text-headline-md tabular-nums ${
                    spec.tone === 'primary'
                      ? 'text-dark-primary'
                      : spec.tone === 'secondary'
                        ? 'text-dark-secondary'
                        : 'text-dark-on-surface'
                  }`}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-sm">
            {project.workflowSteps.map((step) => (
              <p
                key={step}
                className="font-body text-body-md text-dark-on-surface-variant text-pretty"
              >
                {step}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Architecture & Outcome Narrative */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl pt-gutter-sm">
        <div className="flex flex-col gap-gutter-sm border-l-2 border-spidey-red pl-gutter-md">
          <h2 className="font-headline font-bold text-headline-md text-dark-secondary">
            {project.scopeTitle}
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            {project.scopeBody}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm border-l-2 border-arcade-frame pl-gutter-md">
          <h2 className="font-headline font-bold text-headline-md text-dark-primary">
            {project.solutionTitle}
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            {project.solutionBody}
          </p>
        </div>
      </section>
    </main>
  );
}
