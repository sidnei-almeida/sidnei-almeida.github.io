import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type LineLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Muted text until hover, for secondary links. */
  muted?: boolean;
};

/**
 * Editorial call to action: a short rule, the label and an arrow.
 * On hover the rule extends and the arrow moves, nothing else.
 */
export function LineLink({ href, children, className = '', muted = false }: LineLinkProps) {
  const classes = `group inline-flex items-center gap-4 text-[15px] transition-colors duration-500 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white ${
    muted ? 'text-ink-secondary hover:text-white' : 'text-white'
  } ${className}`;

  const content = (
    <>
      <span
        className="h-px w-10 bg-current opacity-60 transition-all duration-500 ease-out group-hover:w-16 group-hover:opacity-100"
        aria-hidden
      />
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1"
        strokeWidth={1.5}
        aria-hidden
      />
    </>
  );

  if (href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
