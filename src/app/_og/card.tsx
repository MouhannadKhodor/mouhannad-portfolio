import { profile } from "@/content/profile";
import { ogColor } from "./theme";

/**
 * Shared OG-card chrome — implementation plumbing for `opengraph-image.tsx`
 * routes, NOT a `docs/DESIGN.md` primitive (Satori's Flexbox-subset renderer
 * can't use the site's real components, so this reproduces the same visual
 * language by hand: paper background, ink type, one signal accent, mono
 * metadata, hairline rules — see DESIGN.md §1-3).
 *
 * Every non-text node needs an explicit `display` (Satori has no implicit
 * block layout) and every colour is a resolved value from `./theme.ts`, not
 * a CSS variable or `oklch()` — see that file for why.
 */

const sans = '"Geist"';
const mono = '"Geist Mono"';
const serif = '"Instrument Serif"';

/**
 * Splits `text` on the first occurrence of `accent`. Returns `null` if there
 * is no accent, or it isn't found in this particular string — the OG
 * equivalent of `<Accent>` / `withAccent` in `src/components/ui/section.tsx`
 * and `src/app/about/page.tsx`.
 *
 * Only ever applied to `lines` (each one a single, short, guaranteed
 * one-row line — see `OgCardProps.lines`), never to `subheading`: Satori
 * wraps a run of *plain* text correctly, but a text/element/text sequence
 * (text, then a styled `<span>`, then more text) does not re-flow as one
 * paragraph once it needs to wrap onto a second line — the span renders as
 * an independent flex box instead of merging back into the text run. A
 * one-line heading never wraps, so it's safe there; a multi-line paragraph
 * is not.
 */
function splitAccent(text: string, accent?: string) {
  if (!accent) return null;
  const i = text.indexOf(accent);
  if (i === -1) return null;
  return { before: text.slice(0, i), word: accent, after: text.slice(i + accent.length) };
}

/** The display-serif italic signal treatment, inheriting its parent's font size. */
function AccentSpan({ children }: { children: string }) {
  return (
    <span
      style={{
        display: "flex",
        fontFamily: serif,
        fontStyle: "italic",
        color: ogColor.signal,
      }}
    >
      {children}
    </span>
  );
}

function renderAccented(text: string, accent?: string) {
  const parts = splitAccent(text, accent);
  if (!parts) return <span style={{ display: "flex" }}>{text}</span>;
  return (
    <span style={{ display: "flex" }}>
      {parts.before}
      <AccentSpan>{parts.word}</AccentSpan>
      {parts.after}
    </span>
  );
}

export type OgMetaRow = { label: string; value: string };

export type OgCardProps = {
  /** Mono eyebrow, top-left — mirrors the "{index} — {Label}" pattern every page hero uses. */
  eyebrow: string;
  /** Headline, one entry per visual line (matches `RevealLines`' `lines` API). */
  lines: string[];
  /** Exact substring of one heading `line` to render as serif-italic signal emphasis. Optional — omit rather than force one. Never applied to `subheading` — see `splitAccent`. */
  accent?: string;
  /** One supporting sentence under the headline, ink-muted. */
  subheading?: string;
  /** Footer spec row — up to 4 label/value pairs, mono. */
  metaRows?: OgMetaRow[];
};

export function OgCard({
  eyebrow,
  lines,
  accent,
  subheading,
  metaRows = [],
}: OgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: ogColor.paper,
        color: ogColor.ink,
        fontFamily: sans,
        padding: "56px 72px",
      }}
    >
      {/* --- Header: eyebrow + status ------------------------------------ */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          paddingBottom: 20,
          borderBottom: `1px solid ${ogColor.rule}`,
        }}
      >
        <span
          style={{
            display: "flex",
            fontFamily: mono,
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: ogColor.inkFaint,
          }}
        >
          {eyebrow}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "flex",
              width: 10,
              height: 10,
              borderRadius: 10,
              backgroundColor: ogColor.signal,
            }}
          />
          <span
            style={{
              display: "flex",
              fontFamily: mono,
              fontSize: 18,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: ogColor.inkMuted,
            }}
          >
            {profile.name}
          </span>
        </div>
      </div>

      {/* --- Body: headline + subheading ---------------------------------- */}
      <div
        style={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {lines.map((line, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                fontFamily: sans,
                fontWeight: 600,
                fontSize: 74,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: ogColor.ink,
              }}
            >
              {renderAccented(line, accent)}
            </div>
          ))}
        </div>

        {subheading && (
          <div
            style={{
              display: "flex",
              maxWidth: 860,
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 28,
              lineHeight: 1.35,
              color: ogColor.inkMuted,
            }}
          >
            {subheading}
          </div>
        )}
      </div>

      {/* --- Footer: hairline + mono spec row ----------------------------- */}
      {metaRows.length > 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            paddingTop: 24,
            borderTop: `1px solid ${ogColor.rule}`,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              width: "100%",
              gap: "20px 48px",
            }}
          >
            {metaRows.map((row) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flex: "1 1 0%",
                  minWidth: 180,
                  maxWidth: 420,
                  gap: 6,
                }}
              >
                <span
                  style={{
                    display: "flex",
                    fontFamily: mono,
                    fontSize: 15,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: ogColor.inkFaint,
                  }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    display: "flex",
                    fontFamily: mono,
                    fontSize: 20,
                    color: ogColor.ink,
                  }}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
