import type { Transition, Variants } from 'framer-motion';

/**
 * Motion language for the whole site.
 *
 * One easing family, short distances and quick staggers: things should settle
 * into place rather than travel. Enter uses an expo-style ease-out so motion is
 * fast at first and soft at the end; exits are shorter and ease-in.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN = [0.4, 0, 1, 1] as const;

export const pageTransition: Transition = {
  duration: 0.32,
  ease: EASE_OUT,
};

export const pageExitTransition: Transition = {
  duration: 0.14,
  ease: EASE_IN,
};

export const navEnter: Transition = {
  duration: 0.35,
  ease: EASE_OUT,
  delay: 0.05,
};

export const navIndicatorTransition: Transition = {
  duration: 0.22,
  ease: EASE_OUT,
};

export const cardHoverTransition: Transition = {
  duration: 0.22,
  ease: EASE_OUT,
};

export const sectionStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.02 },
  },
};

export const cardStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

export const techStackStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.02 },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export const fadeInFromLeft: Variants = {
  hidden: { opacity: 0, x: -6 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

export const labelLineVariant: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export const heroLeftContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.03 },
  },
};

export const heroOverlineVariant: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export const heroTitleVariant: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, delay: 0.04 },
  },
};

export const heroBodyVariant: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT, delay: 0.1 },
  },
};

export const heroCtaVariant: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT, delay: 0.16 },
  },
};

/** Fade-in only: the portrait stays fixed in place (no slide). */
export const heroImageVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: EASE_OUT, delay: 0.05 },
  },
};

export const heroSidebarVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_OUT, delay: 0.24 },
  },
};
