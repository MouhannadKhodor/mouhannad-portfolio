"use client";

import { motion } from "motion/react";
import type { ElementType, ReactNode } from "react";
import {
  blockIn,
  maskUp,
  ruleDraw,
  staggerParent,
  transition,
  viewportEarly,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * REDUCED MOTION — why `initial` is NOT branched on `useReducedMotion()`.
 *
 * The server cannot read a media query, so it always renders the `hidden` state.
 * A client that branched `initial` on `prefers-reduced-motion` would render
 * `visible` instead, and React would report a hydration mismatch it refuses to
 * patch — risking content stuck at opacity 0 for exactly the users who need it
 * most.
 *
 * Instead `initial` is unconditional, and the reduced-motion rule in globals.css
 * (`[data-reveal] { opacity: 1 !important; transform: none !important }`)
 * overrides the inline style. An `!important` author rule beats a normal inline
 * declaration, so reduced-motion users see complete content with no mismatch.
 *
 * Every animated element here therefore MUST carry `data-reveal`.
 */

/**
 * SIGNATURE PRIMITIVE — masked line reveal.
 *
 * Each line sits inside an `overflow-clip` wrapper and slides up from beneath
 * it, so text appears to be revealed by a mask rather than faded in. Reduced
 * motion resolves straight to the end state (see globals.css `[data-reveal]`).
 *
 * Pass headline text as an array of lines — one wrapper per line — because a
 * single wrapper around wrapping text clips descenders.
 */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  each = 0.07,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  each?: number;
}) {
  return (
    <Tag className={className}>
      <motion.span
        className="block"
        variants={staggerParent(each, delay)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportEarly}
      >
        {lines.map((line, i) => (
          <span
            key={i}
            // `pb`/`-mb` gives descenders room inside the clip window.
            className="block overflow-clip pb-[0.14em] -mb-[0.14em]"
          >
            <motion.span
              data-reveal
              variants={maskUp}
              // No `will-change` here on purpose: motion sets and CLEARS it
              // around the animation itself. As a static class it was both
              // redundant and permanent — it left every headline line on the
              // site compositor-promoted long after its one-shot reveal
              // finished (9 such layers on the home page alone).
              className={cn("block", lineClassName)}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Restrained block entrance for cards, paragraphs, list items. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = motion.div,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const Comp = Tag as typeof motion.div;

  return (
    <Comp
      data-reveal
      className={className}
      variants={blockIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ ...transition.enter, delay }}
    >
      {children}
    </Comp>
  );
}

/**
 * Stagger container. Children must use `variants={blockIn}` (or another
 * hidden/visible pair) — they inherit the orchestration from here.
 */
export function RevealGroup({
  children,
  className,
  each = 0.06,
  delay = 0,
  amount,
}: {
  children: ReactNode;
  className?: string;
  each?: number;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerParent(each, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={amount ? { once: true, amount } : viewportEarly}
    >
      {children}
    </motion.div>
  );
}

/** A hairline rule that draws itself left-to-right when scrolled into view. */
export function RuleDraw({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      data-reveal
      className={cn("h-px w-full origin-left bg-rule-strong", className)}
      // Was an inline initial/whileInView pair at `transition.reveal` (1000ms)
      // while `ruleDraw` in lib/motion.ts declared the intent as `duration.slow`
      // (720ms) and went unused. The variant is the contract; use it.
      variants={ruleDraw}
      initial="hidden"
      whileInView="visible"
      viewport={viewportEarly}
    />
  );
}
