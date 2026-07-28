import type { Transition, Variants } from "motion/react";

/**
 * MOTION TOKENS — the single vocabulary for the whole site.
 *
 * These mirror the `--ease-*` / `--duration-*` custom properties in
 * globals.css. If you change one, change both.
 *
 * House style: mechanical, not bouncy. Entrances use expo-out so they arrive
 * fast and settle without overshoot. State changes use symmetric quart curves.
 * There are NO spring animations on layout — springs read as playful, and this
 * site is meant to read as engineered.
 */

export const ease = {
  /** Entrances, reveals, anything arriving. */
  outExpo: [0.16, 1, 0.3, 1],
  /** Hover and small transforms. */
  outQuart: [0.25, 1, 0.5, 1],
  /** Symmetric state changes (open/close, theme swap). */
  inOutQuart: [0.76, 0, 0.24, 1],
  /** Dramatic full-screen transitions (nav overlay, page curtain). */
  inOutCirc: [0.85, 0, 0.15, 1],
} as const;

export const duration = {
  instant: 0.12,
  fast: 0.24,
  base: 0.42,
  slow: 0.72,
  reveal: 1.0,
} as const;

/** Standard stagger between siblings, in seconds. */
export const stagger = {
  tight: 0.04,
  base: 0.06,
  loose: 0.09,
} as const;

export const transition = {
  reveal: {
    duration: duration.reveal,
    ease: ease.outExpo,
  } satisfies Transition,
  enter: { duration: duration.base, ease: ease.outExpo } satisfies Transition,
  hover: { duration: duration.fast, ease: ease.outQuart } satisfies Transition,
  state: {
    duration: duration.base,
    ease: ease.inOutQuart,
  } satisfies Transition,
  curtain: {
    duration: duration.slow,
    ease: ease.inOutCirc,
  } satisfies Transition,
} as const;

/**
 * SIGNATURE REVEAL — a mask sweep, not a fade-up.
 * Fade-up is the default every portfolio uses; a clip-path sweep reads as
 * typesetting revealing itself and is the site's identifying move.
 */
/**
 * Transform ONLY — deliberately no opacity.
 *
 * The line already sits inside an `overflow-clip` wrapper, so the clip IS the
 * reveal; adding an opacity fade on top made it a mask/fade hybrid, which is
 * the "fade-up" DESIGN.md §1 explicitly rules out, softening the one move the
 * site is identified by.
 *
 * It also cost real LCP. An element at `opacity: 0` is not a Largest
 * Contentful Paint candidate, so the biggest text on every page — the h1 —
 * was invisible to the metric until its 1000ms reveal had substantially
 * finished, reporting LCP at ~1.35s. Sliding under a clip with full opacity
 * makes the headline paint-eligible as soon as it crosses the clip edge.
 */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: transition.reveal },
};

/** For blocks (cards, paragraphs) — restrained travel, no scale. */
export const blockIn: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: transition.enter },
};

/** Hairline rules that draw themselves. */
export const ruleDraw: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: duration.slow, ease: ease.outExpo },
  },
};

export const staggerParent = (
  each: number = stagger.base,
  delay = 0,
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: each, delayChildren: delay },
  },
});

/** Shared viewport config so every reveal on the site triggers identically. */
export const viewportOnce = { once: true, amount: 0.35 } as const;
export const viewportEarly = { once: true, amount: 0.15 } as const;
