import { motion } from 'framer-motion';
import { getFeaturedProjects } from '../../data/projects';
import { cardStaggerContainer, fadeUpItem } from '../../lib/motion';
import { useTranslation } from '../../i18n/useTranslation';
import { SectionReveal } from '../motion/SectionReveal';
import { FeaturedProjectCard } from '../project/FeaturedProjectCard';
import { LineLink } from '../ui/LineLink';
import { SectionLabel } from '../ui/SectionLabel';

/**
 * Selected work, five projects: two large ones above and three below. On a
 * tablet the first takes the whole row, so no card is left alone. The set
 * comes from the `featured` flag in data/projects.ts, in data order.
 */
export function FeaturedProjectsSection() {
  const { t } = useTranslation();
  const featured = getFeaturedProjects();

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

        <SectionReveal
          variants={cardStaggerContainer}
          className="mt-16 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:mt-24 lg:grid-cols-6 lg:gap-y-24"
        >
          {featured.map((project, i) => (
            <div key={project.id} className={i === 0 ? 'md:col-span-2 lg:col-span-3' : i === 1 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <FeaturedProjectCard project={project} animated size={i < 2 ? 'large' : 'default'} />
            </div>
          ))}
        </SectionReveal>

        <SectionReveal className="mt-16 sm:hidden">
          <motion.div variants={fadeUpItem}>
            <LineLink href="/projects">{t.projects.viewMore}</LineLink>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  );
}
