/**
 * OG image theme — implementation plumbing for `opengraph-image.tsx` routes.
 *
 * `next/og`'s `ImageResponse` renders via Satori, which does not understand
 * `oklch()`. `globals.css` defines every colour as OKLCH, so these values are
 * the resolved sRGB equivalents of the DARK-theme tokens (dark is deliberately
 * chosen for every OG card — it reads as an instrument panel, and social
 * previews ignore `prefers-color-scheme` anyway, so one consistent theme is
 * correct rather than arbitrary).
 *
 * Each constant names the exact `globals.css` [data-theme="dark"] source
 * token and value it was converted from, so a future token change is
 * traceable. The conversion itself is the standard OKLab/OKLCH -> linear
 * sRGB -> sRGB pipeline (CSS Color 4 / Björn Ottosson reference matrices) —
 * the same algorithm a browser's `getComputedStyle` uses, run once and
 * hand-verified rather than eyeballed.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;

export const ogColor = {
  /** --paper: oklch(0.163 0.012 265) */
  paper: "#0b0e13",
  /** --paper-raised: oklch(0.202 0.014 265) */
  paperRaised: "#13161d",
  /** --ink: oklch(0.965 0.004 265) */
  ink: "#f2f3f6",
  /** --ink-muted: oklch(0.72 0.012 265) */
  inkMuted: "#a1a5ac",
  /** --ink-faint: oklch(0.55 0.014 265) */
  inkFaint: "#6d727a",
  /** --rule: oklch(0.965 0.004 265 / 0.13) — ink at 13% alpha */
  rule: "rgba(242, 243, 246, 0.13)",
  /** --rule-strong: oklch(0.965 0.004 265 / 0.26) — ink at 26% alpha */
  ruleStrong: "rgba(242, 243, 246, 0.26)",
  /** --grid-line: oklch(0.965 0.004 265 / 0.05) — ink at 5% alpha */
  gridLine: "rgba(242, 243, 246, 0.05)",
  /** --signal: oklch(0.82 0.185 166) */
  signal: "#00e8a8",
  /** --signal-ink: oklch(0.16 0.03 166) */
  signalInk: "#01110a",
} as const;
