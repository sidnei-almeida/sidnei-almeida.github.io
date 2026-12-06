import { motion } from 'framer-motion';
import { getFeaturedProjects } from '../../data/projects';
import { cardStaggerContainer, fadeUpItem } from '../../lib/motion';
import { useTranslation } from '../../i18n/useTranslation';
import { SectionReveal } from '../motion/SectionReveal';
import { FeaturedProjectCard } from '../project/FeaturedProjectCard';
import { LineLink } from '../ui/LineLink';
import { SectionLabel } from '../ui/SectionLabel';

/**
 * Selected work. Everything sits on the same 12-column grid starting at the
 * page edge: header, the lead case (image 8 columns, details 4) and the
 * remaining featured projects in an even grid. The set comes from the
 * `featured` flag in data/projects.ts, in data order.
 */
export function FeaturedProjectsSection() {
  const { t } = useTranslation();
  const [lead, ...rest] = getFeaturedProjects();

  return (
    <section id="projects" className="w-full">
      <div className="page-container section-pad w-full">
        <SectionReveal className="border-t border-line pt-8">
          <div className="flex items-center justify-between gap-6">
            <SectionLabel animated index="02">
              {t.projects.label}
            </SectionLabel>
            <motion.div variants={fadeUpItem} className="hidden sm:block">
              <LineLink href="/projects" muted>
                {t.projects.viewMore}
              </LineLink>
            </motion.div>
          </div>

          <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
            <motion.h2 variants={fadeUpItem} className="section-heading lg:col-span-8">
              {t.projects.title}
            </motion.h2>
            <motion.p variants={fadeUpItem} className="text-[17px] leading-[1.7] text-ink-body lg:col-span-4">
              {t.projects.subtitle}
            </motion.p>
          </div>
        </SectionReveal>

        {lead && (
          <SectionReveal variants={cardStaggerContainer} className="mt-16 lg:mt-24">
            <FeaturedProjectCard project={lead} animated layout="feature" />
          </SectionReveal>
        )}

        {rest.length > 0 && (
          <SectionReveal
            variants={cardStaggerContainer}
            className="mt-20 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:mt-28"
          >
            {rest.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} animated />
            ))}
          </SectionReveal>
        )}

        <SectionReveal className="mt-16 sm:hidden">
          <motion.div variants={fadeUpItem}>
            <LineLink href="/projects">{t.projects.viewMore}</LineLink>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  );
}
