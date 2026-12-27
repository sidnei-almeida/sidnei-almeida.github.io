import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/projects';
import { useProjectModal } from '../../hooks/useProjectModal';
import { interpolate } from '../../i18n/helpers';
import { useTranslation } from '../../i18n/useTranslation';
import { fadeUpItem } from '../../lib/motion';

type FeaturedProjectCardProps = {
  project: Project;
  animated?: boolean;
  /**
   * "feature": the lead case on the homepage, image (8 of 12 columns) beside
   * an information column aligned to it. "stack": every other project.
   */
  layout?: 'stack' | 'feature';
};

const MAX_STACK = 4;

function isInternalPath(href: string) {
  return href.startsWith('/') && !href.startsWith('//');
}

const ACTION_CLASS =
  'group/action inline-flex items-center gap-2 text-[14px] transition-colors duration-500 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white';

/** Image → domain → name → description → stack → actions, the same order everywhere. */
export function FeaturedProjectCard({ project, animated = false, layout = 'stack' }: FeaturedProjectCardProps) {
  const { t } = useTranslation();
  const { openProject } = useProjectModal();
  const feature = layout === 'feature';
  const detailsAria = interpolate(t.projects.detailsAria, { title: project.title });
  const demoAria = interpolate(t.projects.liveDemoAria, { title: project.title });
  const demoIsInternal = project.liveDemoInternal ?? (project.liveDemo ? isInternalPath(project.liveDemo) : false);

  const image = (
    <button
      type="button"
      onClick={() => openProject(project.id)}
      aria-label={detailsAria}
      className="relative block aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-panel focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {project.image ? (
        <img
          src={project.image}
          alt={interpolate(t.projects.screenshotAlt, { title: project.title })}
          className="h-full w-full object-cover object-center grayscale transition-[transform,filter] duration-[1200ms] ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
          loading="lazy"
        />
      ) : (
        <span className="flex h-full items-center justify-center text-[12px] text-ink-label">{project.title}</span>
      )}
    </button>
  );

  const demoContent = (
    <>
      {t.projects.liveDemo}
      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
    </>
  );

  const actions = (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
      <button type="button" onClick={() => openProject(project.id)} aria-label={detailsAria} className={`${ACTION_CLASS} text-white`}>
        {t.projects.details}
        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover/action:translate-x-1" strokeWidth={1.5} aria-hidden />
      </button>
      {project.liveDemo &&
        (demoIsInternal ? (
          <Link to={project.liveDemo} className={`${ACTION_CLASS} text-ink-label hover:text-white`} aria-label={demoAria}>
            {demoContent}
          </Link>
        ) : (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ACTION_CLASS} text-ink-label hover:text-white`}
            aria-label={demoAria}
          >
            {demoContent}
          </a>
        ))}
    </div>
  );

  const info = (
    <>
      <p className="type-mono text-ink-label">{project.category}</p>
      <h3
        className={`mt-4 font-light leading-[1.08] tracking-[-0.03em] text-ink-primary ${
          feature ? 'text-[34px] sm:text-[40px] 2xl:text-[52px]' : 'text-[24px] 2xl:text-[28px]'
        }`}
      >
        {project.title}
      </h3>
      <p className={`mt-4 text-[16px] leading-[1.65] text-ink-body ${feature ? 'max-w-[420px]' : 'line-clamp-2'}`}>
        {project.shortDescription}
      </p>
      <p className="mt-5 text-[13px] text-ink-label">{project.tags.slice(0, MAX_STACK).join(' · ')}</p>
    </>
  );

  const content = feature ? (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-8">{image}</div>
      {/* Information column: index at the top, details at the bottom, both aligned to the image */}
      <div className="flex flex-col justify-between border-t border-line pt-6 lg:col-span-4">
        <p className="type-mono flex items-center gap-3 text-ink-label">
          <span className="text-white">{project.number}</span>
          <span className="h-px w-8 bg-line-soft" aria-hidden />
          {t.projects.featuredLabel}
        </p>
        <div className="mt-10 lg:mt-0">
          {info}
          <div className="mt-8 border-t border-line pt-6">{actions}</div>
        </div>
      </div>
    </div>
  ) : (
    <div className="flex h-full flex-col">
      {image}
      <div className="flex flex-1 flex-col pt-7">
        {info}
        <div className="mt-auto pt-7">{actions}</div>
      </div>
    </div>
  );

  if (!animated) {
    return <article className="group h-full">{content}</article>;
  }

  return (
    <motion.article variants={fadeUpItem} className="group h-full">
      {content}
    </motion.article>
  );
}
