"use client";

import { useSyncExternalStore } from "react";

/**
 * Small `useSyncExternalStore` stores for the three pieces of browser state the
 * shell needs.
 *
 * WHY NOT `useState` + `useEffect`: React 19's `react-hooks/set-state-in-effect`
 * rule (enabled by eslint-config-next) flags a synchronous `setState` inside an
 * effect, because it causes a cascading second render. `useSyncExternalStore` is
 * the intended API for reading external/browser state and gives correct SSR
 * behaviour via its server-snapshot argument — no double render, no hydration
 * mismatch.
 */

const noopSubscribe = () => () => {};

/**
 * `false` during SSR and the first render, `true` after hydration.
 * Use to gate anything that must not render server-side (theme-dependent icons).
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/* -------------------------------------------------------------------------- */
/* Scroll past a threshold — drives the condensed header.                     */
/* -------------------------------------------------------------------------- */

const CONDENSE_AT = 24;

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Boolean snapshot, so referential stability is automatic. */
export function useScrolledPast(): boolean {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > CONDENSE_AT,
    () => false,
  );
}

/* -------------------------------------------------------------------------- */
/* Clock — Beirut local time, updated every 15s.                              */
/* -------------------------------------------------------------------------- */

const TICK_MS = 15_000;
const PLACEHOLDER = "--:--";

function subscribeClock(onChange: () => void) {
  const id = setInterval(onChange, TICK_MS);
  return () => clearInterval(id);
}

/**
 * The snapshot must be referentially stable between ticks or React loops
 * forever, so the formatted string is cached per 15-second bucket.
 */
let cachedBucket = -1;
let cachedTime = PLACEHOLDER;
let formatter: Intl.DateTimeFormat | null = null;

function clockSnapshot(timeZone: string): string {
  const bucket = Math.floor(Date.now() / TICK_MS);
  if (bucket !== cachedBucket) {
    formatter ??= new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    });
    cachedBucket = bucket;
    cachedTime = formatter.format(new Date());
  }
  return cachedTime;
}

export function useLocalTime(timeZone: string): string {
  return useSyncExternalStore(
    subscribeClock,
    () => clockSnapshot(timeZone),
    () => PLACEHOLDER,
  );
}
