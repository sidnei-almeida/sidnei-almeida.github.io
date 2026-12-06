import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { SectionReveal } from '../components/motion/SectionReveal';
import { FeaturedProjectCard } from '../components/project/FeaturedProjectCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import {
  getAllProjects,
  getFilterCounts,
  PROJECT_FILTERS,
  projectMatchesFilter,
  type ProjectFilter,
} from '../data/projects';
import { interpolate } from '../i18n/helpers';
import { useTranslation } from '../i18n/useTranslation';
import { cardStaggerContainer, fadeUpItem, sectionStaggerContainer } from '../lib/motion';

/** The full archive: same card and hierarchy as the homepage, one domain filter at a time. */
export function ProjectsPage() {
  const { t } = useTranslation();
  const allProjects = useMemo(() => getAllProjects(), []);
  const counts = useMemo(() => getFilterCounts(), []);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  // Only filters that actually return projects
  const filters = PROJECT_FILTERS.filter(({ value }) => counts[value] > 0);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return allProjects;
    return allProjects.filter((project) => projectMatchesFilter(project, activeFilter));
  }, [activeFilter, allProjects]);

  return (
    <div id="projects" className="w-full">
      <div className="page-container pb-12 pt-16 lg:pb-16 lg:pt-24">
        <SectionReveal variants={sectionStaggerContainer}>
          <div className="flex items-center justify-between gap-6 border-t border-line pt-8">
            <SectionLabel animated>{t.projects.pageLabel}</SectionLabel>
            <motion.p variants={fadeUpItem} className="type-mono text-ink-label">
              {allProjects.length} {t.projects.countUnit}
            </motion.p>
          </div>

          <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
            <motion.h1
              variants={fadeUpItem}
              className="type-display text-[14vw] text-white sm:text-[10vw] lg:col-span-8 lg:text-[7.4vw] 2xl:text-[150px]"
            >
              {t.projects.pageTitle}
            </motion.h1>
            <motion.p variants={fadeUpItem} className="text-[17px] leading-[1.7] text-ink-body lg:col-span-4">
              {interpolate(t.projects.pageSubtitle, { count: allProjects.length })}
            </motion.p>
          </div>
        </SectionReveal>

        <SectionReveal className="mt-16 border-y border-line py-5 lg:mt-24">
          <motion.div variants={fadeUpItem} className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
            <p className="type-mono shrink-0 text-ink-label">{t.projects.filtersLabel}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.projects.filtersLabel}>
              {filters.map(({ value, labelKey }) => {
                const active = activeFilter === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setActiveFilter(value)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2.5 rounded-[2px] border px-3.5 py-2 text-[14px] transition-colors duration-500 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      active
                        ? 'border-white bg-white text-navy'
                        : 'border-line-soft text-ink-secondary hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {t.projects.filters[labelKey]}
                    <span className={`text-[12px] tabular-nums ${active ? 'text-navy/60' : 'text-ink-label'}`}>
                      {counts[value]}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </SectionReveal>
      </div>

      <div className="page-container pb-24 lg:pb-32">
        {visibleProjects.length > 0 ? (
          <SectionReveal
            key={activeFilter}
            variants={cardStaggerContainer}
            className="grid w-full grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} animated />
            ))}
          </SectionReveal>
        ) : (
          <p className="text-[15px] text-ink-label">{t.projects.noResults}</p>
        )}
      </div>
    </div>
  );
}
