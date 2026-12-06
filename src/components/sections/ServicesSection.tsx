import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '../../data/services';
import { useProjectModal } from '../../hooks/useProjectModal';
import { cardStaggerContainer, fadeUpItem } from '../../lib/motion';
import { useTranslation } from '../../i18n/useTranslation';
import { SectionReveal } from '../motion/SectionReveal';
import { SectionLabel } from '../ui/SectionLabel';

/** Services as an editorial index: one hairline row per service (problem, deliverables, a real project). */
export function ServicesSection() {
  const { t } = useTranslation();
  const { openProject } = useProjectModal();

  return (
    <section id="services" className="w-full">
      <div className="page-container section-pad w-full">
        {/* Header on the same lines as the rows below: title from the edge, subtitle on the body column */}
        <SectionReveal className="border-t border-line pt-8">
          <SectionLabel animated index="01">
            {t.services.label}
          </SectionLabel>
          <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-8">
            <motion.h2 variants={fadeUpItem} className="section-heading lg:col-span-6">
              {t.services.title}
            </motion.h2>
            <motion.p variants={fadeUpItem} className="max-w-[560px] text-[17px] leading-[1.7] text-ink-body lg:col-span-5 lg:col-start-7">
              {t.services.subtitle}
            </motion.p>
          </div>
        </SectionReveal>


        <SectionReveal variants={cardStaggerContainer} className="mt-16 w-full lg:mt-24">
          {services.map((service, index) => {
            const copy = t.services.items[index];
            if (!copy) return null;

            return (
              <motion.article
                key={service.id}
                variants={fadeUpItem}
                className="group grid gap-5 border-t border-line py-10 transition-colors duration-500 hover:bg-white/[0.012] lg:grid-cols-12 lg:gap-8 lg:py-12 last:pb-0"
              >
                <div className="lg:col-span-6">
                  <p className="type-mono mb-5 text-ink-label">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="text-[30px] font-light leading-[1.08] tracking-[-0.03em] text-ink-primary transition-transform duration-700 ease-out group-hover:translate-x-2 sm:text-[38px] 2xl:text-[48px]">
                    {copy.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => openProject(service.proof.projectId)}
                    className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-ink-label transition-colors duration-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t.services.example}: <span className="text-white">{service.proof.label}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </button>
                </div>

                <div className="lg:col-span-6">
                  <p className="max-w-[560px] text-[17px] leading-[1.7] text-ink-body">{copy.body}</p>
                  <p className="type-mono mt-8 text-ink-label">{t.services.deliverablesLabel}</p>
                  <ul className="mt-4 border-t border-line">
                    {copy.examples.map((example) => (
                      <li
                        key={example}
                        className="border-b border-line py-3 last:border-b-0 last:pb-0 text-[15px] leading-snug text-ink-secondary"
                      >
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </SectionReveal>

      </div>
    </section>
  );
}
