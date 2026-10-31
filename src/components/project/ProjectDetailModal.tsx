import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, GitBranch, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getAllProjects, getProjectById, type Project } from '../../data/projects';
import { useProjectModal } from '../../hooks/useProjectModal';
import { interpolate } from '../../i18n/helpers';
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
    transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: { opacity: 0, y: 10, scale: 0.99, transition: { duration: 0.18, ease: 'easeIn' as const } },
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
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4 lg:p-8"
      variants={overlayVariants}
      initial={reduceMotion ? false : 'hidden'}
      animate="visible"
      exit={reduceMotion ? undefined : 'hidden'}
      transition={{ duration: 0.18 }}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[3px]"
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
        className="project-dialog relative flex max-h-[94dvh] w-full max-w-[1120px] flex-col overflow-y-auto overscroll-contain border border-line bg-panel shadow-[0_30px_80px_rgba(0,0,0,0.6)] outline-none sm:max-h-[90dvh]"
      >
        {/* Header: the screenshot fills the whole band and melts into the panel colour behind the text */}
        <div className="relative shrink-0 overflow-hidden border-b border-line bg-canvas">
          {project.image && (
            <>
              <img
                src={project.image}
                alt={interpolate(t.projects.screenshotAlt, { title: project.title })}
                className="absolute inset-0 h-full w-full scale-[1.06] object-cover object-left-top blur-[6px] brightness-[0.72] saturate-[0.85]"
              />
              {/* vertical melt: solid panel at the bottom, image fully visible only at the top */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas from-[12%] via-canvas/75 via-[30%] to-canvas/0 to-[58%]" />
              {/* left-side darkening so the type always sits on a quiet area */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/70 via-canvas/15 via-[45%] to-transparent" />
            </>
          )}

          <div
            className={`relative flex flex-col justify-end px-5 pb-7 sm:px-8 sm:pb-9 lg:px-10 lg:pb-10 ${
              project.image ? 'min-h-[300px] pt-32 sm:min-h-[360px] lg:min-h-[400px]' : 'pt-8'
            }`}
          >
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-ink-label">
              <span className="flex items-center gap-2">
                <span className="h-px w-5 bg-accent" aria-hidden />
                {project.number}
              </span>
              <span className="text-ink-muted" aria-hidden>
                /
              </span>
              <span className="truncate">{project.category}</span>
            </div>

            <h2
              id={titleId}
              className="type-section-heading mt-4 max-w-[22ch] text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.08] tracking-[-0.02em] text-ink-bright"
            >
              {project.title}
            </h2>

            <p
              id={descriptionId}
              className="mt-4 max-w-[58ch] text-[14px] font-light leading-[1.7] tracking-[0.005em] text-ink-primary/85 sm:text-[15px]"
            >
              {project.shortDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.closeAria}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center border border-line bg-panel/80 text-ink-secondary backdrop-blur transition-colors hover:border-accent/50 hover:text-ink-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-4 sm:top-4"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div className="carbon-fiber-surface grid flex-1 gap-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.9fr)] lg:gap-12">
          <div className="min-w-0">
            {project.fullDescription && (
              <section>
                <DialogLabel>{t.projects.overview}</DialogLabel>
                <p className="type-body mt-3 text-ink-body">{project.fullDescription}</p>
              </section>
            )}

            {project.highlights.length > 0 && (
              <section className="mt-8">
                <DialogLabel>{t.projects.highlights}</DialogLabel>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex gap-4 py-3 text-[13px] leading-relaxed text-ink-body">
                      <span className="type-mono-link mt-[3px] shrink-0 text-accent/90">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="min-w-0 space-y-8 lg:border-l lg:border-line lg:pl-8">
            {project.facts.length > 0 && (
              <section>
                <DialogLabel>{t.projects.atAGlance}</DialogLabel>
                <dl className="mt-3 space-y-3">
                  {project.facts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-[88px_1fr] gap-3 text-[12px] leading-relaxed">
                      <dt className="type-mono-link pt-[2px] text-ink-muted">{fact.label}</dt>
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

            {(project.liveDemo || project.github) && (
              <section>
                <DialogLabel>{t.projects.links}</DialogLabel>
                <div className="mt-3 flex flex-col gap-2">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target={demoIsInternal ? undefined : '_blank'}
                      rel={demoIsInternal ? undefined : 'noopener noreferrer'}
                      className="group inline-flex h-11 items-center justify-between gap-3 border border-accent/60 bg-accent/10 px-4 type-mono-link text-ink-bright transition-colors hover:border-accent hover:bg-accent/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span className="flex items-center gap-3">
                        <span className="inline-block h-px w-4 bg-accent" aria-hidden />
                        {t.projects.openDemo}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                      />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 items-center justify-between gap-3 border border-line px-4 type-mono-link text-ink-primary transition-colors hover:border-accent/50 hover:text-ink-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span className="flex items-center gap-3">
                        <GitBranch className="h-3.5 w-3.5 text-ink-muted group-hover:text-accent" strokeWidth={1.5} />
                        {t.projects.viewSource}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-accent" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              </section>
            )}
          </aside>
        </div>

        {/* Footer: prev / next */}
        <div className="sticky bottom-0 mt-auto flex shrink-0 items-center justify-between gap-3 border-t border-line bg-panel/95 px-5 py-3 backdrop-blur sm:px-8">
          <NavButton project={prev} direction="prev" label={t.projects.prevProject} onNavigate={onNavigate} />
          <span className="type-mono-link text-ink-muted">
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
    <h3 className="flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ink-label">
      <span className="h-px w-3 bg-accent" aria-hidden />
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
      className={`inline-flex min-w-0 max-w-[42%] items-center gap-2 type-mono-link transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        project ? 'text-ink-secondary hover:text-accent' : 'cursor-default text-ink-muted/40'
      } ${direction === 'next' ? 'flex-row-reverse text-right' : ''}`}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
      <span className="hidden truncate sm:inline">{project ? project.title : label}</span>
      <span className="sm:hidden">{label}</span>
    </button>
  );
}
