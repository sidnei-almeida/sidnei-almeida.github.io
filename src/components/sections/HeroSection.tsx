import { motion, useReducedMotion } from 'framer-motion';
import { issuers } from '../../data/credentials';
import { HERO_TIMELINE, heroItemVariant, heroTitleLineVariant, heroTrustVariant } from '../../lib/motion';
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

/**
 * Institutions behind the certifications, as white silhouettes. Wide
 * screens: label and logos on one line. Desktop below 1800px, where they
 * would wrap unevenly: label on top, logos in a 5 × 2 grid. A band
 * between two rules: its own on top, the Services rule below (see
 * globals.css), with the same space on both sides. The solid background
 * stops the ribbon's grid lines at the top rule.
 */
function TrustStrip() {
  const { t } = useTranslation();

  return (
    <motion.div
      variants={heroTrustVariant}
      className="relative flex flex-col gap-6 border-t border-line bg-canvas py-10 lg:gap-8 min-[1800px]:flex-row min-[1800px]:items-center min-[1800px]:gap-12"
    >
      <p className="type-section-label shrink-0 text-ink-label">{t.credentials.wallLabel}</p>
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-6 lg:grid lg:grid-cols-5 lg:gap-x-8 lg:gap-y-8 min-[1800px]:flex min-[1800px]:flex-1 min-[1800px]:flex-nowrap min-[1800px]:justify-between">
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
      {/* Graphic: bleeds off the right edge, behind the text on small screens.
          It runs its own draw-in, timed with the text below. */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-40 lg:w-[68%] lg:opacity-100"
        aria-hidden
      >
        <FlowRibbon />
      </div>

      {/* Always fills the screen below the navbar */}
      <motion.div
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
        className="page-container relative flex min-h-[calc(100svh-72px)] flex-col"
      >
        <div className="flex flex-1 flex-col justify-center py-16 lg:py-20">
          <motion.p
            variants={heroItemVariant}
            custom={HERO_TIMELINE.overline}
            className="type-section-label flex items-center gap-5 text-ink-label"
          >
            <span>{t.hero.label}</span>
            <span className="hidden h-px w-16 bg-line-soft sm:block" aria-hidden />
          </motion.p>

          <h1 className="type-display mt-10 text-[13vw] text-ink-primary sm:text-[10vw] lg:text-[7.4vw] 2xl:text-[150px]">
            {[first, second, third].map((line, index) => (
              // Each line rises out of its own mask; the padding keeps descenders.
              <span key={index} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <motion.span
                  variants={heroTitleLineVariant}
                  custom={index}
                  className={`block ${index === 2 ? 'text-ink-label' : ''}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={heroItemVariant}
            custom={HERO_TIMELINE.body}
            className="mt-10 max-w-[480px] text-[17px] leading-[1.65] text-ink-secondary 2xl:text-[18px]"
          >
            {t.hero.body}
          </motion.p>

          <motion.div
            variants={heroItemVariant}
            custom={HERO_TIMELINE.ctas}
            className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-5"
          >
            <LineLink href="/contact">{t.hero.ctaPrimary}</LineLink>
            <LineLink href="#projects" muted>
              {t.hero.ctaWork}
            </LineLink>
          </motion.div>

          <motion.div variants={heroItemVariant} custom={HERO_TIMELINE.availability} className="mt-14">
            <AvailabilityLine />
          </motion.div>
        </div>

        <TrustStrip />
      </motion.div>
    </section>
  );
}
