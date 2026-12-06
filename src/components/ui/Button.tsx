import { ArrowRight } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'inverse' | 'outlineInverse';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
  href?: string;
  /** Show a trailing arrow that nudges right on hover. */
  arrow?: boolean;
  /** Kept for older call sites; has no effect. */
  mono?: boolean;
};

// Rectangular controls with thin borders: no pills, no fills except on hover.
const variants: Record<ButtonVariant, string> = {
  primary: 'border border-white/80 text-white hover:bg-white hover:text-navy',
  outline: 'border border-white/20 text-white hover:border-white/60',
  ghost: 'px-0 text-white hover:text-ink-secondary',
  inverse: 'bg-[#F2F2F2] text-navy hover:bg-white',
  outlineInverse: 'border border-white/20 text-white hover:border-white/60',
};

function isInternalHref(href: string) {
  return href.startsWith('/') && !href.startsWith('//');
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  href,
  arrow = false,
  mono: _mono,
  ...props
}: ButtonProps) {
  const padding = variant === 'ghost' ? '' : 'px-5';
  const classes = `group inline-flex h-11 items-center justify-center gap-2.5 rounded-[2px] ${padding} type-button transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={2}
          aria-hidden
        />
      )}
    </>
  );

  if (href) {
    if (isInternalHref(href)) {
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

  return (
    <button className={classes} type="button" {...props}>
      {content}
    </button>
  );
}
