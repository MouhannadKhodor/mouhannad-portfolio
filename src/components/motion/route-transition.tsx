"use client";

import { ViewTransition, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * ROUTE TRANSITION — the page exchange between App Router navigations.
 *
 * Uses React's <ViewTransition> (enabled by `experimental.viewTransition` in
 * next.config.ts) rather than a motion-driven curtain. A curtain would need
 * AnimatePresence around `{children}` in the root layout, pushing every route
 * subtree through a client boundary and defeating RSC streaming — and it would
 * have to hold the incoming page back until the curtain covered it, adding
 * directly to LCP. View Transitions run the exchange in the browser's own top
 * layer, so the tree stays server-rendered and nothing is held back.
 *
 * THE KEY IS LOAD-BEARING. Wrapping `{children}` without one does nothing at
 * all: the boundary never unmounts across a route change, so `enter`/`exit`
 * never apply and `startViewTransition` is simply never called — no error, no
 * warning, no transition. Keying on the pathname is what makes it a real
 * enter/exit.
 *
 * TYPES LIE HERE. `ViewTransition` type-checks against the installed stable
 * react@19.2.4 but is `undefined` at runtime in that package; it only exists in
 * the canary React that Next bundles, which is what App Router code resolves
 * to. So this import is only safe inside App Router client code, and `tsc`
 * passing proves nothing about it — it has to be verified in a browser.
 *
 * Reduced motion is handled in globals.css by zeroing the
 * `::view-transition-*` animations, NOT by branching here: branching rendered
 * output on `useReducedMotion()` is the hydration trap in DESIGN.md §7.
 *
 * The visual treatment (withdraw / seat) lives in globals.css alongside the
 * chrome carve-outs, so the whole exchange is readable in one place.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} enter="vt-enter" exit="vt-exit">
      {children}
    </ViewTransition>
  );
}
