"use client";

import type { ReactNode } from "react";
import { motion, useScroll } from "motion/react";

/**
 * Signature move for the case-study route: a scroll-linked progress hairline
 * pinned to the top of the viewport.
 *
 * Tracks the WHOLE document, not just the case-study content. Scoping it to the
 * content was tried first and measured badly: the content is 2357px against a
 * 2431px scroll range, so the bar hit 100% at 60% of the page and sat there for
 * the remaining 974px of "Let's talk" block and footer. A progress indicator
 * that completes with 40% of the scroll left reads as broken, so it now spans
 * the real scroll range and reaches 1 exactly at the bottom.
 *
 * `scaleX` only, never `width`: a transform is compositor-only and doesn't
 * trigger layout on every scroll tick. No spring — `scrollYProgress` is already
 * a MotionValue in the 0–1 range, so it's wired straight into `scaleX` with no
 * easing (the one thing on this site that springs is `Magnetic`).
 *
 * Decorative and `aria-hidden`; it never gates content, so there is nothing for
 * `prefers-reduced-motion` to resolve — the bar doesn't move independently of
 * the user's own scroll input.
 */
export function ScrollProgress({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[55] h-px origin-left bg-signal"
        style={{ scaleX: scrollYProgress }}
      />
      {children}
    </>
  );
}
