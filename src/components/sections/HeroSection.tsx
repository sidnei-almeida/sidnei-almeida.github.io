import { motion, useReducedMotion } from 'framer-motion';
import { issuers } from '../../data/credentials';
import {
  heroBodyVariant,
  heroCtaVariant,
  heroLeftContainer,
  heroOverlineVariant,
  heroSidebarVariant,
  heroTitleVariant,
} from '../../lib/motion';
import { useTranslation } from '../../i18n/useTranslation';
import { AVAILABILITY_DOT_CLASS, getAvailability } from '../../lib/availability';
import { LineLink } from '../ui/LineLink';
import { FlowRibbon } from '../visual/FlowRibbon';

/** Quiet status line: schedule status and next start, linking to ask. */
function AvailabilityLine() {
  const { t, currentLang } = useTranslation();
  const availability = getAvailability(t, currentLang);
  const external = availability.checkHref.startsWith('http');

  return (
    <a
      href={availability.checkHref}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="inline-flex max-w-full items-center gap-3 text-[13px] text-ink-label transition-colors duration-500 hover:text-white"
    >
      <span className={AVAILABILITY_DOT_CLASS[availability.status]} aria-hidden />
      <span className="text-ink-secondary">{availability.label}</span>
      {availability.nextStart && <span className="truncate">— {availability.nextStart}</span>}
    </a>
  );
}

/** Institutions behind the certifications, as white silhouettes. */
function TrustStrip() {
  const { t } = useTranslation();

  return (
    <motion.div
      variants={heroSidebarVariant}
      className="flex flex-col gap-6 border-t border-line py-8 lg:flex-row lg:items-center lg:gap-12"
    >
      <p className="type-section-label shrink-0 text-ink-label">{t.credentials.wallLabel}</p>
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-6 lg:flex-1 lg:justify-between lg:gap-x-8">
        {issuers.map((issuer) => (
          <li key={issuer.name} className="flex items-center">
            <img
              src={issuer.logo}
              alt={issuer.name}
              title={issuer.name}
              style={{ height: Math.round(issuer.logoHeight * 0.8) }}
              className="credential-logo credential-logo--inverse w-auto"
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function HeroSection() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [first, second, third] = t.hero.display;

  return (
    <section id="home" className="hero-surface relative w-full overflow-hidden">
      {/* Graphic: bleeds off the right edge, behind the text on small screens */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: [0.33, 1, 0.68, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-40 lg:w-[68%] lg:opacity-100"
        aria-hidden
      >
        <FlowRibbon />
      </motion.div>

      {/* Always fills the screen below the navbar */}
      <motion.div
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
        variants={heroLeftContainer}
        className="page-container relative flex min-h-[calc(100svh-72px)] flex-col"
      >
        <div className="flex flex-1 flex-col justify-center py-16 lg:py-20">
          <motion.p variants={heroOverlineVariant} className="type-section-label flex items-center gap-5 text-ink-label">
            <span>{t.hero.label}</span>
            <span className="hidden h-px w-16 bg-line-soft sm:block" aria-hidden />
          </motion.p>

          <motion.h1
            variants={heroTitleVariant}
            className="type-display mt-10 text-[13vw] text-ink-primary sm:text-[10vw] lg:text-[7.4vw] 2xl:text-[150px]"
          >
            <span className="block">{first}</span>
            <span className="block">{second}</span>
            <span className="block text-ink-label">{third}</span>
          </motion.h1>

          <motion.p
            variants={heroBodyVariant}
            className="mt-10 max-w-[480px] text-[17px] leading-[1.65] text-ink-secondary 2xl:text-[18px]"
          >
            {t.hero.body}
          </motion.p>

          <motion.div variants={heroCtaVariant} className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-5">
            <LineLink href="/contact">{t.hero.ctaPrimary}</LineLink>
            <LineLink href="#projects" muted>
              {t.hero.ctaWork}
            </LineLink>
          </motion.div>

          <motion.div variants={heroCtaVariant} className="mt-14">
            <AvailabilityLine />
          </motion.div>
        </div>

        <TrustStrip />
      </motion.div>
    </section>
  );
}
