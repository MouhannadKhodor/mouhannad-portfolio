"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/content/site";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { duration, stagger, transition } from "@/lib/motion";
import { useScrolledPast } from "@/lib/client-state";
import { ThemeToggle } from "./theme";
import { ScrambleText } from "@/components/motion/scramble-text";

export function SiteHeader() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  // Read scroll position from an external store rather than syncing it into
  // state via an effect — see src/lib/client-state.ts for why.
  const condensed = useScrolledPast();

  // The overlay is open only for the route it was opened on. Navigating changes
  // `pathname`, so `open` becomes false by derivation — no effect needed, and no
  // synchronous setState during an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const setOpen = (next: boolean) => setOpenedOn(next ? pathname : null);

  // The overlay declares `aria-modal="true"`, which promises assistive tech that
  // nothing outside it is reachable. Sprint 6 measured that promise being broken:
  // the 7th Tab press moved focus onto a link on the page BEHIND the overlay,
  // and closing then left focus stranded there instead of on the trigger. Both
  // are tracked here.
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Lock scrolling, trap focus, and wire Escape while the overlay is open.
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;

    // Use the state setter directly, not the local `setOpen` wrapper — the
    // wrapper is a new function each render and would re-run this effect.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedOn(null);
        return;
      }
      if (e.key !== "Tab" || !dialog) return;

      // Query on each keypress rather than caching: the overlay's children are
      // staggered in by motion, so a list captured on open can be stale.
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      // Wrap at both ends, and pull focus back in if it has escaped the dialog
      // entirely (which is what was happening before this existed).
      if (e.shiftKey && (active === first || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("lenis-stopped");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [open]);

  // Return focus to the hamburger when the overlay closes. Skipped on the first
  // render (nothing was opened yet) so the page doesn't steal focus on load.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) triggerRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          // Condensing is a STATE change, not hover feedback, so it overrides
          // the house hover default with the state pair (base + inOutQuart).
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter]",
          "duration-(--duration-base) ease-in-out-quart",
          condensed
            ? "border-b border-rule bg-paper/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
        data-print-hide
      >
        <div className="shell flex h-16 items-center justify-between gap-6 md:h-20">
          {/* BRAND LOCKUP — the 768 wrap, deferred since Sprint 1, fixed here.
              Measured at 768: the row needs 337px for the full lockup but only
              ~202px is left after the nav (402px), the theme toggle (36px), two
              24px gaps and the shell's padding — 135px short. It wrapped to
              THREE 16px lines inside an 81px header, on every route, and stayed
              wrapped (2 lines) up to 892px, only clearing itself at 924px.

              `/ shortRole` is the only element that frees enough width (142px),
              so it is dropped exactly across the band where the nav competes for
              the row — 768px (`md`, nav appears) to 1023px (`lg`, room returns).
              Below 640px it was already hidden and the nav is a hamburger, so
              that range keeps the full lockup. `whitespace-nowrap` then makes a
              wrap structurally impossible rather than merely unlikely. */}
          <Link
            href="/"
            className="group flex items-baseline gap-2.5 whitespace-nowrap font-mono text-label uppercase tracking-[0.14em]"
          >
            <span
              aria-hidden
              className="size-1.5 shrink-0 translate-y-[-0.15em] rounded-full bg-signal"
            />
            <span className="text-ink">{profile.name}</span>
            <span className="hidden text-ink-faint sm:inline md:hidden lg:inline">
              / {profile.shortRole}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navigation.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "group relative px-3 py-2 font-mono text-label uppercase tracking-[0.14em] transition-colors",
                  isActive(item.href)
                    ? "text-signal"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                <ScrambleText text={item.label} />
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden
                    className="absolute inset-x-3 -bottom-px h-px bg-signal"
                    transition={reduced ? { duration: 0 } : transition.state}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="inline-flex size-9 items-center justify-center rounded-(--radius-card) border border-rule text-ink-muted transition-colors hover:border-signal hover:text-signal md:hidden"
            >
              <Menu aria-hidden className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay — a full-bleed index, not a dropdown. */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            key="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] flex flex-col bg-paper md:hidden"
            initial={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            // `transition.curtain` exists for exactly this element; it was
            // hand-writing 0.62s beside it.
            //
            // Reduced motion branched the animated VALUES but not the DURATION,
            // so dismissing the overlay still took the full 720ms `duration.slow`
            // — measured at ~750ms from Escape to unmount. That is a long time to
            // wait for a modal you asked to close, and it is exactly what
            // reduced-motion is meant to spare you. Branching `transition` is
            // safe (unlike branching rendered output — see docs/DESIGN.md §7).
            transition={reduced ? { duration: 0 } : transition.curtain}
          >
            <div className="shell flex h-16 shrink-0 items-center justify-between">
              <span className="meta">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="inline-flex size-9 items-center justify-center rounded-(--radius-card) border border-rule text-ink"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>

            <nav
              aria-label="Site"
              className="shell flex flex-1 flex-col justify-center gap-1 pb-24"
            >
              {navigation.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  // Was `0.16 + i * 0.05` at `duration: 0.5` — none of which
                  // were tokens, and the last item landed 290ms AFTER the
                  // curtain had already finished. Tokenised and re-timed so the
                  // whole sequence resolves inside the curtain's own duration.
                  transition={{
                    ...transition.enter,
                    delay: reduced ? 0 : duration.instant + i * stagger.base,
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group flex items-baseline gap-4 border-b border-rule py-4"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "meta w-8 shrink-0",
                        isActive(item.href) && "text-signal",
                      )}
                    >
                      {item.index}
                    </span>
                    <span
                      className={cn(
                        "text-h2 font-medium tracking-[-0.03em]",
                        isActive(item.href) ? "text-signal" : "text-ink",
                      )}
                    >
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
