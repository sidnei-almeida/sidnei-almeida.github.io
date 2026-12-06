import type { Transition, Variants } from 'framer-motion';

/**
 * Motion language for the whole site.
 *
 * Calm and smooth: short distances, unhurried durations and a soft ease-out
 * (cubic) that glides into place instead of snapping. Exits use an ease-in-out
 * so things fade away rather than drop. This file is the single knob: make
 * everything faster or slower here.
 */
export const EASE_OUT = [0.33, 1, 0.68, 1] as const;
export const EASE_IN = [0.65, 0, 0.35, 1] as const;

export const pageTransition: Transition = {
  duration: 0.55,
  ease: EASE_OUT,
};

export const pageExitTransition: Transition = {
  duration: 0.25,
  ease: EASE_IN,
};

export const navEnter: Transition = {
  duration: 0.6,
  ease: EASE_OUT,
  delay: 0.05,
};

export const navIndicatorTransition: Transition = {
  duration: 0.4,
  ease: EASE_OUT,
};

export const cardHoverTransition: Transition = {
  duration: 0.4,
  ease: EASE_OUT,
};

export const sectionStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

export const cardStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

export const techStackStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT },
  },
};

export const fadeInFromLeft: Variants = {
  hidden: { opacity: 0, x: -6 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const labelLineVariant: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: EASE_OUT },
  },
};

/**
 * Hero entrance: one timeline, in seconds from page load, so every piece
 * lands in order. The ribbon behind it drafts in over the same span (see
 * INTRO in visual/flowRibbonScene.ts): grid first, then the ribbon draws
 * from left to right while the headline rises line by line.
 */
export const HERO_TIMELINE = {
  overline: 0.15,
  title: [0.25, 0.35, 0.45],
  body: 0.65,
  ctas: 0.78,
  availability: 0.88,
  trust: 1.0,
} as const;

/** Plain fade-up for a hero block; pass its start time as `custom`. */
export const heroItemVariant: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT, delay },
  }),
};

/** Headline line rising out of its own mask; pass its index as `custom`. */
export const heroTitleLineVariant: Variants = {
  hidden: { y: '108%' },
  visible: (index: number = 0) => ({
    y: '0%',
    transition: { duration: 1.1, ease: EASE_OUT, delay: HERO_TIMELINE.title[index] ?? 0 },
  }),
};

/** Fades only: the logo strip settles in place. */
export const heroTrustVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_OUT, delay: HERO_TIMELINE.trust },
  },
};

/** Fade-in only: the portrait stays fixed in place (no slide). */
export const heroImageVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.1, ease: EASE_OUT, delay: 0.05 },
  },
};
