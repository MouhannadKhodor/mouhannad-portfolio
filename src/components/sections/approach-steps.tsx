"use client";

import { motion } from "motion/react";
import { blockIn, staggerParent, viewportEarly } from "@/lib/motion";
import { pad, cn } from "@/lib/utils";

/**
 * The numbered approach ledger for a case study — the visual device the
 * "Approach" section is built around, per docs/DESIGN.md's ruled-hairline
 * language.
 *
 * Why a new component rather than composing `RevealGroup`: `RevealGroup`
 * always renders a `motion.div` wrapper, which would sit between the `<ol>`
 * and its `<li>`s and produce invalid list nesting (and a React DOM-nesting
 * warning). An ordered list is also the correct semantic here — `approach`
 * is a real, ordered sequence of what was built, not a decorative numbering
 * — so this orchestrates the same stagger directly on `motion.ol`/`motion.li`.
 */
export function ApproachSteps({
  steps,
  className,
}: {
  steps: string[];
  className?: string;
}) {
  return (
    <motion.ol
      className={cn("border-t border-rule", className)}
      variants={staggerParent(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportEarly}
    >
      {steps.map((step, i) => (
        <motion.li
          key={step}
          variants={blockIn}
          data-reveal
          className="grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b border-rule py-7 md:py-9"
        >
          <span
            aria-hidden
            className="col-span-2 font-mono text-h3 font-medium tabular-nums text-signal md:col-span-1"
          >
            {pad(i + 1)}
          </span>
          <p className="col-span-10 max-w-prose text-body text-ink-muted md:col-span-9 md:text-body-lg">
            {step}
          </p>
        </motion.li>
      ))}
    </motion.ol>
  );
}
