import { motion } from 'framer-motion';
import { fadeUpItem, sectionStaggerContainer } from '../../lib/motion';
import { useTranslation } from '../../i18n/useTranslation';
import { AVAILABILITY_DOT_CLASS, getAvailability } from '../../lib/availability';
import { QuoteButtons } from '../contact/QuoteButtons';
import { SectionReveal } from '../motion/SectionReveal';
import { SectionLabel } from '../ui/SectionLabel';

/** Closing call to action: a full-width statement in display type. */
export function ContactSection() {
  const { t, currentLang } = useTranslation();
  const availability = getAvailability(t, currentLang);

  return (
    <section id="contact" className="w-full">
      <div className="page-container section-pad w-full">
        <SectionReveal variants={sectionStaggerContainer} className="border-t border-line pt-8">
          <SectionLabel animated index="05">
            {t.contact.label}
          </SectionLabel>

          <motion.h2
            variants={fadeUpItem}
            className="type-display mt-14 max-w-[16ch] text-[clamp(44px,12vw,80px)] text-white sm:text-[clamp(60px,9vw,96px)] lg:mt-20 lg:text-[clamp(80px,7.2vw,150px)]"
          >
            {t.contact.title}
          </motion.h2>

          {/* One ruled row on the page grid: what happens next, availability, actions */}
          <div className="mt-14 grid gap-8 border-t border-line pt-8 lg:mt-20 xl:grid-cols-12 xl:gap-10">
            <motion.p variants={fadeUpItem} className="max-w-[520px] text-[17px] leading-[1.7] text-ink-body xl:col-span-4">
              {t.contact.subtitle}
            </motion.p>
            <motion.p
              variants={fadeUpItem}
              className="text-[14px] leading-relaxed text-ink-label xl:col-span-3 xl:col-start-5 xl:pt-1"
            >
              <span className={`${AVAILABILITY_DOT_CLASS[availability.status]} mr-2 align-middle`} aria-hidden />
              <span className="text-ink-primary">{availability.label}</span>
              {availability.nextStart && <span className="block pl-[18px]">{availability.nextStart}</span>}
            </motion.p>
            <motion.div variants={fadeUpItem} className="xl:col-span-5 xl:col-start-8">
              <QuoteButtons className="xl:justify-end" />
            </motion.div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
