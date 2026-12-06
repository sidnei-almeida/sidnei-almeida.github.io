import { motion } from 'framer-motion';
import { cardStaggerContainer, fadeUpItem } from '../../lib/motion';
import { useTranslation } from '../../i18n/useTranslation';
import { SectionReveal } from '../motion/SectionReveal';
import { SectionLabel } from '../ui/SectionLabel';

/**
 * How it works. Header and steps share the page edge (same composition as
 * Selected work): title on 8 columns, subtitle on 4; then four compact steps.
 */
export function ProcessSection() {
  const { t } = useTranslation();

  return (
    <section id="process" className="w-full">
      <div className="page-container section-pad w-full">
        <SectionReveal className="border-t border-line pt-8">
          <SectionLabel animated index="03">
            {t.process.label}
          </SectionLabel>
          <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
            <motion.h2 variants={fadeUpItem} className="section-heading lg:col-span-8">
              {t.process.title}
            </motion.h2>
            <motion.p variants={fadeUpItem} className="text-[17px] leading-[1.7] text-ink-body lg:col-span-4">
              {t.process.subtitle}
            </motion.p>
          </div>
        </SectionReveal>

        <SectionReveal
          variants={cardStaggerContainer}
          className="mt-14 grid w-full grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {t.process.steps.map((step, index) => (
            <motion.div key={step.title} variants={fadeUpItem} className="border-t border-line-soft pt-6">
              <div className="flex items-baseline gap-5">
                <span className="text-[44px] font-light leading-none tracking-[-0.04em] text-ink-primary 2xl:text-[56px]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[20px] tracking-[-0.015em] text-ink-primary">{step.title}</h3>
              </div>
              <p className="mt-5 max-w-[380px] text-[16px] leading-[1.65] text-ink-body">{step.body}</p>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
