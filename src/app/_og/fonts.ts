/**
 * OG image font loading — implementation plumbing for `opengraph-image.tsx`
 * routes.
 *
 * `ImageResponse` (Satori) only accepts font data as ttf/otf/woff
 * ArrayBuffers passed explicitly via its `fonts` option — it cannot read
 * `next/font/google`'s generated `<link>`/CSS output, and it does not
 * support woff2. This fetches the same three families the rest of the site
 * uses (Geist, Geist Mono, Instrument Serif — see `src/app/layout.tsx`)
 * directly from the Google Fonts API, requesting the legacy `woff` format by
 * sending an old-browser User-Agent (Google Fonts serves woff2 to modern
 * UAs and woff to ones that predate it), then picks out the basic-Latin
 * subset (`U+0000-00FF`) block.
 *
 * Fetched once per server process and memoised — every `opengraph-image.tsx`
 * route imports `getOgFonts()` rather than re-fetching.
 */

const LEGACY_UA =
  "Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/41.0.2228.0 Safari/537.36";

const LATIN_SUBSET_RE =
  /src: url\(([^)]+)\) format\('woff'\);\s*unicode-range: U\+0000-00FF/;

async function fetchGoogleFontWoff(
  familyQuery: string,
): Promise<ArrayBuffer> {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${familyQuery}`;
  const css = await fetch(cssUrl, {
    headers: { "User-Agent": LEGACY_UA },
  }).then((res) => res.text());

  const match = css.match(LATIN_SUBSET_RE);
  if (!match) {
    throw new Error(
      `[og/fonts] could not find a basic-Latin woff subset for "${familyQuery}"`,
    );
  }

  const fontRes = await fetch(match[1]);
  return fontRes.arrayBuffer();
}

export type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500 | 600 | 700;
  style: "normal" | "italic";
};

let cached: Promise<OgFont[]> | null = null;

/** Geist (500), Geist Mono (500) and Instrument Serif italic (400) as ArrayBuffers, ready for `ImageResponse`'s `fonts` option. */
export function getOgFonts(): Promise<OgFont[]> {
  if (!cached) {
    cached = Promise.all([
      fetchGoogleFontWoff("Geist:wght@500"),
      fetchGoogleFontWoff("Geist:wght@600"),
      fetchGoogleFontWoff("Geist+Mono:wght@500"),
      fetchGoogleFontWoff("Instrument+Serif:ital@1"),
    ]).then(([geist500, geist600, geistMono500, instrumentSerifItalic]) => [
      { name: "Geist", data: geist500, weight: 500, style: "normal" },
      { name: "Geist", data: geist600, weight: 600, style: "normal" },
      { name: "Geist Mono", data: geistMono500, weight: 500, style: "normal" },
      {
        name: "Instrument Serif",
        data: instrumentSerifItalic,
        weight: 400,
        style: "italic",
      },
    ] satisfies OgFont[]);
  }
  return cached;
}
