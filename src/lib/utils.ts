import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * IMPORTANT — why this is not the stock `twMerge`.
 *
 * tailwind-merge cannot read a Tailwind v4 `@theme` block, so it does not know
 * that `text-h2` is a FONT SIZE and `text-ink` is a COLOUR. It puts both in its
 * `text-color` group and silently drops the earlier one — so
 * `cn("text-h2", "text-ink")` used to emit only `text-ink`, and every heading
 * on the site rendered at 16px.
 *
 * Registering the custom scales below fixes it. If you add a token to the
 * `--text-*` or `--color-*` scale in globals.css, ADD IT HERE TOO.
 */
const FONT_SIZES = [
  "mono-xs",
  "label",
  "body-sm",
  "body",
  "body-lg",
  "lead",
  "h3",
  "h2",
  "h1",
  "mega",
] as const;

const COLORS = [
  "paper",
  "paper-raised",
  "paper-sunken",
  "ink",
  "ink-muted",
  "ink-faint",
  "rule",
  "rule-strong",
  "grid-line",
  "signal",
  "signal-ink",
  "signal-soft",
  "signal-glow",
  "amber",
  "amber-soft",
] as const;

/**
 * The `--ease-*` scale from globals.css.
 *
 * Tailwind v4 DOES treat `--ease-*` as a utility namespace, so `ease-out-expo`
 * is a real generated utility. tailwind-merge, however, resolves the `ease`
 * group through a theme getter reading `theme.ease` — so without this list
 * `ease-out-expo` is an *unknown* class, which tailwind-merge keeps
 * unconditionally. `cn("ease-out-quart", "ease-out-expo")` would then emit BOTH
 * and the winner would be decided by stylesheet source order rather than
 * argument order. Same family of silent bug as the font-size trap above.
 *
 * NOTE — durations are deliberately absent. `--duration-*` is NOT a Tailwind v4
 * namespace, so `duration-fast` never generates. Write durations as
 * `duration-(--duration-fast)`, which tailwind-merge already understands via
 * its arbitrary-variable matcher and which resolves to the same token.
 */
const EASES = ["out-expo", "out-quart", "in-out-quart", "in-out-circ"] as const;

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      ease: [...EASES],
    },
    classGroups: {
      "font-size": [{ text: [...FONT_SIZES] }],
      "text-color": [{ text: [...COLORS] }],
      "bg-color": [{ bg: [...COLORS] }],
      "border-color": [{ border: [...COLORS] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** `01` … `12` — used for the mono section numerals. */
export function pad(n: number, width = 2) {
  return String(n).padStart(width, "0");
}
