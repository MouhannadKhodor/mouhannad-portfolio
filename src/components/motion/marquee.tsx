"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * One copy of the marquee contents. Declared at module scope, not inside
 * `Marquee`, because defining a component during render creates a new type on
 * every render (React 19's `no-create-components-during-render` rule) and
 * remounts the subtree.
 */
function Track({
  items,
  separator,
  ariaHidden,
}: {
  items: readonly string[];
  separator: ReactNode;
  ariaHidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
    >
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center gap-8 md:gap-12">
          <span className="meta whitespace-nowrap text-ink-muted">{item}</span>
          <span aria-hidden className="select-none text-signal/60">
            {separator}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Infinite horizontal marquee, CSS-driven (no JS rAF loop, so it costs nothing
 * on the main thread). The track is duplicated once and translated -50%, which
 * makes the seam mathematically exact.
 *
 * `aria-hidden` on the duplicate keeps screen readers from reading the list
 * twice. Reduced-motion users get a static, hand-scrollable strip.
 */
export function Marquee({
  items,
  className,
  speed = 42,
  reverse = false,
  separator = "/",
  label = "Technology stack",
}: {
  items: readonly string[];
  className?: string;
  /** Seconds for one full cycle. Higher = slower. */
  speed?: number;
  reverse?: boolean;
  separator?: ReactNode;
  /** Accessible name for the strip — it is a focusable scroll region. */
  label?: string;
}) {
  return (
    <div
      // Under reduced motion this becomes `overflow-x-auto`, and Chromium makes
      // any scrollport implicitly focusable — so a keyboard user landed on an
      // anonymous DIV with no name and no stated purpose (axe:
      // `scrollable-region-focusable`, serious). Naming it and putting it
      // explicitly in the tab order turns that accident into a real affordance:
      // the strip is genuine content (the stack list), and reduced-motion users
      // are the ones who have to scroll it by hand to read past the fold.
      // The cost is one extra tab stop when the strip is animating and not
      // scrollable, which is the cheaper side of the trade.
      role="group"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "group relative flex overflow-hidden",
        // Fade the edges into the page rather than cutting them off.
        "[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]",
        // Reduced motion: the track is static, so let it be scrolled by hand.
        // Scrollbar hidden — the edge fade already signals "there is more".
        "motion-reduce:overflow-x-auto motion-reduce:[scrollbar-width:none] motion-reduce:[&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <div
        className="flex min-w-max motion-reduce:animate-none"
        style={{
          animation: `marquee-x ${speed}s linear infinite${reverse ? " reverse" : ""}`,
        }}
      >
        <Track items={items} separator={separator} />
        <Track items={items} separator={separator} ariaHidden />
      </div>
    </div>
  );
}
