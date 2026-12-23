import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, GitBranch, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getAllProjects, getProjectById, type Project } from '../../data/projects';
import { useProjectModal } from '../../hooks/useProjectModal';
import { interpolate } from '../../i18n/helpers';
import { EASE_IN, EASE_OUT } from '../../lib/motion';
import { useTranslation } from '../../i18n/useTranslation';
import { TechBadge } from './TechBadge';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
  exit: { opacity: 0, y: 10, scale: 0.99, transition: { duration: 0.25, ease: EASE_IN } },
};

function isInternalPath(href: string) {
  return href.startsWith('/') && !href.startsWith('//');
}

/**
 * Global project detail dialog. Mounted once in the app layout and driven by
 * the `?project=<id>` search param (see useProjectModal).
 */
export function ProjectDetailModal() {
  const { activeId, closeProject, replaceProject } = useProjectModal();
  const project = getProjectById(activeId);

  return (
    <AnimatePresence>
      {project && (
        <ProjectDetailDialog
          key={project.id}
          project={project}
          onClose={closeProject}
          onNavigate={replaceProject}
        />
      )}
    </AnimatePresence>
  );
}

type DialogProps = {
  project: Project;
  onClose: () => void;
  onNavigate: (id: string) => void;
};

function ProjectDetailDialog({ project, onClose, onNavigate }: DialogProps) {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const ordered = useMemo(() => getAllProjects(), []);
  const index = ordered.findIndex((p) => p.id === project.id);
  const prev = index > 0 ? ordered[index - 1] : null;
  const next = index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : null;

  // Lock body scroll (compensating the scrollbar) and remember the trigger for focus restore.
  useEffect(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      restoreFocusRef.current?.focus?.();
    };
  }, []);

  // Move focus onto the dialog itself (no visible ring) and reset scroll when the project changes.
  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft' && prev && !(event.target instanceof HTMLInputElement)) {
        onNavigate(prev.id);
        return;
      }
      if (event.key === 'ArrowRight' && next && !(event.target instanceof HTMLInputElement)) {
        onNavigate(next.id);
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null,
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    },
    [next, onClose, onNavigate, prev],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const titleId = `project-dialog-title-${project.id}`;
  const descriptionId = `project-dialog-desc-${project.id}`;
  const demoIsInternal = project.liveDemoInternal ?? (project.liveDemo ? isInternalPath(project.liveDemo) : false);

  const dialog = (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
      variants={overlayVariants}
      initial={reduceMotion ? false : 'hidden'}
      animate="visible"
      exit={reduceMotion ? undefined : 'hidden'}
      transition={{ duration: 0.3, ease: EASE_OUT }}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        variants={reduceMotion ? undefined : panelVariants}
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
        exit="exit"
        className="project-dialog relative flex max-h-[94dvh] w-full max-w-[1040px] flex-col overflow-y-auto overscroll-contain rounded-t-[4px] border border-line bg-panel shadow-float outline-none sm:max-h-[94dvh] lg:[@media(max-height:740px)]:max-h-[calc(100dvh-2rem)] sm:rounded-[4px]"
      >
        {/* Header: a banner on small screens; beside the title from lg up, so the dialog fits without scrolling */}
        <div className="relative shrink-0 lg:grid lg:grid-cols-[minmax(0,1fr)_400px]">
          {project.image && (
            <div className="aspect-[21/8] w-full overflow-hidden bg-navy lg:order-2 lg:aspect-auto lg:h-full lg:min-h-[225px] lg:[@media(max-height:740px)]:min-h-[180px]">
              <img
                src={project.image}
                alt={interpolate(t.projects.screenshotAlt, { title: project.title })}
                className="h-full w-full object-cover object-center"
              />
            </div>
          )}

          <div className="px-5 pb-5 pt-6 sm:px-8 lg:self-center lg:px-10 lg:[@media(max-height:740px)]:py-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">{project.category}</p>
            <h2
              id={titleId}
              className="mt-2 max-w-[28ch] text-[clamp(1.7rem,2.6vw,2.2rem)] lg:[@media(max-height:740px)]:text-[1.7rem] lg:[@media(max-height:740px)]:max-w-none font-light leading-[1.05] tracking-[-0.03em] text-ink-primary"
            >
              {project.title}
            </h2>
            <p id={descriptionId} className="mt-3 max-w-[62ch] text-[15px] leading-[1.6] text-ink-body">
              {project.shortDescription}
            </p>

            {(project.liveDemo || project.github) && (
                <div className="mt-5 flex flex-wrap gap-2.5 lg:[@media(max-height:740px)]:mt-3">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target={demoIsInternal ? undefined : '_blank'}
                      rel={demoIsInternal ? undefined : 'noopener noreferrer'}
                      className="group inline-flex h-10 items-center justify-between gap-3 rounded-full bg-accent px-5 type-button text-navy transition-colors hover:bg-[#FB923C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {t.projects.openDemo}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                      />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-10 items-center justify-between gap-3 rounded-full border border-line-soft px-5 type-button text-ink-primary transition-colors hover:border-ink-muted hover:bg-canvas-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span className="flex items-center gap-2.5">
                        <GitBranch className="h-4 w-4 text-ink-label" strokeWidth={1.75} />
                        {t.projects.viewSource}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-label group-hover:text-accent" strokeWidth={2} />
                    </a>
                  )}
                </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.closeAria}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-4 sm:top-4"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 gap-6 border-t border-line px-5 py-6 sm:px-8 lg:[@media(max-height:740px)]:py-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.9fr)] lg:gap-12 lg:px-10">
          <div className="min-w-0">
            {project.fullDescription && (
              <section>
                <DialogLabel>{t.projects.overview}</DialogLabel>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-body">{project.fullDescription}</p>
              </section>
            )}

            {project.highlights.length > 0 && (
              <section className="mt-5 lg:[@media(max-height:740px)]:mt-3.5">
                <DialogLabel>{t.projects.highlights}</DialogLabel>
                <ul className="mt-2.5 divide-y divide-line border-y border-line">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex gap-4 py-2 text-[14px] leading-relaxed lg:[@media(max-height:740px)]:py-1.5 text-ink-body">
                      <span className="mt-[1px] shrink-0 text-[13px] font-semibold text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="min-w-0 space-y-5 lg:[@media(max-height:740px)]:space-y-2.5 lg:border-l lg:border-line lg:pl-8">
            {project.facts.length > 0 && (
              <section>
                <DialogLabel>{t.projects.atAGlance}</DialogLabel>
                <dl className="mt-2.5 space-y-1.5">
                  {project.facts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-[96px_1fr] gap-3 text-[14px] leading-relaxed">
                      <dt className="text-ink-label">{fact.label}</dt>
                      <dd className="text-ink-primary">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section>
              <DialogLabel>{t.projects.stack}</DialogLabel>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(project.stack.length > 0 ? project.stack : project.tags).map((item) => (
                  <TechBadge key={item} label={item} />
                ))}
              </div>
            </section>
          </aside>
        </div>

        {/* Footer: prev / next */}
        <div className="sticky bottom-0 mt-auto flex shrink-0 items-center justify-between gap-3 border-t border-line bg-panel/95 px-5 py-3 lg:[@media(max-height:740px)]:py-2 backdrop-blur sm:px-8">
          <NavButton project={prev} direction="prev" label={t.projects.prevProject} onNavigate={onNavigate} />
          <span className="text-[13px] font-medium text-ink-label">
            {interpolate(t.projects.counter, {
              index: String(index + 1).padStart(2, '0'),
              total: String(ordered.length).padStart(2, '0'),
            })}
          </span>
          <NavButton project={next} direction="next" label={t.projects.nextProject} onNavigate={onNavigate} />
        </div>
      </motion.div>
    </motion.div>
  );

  return createPortal(dialog, document.body);
}

function DialogLabel({ children }: { children: string }) {
  return (
    <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-label">
      {children}
    </h3>
  );
}

function NavButton({
  project,
  direction,
  label,
  onNavigate,
}: {
  project: Project | null;
  direction: 'prev' | 'next';
  label: string;
  onNavigate: (id: string) => void;
}) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      disabled={!project}
      onClick={() => project && onNavigate(project.id)}
      aria-label={project ? `${label}: ${project.title}` : label}
      title={project?.title}
      className={`inline-flex min-w-0 max-w-[42%] items-center gap-2 text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        project ? 'text-ink-secondary hover:text-accent' : 'cursor-default text-ink-ghost'
      } ${direction === 'next' ? 'flex-row-reverse text-right' : ''}`}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
      <span className="hidden truncate sm:inline">{project ? project.title : label}</span>
      <span className="sm:hidden">{label}</span>
    </button>
  );
}
