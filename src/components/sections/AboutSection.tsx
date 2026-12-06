import { motion } from 'framer-motion';
import { certifications, institutions, issuers } from '../../data/credentials';
import { profile } from '../../data/profile';
import { getImpactStats } from '../../data/stats';
import { interpolate } from '../../i18n/helpers';
import { useTranslation } from '../../i18n/useTranslation';
import { fadeUpItem, heroImageVariant, sectionStaggerContainer } from '../../lib/motion';
import { SectionReveal } from '../motion/SectionReveal';
import { LineLink } from '../ui/LineLink';
import { SectionLabel } from '../ui/SectionLabel';

/**
 * About: a personal introduction, not a CV. Portrait on the left (5 of 12
 * columns); on the right the headline and introduction, the verified figures
 * in one ruled row, then differentiators and education as quieter supporting
 * lists. A closing rule carries the certification count and a contact link.
 */
export function AboutSection() {
  const { t } = useTranslation();
  const stats = getImpactStats(t);
  const universities = issuers.filter((issuer) => issuer.group === 'university').length;
  const companies = issuers.filter((issuer) => issuer.group === 'industry').length;

  return (
    <section id="about" className="w-full">
      <div className="page-container section-pad w-full">
        <SectionReveal className="border-t border-line pt-8">
          <SectionLabel animated index="04">
            {t.about.label}
          </SectionLabel>
        </SectionReveal>

        <div className="mt-12 grid w-full gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Portrait */}
          <SectionReveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <motion.figure variants={heroImageVariant}>
              <div className="overflow-hidden rounded-[2px] border border-line bg-panel">
                <img
                  src={profile.profileImage}
                  alt={t.hero.portraitAlt}
                  width={1254}
                  height={1254}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top grayscale"
                />
              </div>
              <figcaption className="mt-5 flex items-end justify-between gap-6">
                <span className="min-w-0">
                  <span className="block text-[17px] text-ink-primary">{profile.name}</span>
                  <span className="type-mono mt-2 block text-ink-label">{t.about.roleTitle}</span>
                </span>
                <span className="type-mono shrink-0 text-ink-label">{t.about.location}</span>
              </figcaption>
            </motion.figure>
          </SectionReveal>

          {/* Information: top (headline, introduction), middle (figures), bottom (evidence);
              stretched to the portrait's height so the column has no dead space */}
          <div className="flex min-w-0 flex-col justify-between gap-14 lg:col-span-7">
            <SectionReveal variants={sectionStaggerContainer}>
              <motion.h2 variants={fadeUpItem} className="section-heading max-w-[18ch]">
                {t.about.title}
              </motion.h2>
              <motion.div
                variants={fadeUpItem}
                className="mt-10 grid gap-6 text-[17px] leading-[1.7] text-ink-body sm:grid-cols-2 sm:gap-10"
              >
                <p>{t.about.intro1}</p>
                <p>{t.about.intro2}</p>
              </motion.div>
            </SectionReveal>

            {/* Verified figures, one ruled row */}
            <SectionReveal variants={sectionStaggerContainer} className="grid grid-cols-2 border-y border-line sm:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUpItem}
                  className={`py-7 ${index % 2 === 1 ? 'border-l border-line pl-6' : ''} ${
                    index > 0 ? 'sm:border-l sm:border-line sm:pl-6' : ''
                  } ${index > 1 ? 'border-t border-line sm:border-t-0' : ''}`}
                >
                  <p className="text-[48px] font-light leading-none tracking-[-0.04em] text-white 2xl:text-[60px]">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-[15px] leading-snug text-ink-label">{stat.label}</p>
                </motion.div>
              ))}
            </SectionReveal>

            <div>
              <div className="grid gap-12 md:grid-cols-2 md:gap-10">
                <SectionReveal variants={sectionStaggerContainer}>
                  <motion.h3 variants={fadeUpItem} className="type-section-label text-ink-label">
                    {t.whyMe.label}
                  </motion.h3>
                  <ul className="mt-5">
                    {t.whyMe.items.map((item, index) => (
                      <motion.li
                        key={item}
                        variants={fadeUpItem}
                        className="grid grid-cols-[36px_1fr] gap-3 border-t border-line py-4 text-[16px] leading-snug text-ink-primary"
                      >
                        <span className="type-mono pt-[3px] text-ink-label">{String(index + 1).padStart(2, '0')}</span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </SectionReveal>

                <SectionReveal variants={sectionStaggerContainer}>
                  <motion.h3 variants={fadeUpItem} className="type-section-label text-ink-label">
                    {t.about.educationLabel}
                  </motion.h3>
                  <ul className="mt-5 border-t border-line">
                    {institutions.map((institution) => {
                      const education = t.credentials.education[institution.key];
                      return (
                        <motion.li key={institution.key} variants={fadeUpItem} className="border-b border-line py-4">
                          <span className="block text-[16px] leading-snug text-ink-primary">{education.degree}</span>
                          <span className="mt-1 block text-[14px] text-ink-label">
                            {institution.name} — {education.status}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </SectionReveal>
              </div>

              {/* Closing line of the column: certifications (secondary) and links */}
              <SectionReveal className="mt-10">
                <motion.div
                  variants={fadeUpItem}
                  className="flex flex-col gap-5 2xl:flex-row 2xl:items-center 2xl:justify-between"
                >
                  <p className="type-mono text-ink-label">
                    <span className="text-white">{certifications.length}</span> {t.about.certSummaryLabel} ·{' '}
                    {interpolate(t.credentials.statDetail, { universities, companies })}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-ink-label transition-colors duration-500 hover:text-white"
                    >
                      LinkedIn ↗
                    </a>
                    <LineLink href="/contact">{t.about.talk}</LineLink>
                  </div>
                </motion.div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
