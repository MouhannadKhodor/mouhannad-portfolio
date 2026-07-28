"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scroll, mounted once in the root layout.
 *
 * Deliberately conservative: `lerp` 0.11 is enough to feel considered without
 * the laggy, "can't stop where I want" feeling that makes smooth scroll a
 * usability complaint. Wheel multiplier stays at 1 so scroll distance still
 * matches the user's input.
 *
 * Disabled entirely for `prefers-reduced-motion` — hijacking scroll is exactly
 * what that preference is asking us not to do.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      // Let touch devices use native momentum; it is better than any emulation.
      smoothWheel: true,
      autoRaf: true,
    });

    // Make in-page anchors and the skip link work with Lenis in control.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -96 });
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
