'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
} from '@/lib/portfolio-data';

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('logistics');
  const [message, setMessage] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const sender = name.trim() || 'there';
    setSubmittedName(sender);
    setName('');
    setEmail('');
    setTopic('logistics');
    setMessage('');
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT_EMAIL).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleProfileClick = (platform: string) => {
    setProfileNotice(
      `${platform} profile URL can be added in portfolio data. In the meantime, please email ${CONTACT_EMAIL}.`
    );
  };

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
      {/* Contextual Back Link & Page Title */}
      <section className="flex flex-col gap-gutter-md">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-lg text-dark-primary hover:text-accent transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        <h1 className="font-display font-bold text-display-md-mobile md:text-display-md uppercase text-dark-on-surface tracking-widest text-balance">
          Get in Touch
        </h1>

        <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
          Available for logistics operations, Google Apps Script &amp; Python
          automation, and data pipeline projects. Send a direct note or connect
          below.
        </p>
      </section>

      {/* Two-Column Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Contact Form */}
        <section
          aria-label="Contact form"
          className="lg:col-span-7 p-gutter-lg sm:p-gutter-xl rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="contact-name"
                  className="font-label font-bold text-label-lg text-dark-on-surface"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Raka Pratama"
                  className="w-full rounded border border-arcade-frame/60 bg-dark-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-spidey-red focus:ring-1 focus:ring-spidey-red focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="contact-email"
                  className="font-label font-bold text-label-lg text-dark-on-surface"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="raka@company.io"
                  className="w-full rounded border border-arcade-frame/60 bg-dark-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-spidey-red focus:ring-1 focus:ring-spidey-red focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="contact-topic"
                className="font-label font-bold text-label-lg text-dark-on-surface"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded border border-arcade-frame/60 bg-dark-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface focus:border-spidey-red focus:ring-1 focus:ring-spidey-red focus:outline-none"
              >
                <option value="logistics">
                  Logistics &amp; Warehouse Operations
                </option>
                <option value="automation">
                  Python &amp; Google Apps Script Automation
                </option>
                <option value="scraping">
                  Web Scraping &amp; Data Pipelines
                </option>
                <option value="other">General Inquiry</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="contact-message"
                className="font-label font-bold text-label-lg text-dark-on-surface"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your stack, timeline, or what you're looking to solve..."
                className="w-full rounded border border-arcade-frame/60 bg-dark-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-spidey-red focus:ring-1 focus:ring-spidey-red focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-spidey-red border border-spidey-red text-white font-label font-bold text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ease-out hover:bg-dark-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send Message</span>
              </button>

              <span className="font-body text-label-sm text-dark-on-surface-variant">
                Usually replies within 24 hours
              </span>
            </div>

            {/* Confirmation Banner */}
            {submittedName && (
              <div
                role="status"
                className="p-gutter-md rounded border border-spidey-red bg-dark-surface-container-high flex items-center gap-gutter-sm"
              >
                <CheckCircle2
                  className="w-4 h-4 text-dark-secondary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md text-dark-on-surface">
                  Thanks, {submittedName}. Message queued — Suyitno will get
                  back to you shortly.
                </span>
              </div>
            )}
          </form>
        </section>

        {/* Right Column: Map & Social Links */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          {/* Location & Map Card */}
          <section
            aria-label="Location map"
            className="rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low overflow-hidden"
          >
            <div className="relative h-48 w-full bg-dark-surface-container-lowest">
              {!mapError ? (
                <Image
                  src="/images/bojonegoro_location_map.jpg"
                  alt="Stylized dark-mode street map of Bojonegoro, Indonesia"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                  onError={() => setMapError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-dark-surface-container-lowest via-horizon/40 to-dark-surface-container-low" />
              )}
              {/* Stylized Location Pin Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-lowest/90 border-2 border-spidey-red ring-2 ring-arcade-frame">
                  <MapPin
                    className="w-4 h-4 text-dark-secondary"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title font-bold text-title-md text-dark-on-surface">
                  Bojonegoro, Indonesia
                </h2>
                <span className="font-body text-label-sm text-dark-secondary tabular-nums whitespace-nowrap shrink-0">
                  UTC+7 (WIB)
                </span>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                On-site in Bojonegoro &amp; East Java or remote worldwide.
              </p>
            </div>
          </section>

          {/* Social & Direct Links Card */}
          <section
            aria-label="Social links"
            className="p-gutter-lg rounded-md border border-arcade-frame/60 border-l-4 border-l-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-md"
          >
            <h2 className="font-headline font-bold text-headline-md text-dark-secondary">
              Elsewhere
            </h2>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded border border-arcade-frame/60 bg-dark-surface-container-high text-dark-on-surface cursor-pointer transition-colors duration-150 ease-out hover:border-spidey-red hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <span className="inline-flex items-center gap-gutter-sm min-w-0">
                  <Mail
                    className="w-4 h-4 text-dark-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label font-bold text-label-lg truncate">
                    {copiedEmail ? 'Copied to clipboard' : CONTACT_EMAIL}
                  </span>
                </span>
                {copiedEmail ? (
                  <Check
                    className="w-4 h-4 text-dark-secondary shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="w-4 h-4 text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>

              <a
                href={CONTACT_PHONE_HREF}
                className="w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded border border-arcade-frame/60 bg-dark-surface-container-high text-dark-on-surface transition-colors duration-150 ease-out hover:border-spidey-red hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <span className="inline-flex items-center gap-gutter-sm">
                  <Phone
                    className="w-4 h-4 text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label font-bold text-label-lg tabular-nums">
                    {CONTACT_PHONE_DISPLAY}
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-dark-secondary shrink-0"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => handleProfileClick('GitHub')}
                className="w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded border border-arcade-frame/60 bg-dark-surface-container-high text-dark-on-surface cursor-pointer transition-colors duration-150 ease-out hover:border-spidey-red hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <span className="inline-flex items-center gap-gutter-sm min-w-0">
                  <Code2
                    className="w-4 h-4 text-dark-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label font-bold text-label-lg truncate">
                    GitHub · Add Profile Link
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-dark-primary shrink-0"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => handleProfileClick('LinkedIn')}
                className="w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded border border-arcade-frame/60 bg-dark-surface-container-high text-dark-on-surface cursor-pointer transition-colors duration-150 ease-out hover:border-spidey-red hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <span className="inline-flex items-center gap-gutter-sm min-w-0">
                  <Briefcase
                    className="w-4 h-4 text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label font-bold text-label-lg truncate">
                    LinkedIn · Add Profile Link
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-dark-secondary shrink-0"
                  aria-hidden="true"
                />
              </button>
            </div>

            {profileNotice && (
              <p
                role="status"
                className="font-body text-label-sm text-dark-on-surface-variant border-t border-arcade-frame/40 pt-gutter-sm"
              >
                {profileNotice}
              </p>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}
