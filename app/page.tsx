import { PixelAvatar } from '@/components/pixel-avatar';

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col items-center px-page-margin pt-gutter-xl pb-section">
      {/* Hero Name & Subtitle */}
      <section className="w-full max-w-4xl text-center pt-gutter-sm sm:pt-gutter-md pb-gutter-xl">
        <h1 className="font-display font-bold text-display-lg-mobile md:text-display-lg uppercase text-dark-on-surface tracking-widest text-balance">
          SUYITNO
        </h1>

        <p className="mt-gutter-md">
          <span className="font-headline font-bold text-label-sm sm:text-headline-md uppercase text-dark-secondary tracking-widest">
            LOGISTICS OPS &amp; DATA AUTOMATION
          </span>
        </p>
      </section>

      {/* Signature Circular Pixel-Art Avatar */}
      <div className="mt-gutter-md mb-gutter-xl flex justify-center">
        <PixelAvatar priority />
      </div>

      {/* Minimalist Intro Content */}
      <div className="w-full max-w-md mx-auto">
        <section className="flex flex-col gap-gutter-lg text-left">
          <p className="font-body text-body-lg text-dark-on-surface text-pretty">
            Welcome to my portfolio.
          </p>

          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            I&apos;m Suyitno, a Bojonegoro-based Logistics Operations Specialist
            &amp; Data Automation Developer. From warehouse floor control at SPX
            Express to Google Apps Script dashboards and Python &amp; Playwright
            automation, I build practical systems that work.
          </p>

          <p className="font-body text-body-lg text-dark-on-surface text-pretty">
            Glad you&apos;re here.
          </p>
        </section>
      </div>
    </main>
  );
}
