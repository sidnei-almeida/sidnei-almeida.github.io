import { motion } from 'framer-motion';
import { fadeUpItem } from '../../lib/motion';

type SectionLabelProps = {
  children: string;
  className?: string;
  animated?: boolean;
  /** Editorial index shown before the label, e.g. "01" → "(01)". */
  index?: string;
  /** Kept for older call sites; every label is light on the dark theme. */
  inverse?: boolean;
};

/** Small mono eyebrow above a section title: "(01) Services". */
export function SectionLabel({ children, className = '', animated = false, index }: SectionLabelProps) {
  const classes = `type-section-label flex items-center gap-3 text-ink-label ${className}`;
  const content = (
    <>
      {index && (
        <>
          <span className="text-white">{index}</span>
          <span className="h-px w-8 bg-line-soft" aria-hidden />
        </>
      )}
      <span>{children}</span>
    </>
  );

  if (!animated) {
    return <p className={classes}>{content}</p>;
  }

  return (
    <motion.p variants={fadeUpItem} className={classes}>
      {content}
    </motion.p>
  );
}
