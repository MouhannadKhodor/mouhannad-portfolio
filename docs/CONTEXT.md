# Mouhannad Portfolio — Project Context

> Read this first to resume work in any chat. Keep the **Status** section at the
> bottom current (`/checkpoint`).

## What it is

A multi-page personal portfolio for **Mouhannad Al-Khodor** — Technical Lead &
Senior Full-Stack Engineer, Beirut. Static marketing site, no backend, no
database. All content is typed TypeScript transcribed from his CV.

The point of the project is **design and motion quality**. It is a showcase, so
craft is the feature, not a nice-to-have.

**Design direction: "Blueprint / Instrument"** — the site reads as a precision
instrument panel / technical spec sheet, because his work is enterprise systems
that make complex information legible and controllable. Full contract in
`docs/DESIGN.md`.

## Stack

Next.js **16.2.12** (App Router, Turbopack, `src/`) · React **19.2.4** ·
Tailwind **v4** (CSS-first, **no** `tailwind.config.js`) · `motion` 12.x ·
`lenis` · `next-themes` (`data-theme`) · `lucide-react` ·
`react-hook-form` + `zod` v4 · `sonner` · `@radix-ui/*` (no shadcn) ·
fonts: Geist, Geist Mono, Instrument Serif.

## Layout

```
src/
  app/           routes. layout.tsx (shell) · page.tsx (home) · globals.css (tokens)
                 work/page.tsx (ledger) · work/[slug]/page.tsx (case study)
                 contact/page.tsx + actions.ts + schema.ts · resume/page.tsx
  components/
    motion/      Reveal RevealLines RevealGroup RuleDraw Marquee ScrambleText
                 Magnetic Lattice SmoothScroll ScrollProgress
    ui/          Section SectionTitle Accent ActionLink ActionButton StatusLed Tag
    sections/    HeroIndex WorkList CapabilityList ExperienceList
                 WorkFilter ApproachSteps ContactForm PrintButton
    shell/       SiteHeader SiteFooter ThemeProvider ThemeToggle LocalClock
  content/       ★ ALL FACTS — profile experience projects skills site
  lib/           utils.ts (cn) · motion.ts (curves, variants)
                 client-state.ts (useHydrated useScrolledPast useLocalTime)
docs/            CONTEXT.md (this) · DESIGN.md (contract) · SPRINTS.md (plan)
public/          mouhannad-alkhodor-cv.pdf (résumé download)
.claude/
  agents/        work-curator narrative-designer contact-engineer
                 seo-og-engineer motion-auditor qa-verifier
  skills/        impeccable animate design-motion taste playwright-verify
                 theme-factory brandkit handoff-spec design-translate
```

## How to run

```bash
npm run dev -- --port 3111    # dev
npx tsc --noEmit              # types
npm run lint                  # eslint
npm run build                 # production build
```

Then verify in a browser with Playwright MCP — see `.claude/skills/playwright-verify`.

## Architecture notes

- **Server Components by default.** `"use client"` only where state/effects/refs
  are needed. Pages stay server; motion primitives are client. The boundary is
  pushed as far down as possible.
- **Content is data.** Nothing about Mouhannad is hardcoded in a component; it all
  comes from `src/content/*`, transcribed from `Mouhannad Alkhodor 2026.pdf`.
- **Design tokens are OKLCH semantic variables** in `globals.css`, exposed to
  Tailwind via `@theme inline`. Components never reference raw values.
- **Motion tokens** in `src/lib/motion.ts` mirror the CSS `--ease-*`/`--duration-*`
  custom properties. Change one, change both.
- **Theming** is `data-theme` on `<html>` (next-themes), matched by the
  `@custom-variant dark` in `globals.css`. Switching next-themes to the `class`
  strategy would silently break every `dark:` utility.

## Two traps already hit (don't repeat)

1. **`cn()` is not stock `twMerge`.** tailwind-merge can't read Tailwind v4's
   `@theme`, so it classified `text-h2` as a *colour* and let `text-ink` delete it —
   every heading silently rendered at 16px. `src/lib/utils.ts` registers the custom
   `FONT_SIZES`/`COLORS`. **New `--text-*`/`--color-*` tokens must be added there.**
2. **Element arrays crossing server→client need keys.** `lines={[<>a</>, <>b</>]}`
   passed into a client component triggers React's key warning. Use `<Fragment key>`.

## Content: confirmed vs needs confirmation

Transcribed from the CV and treated as fact: name, role, location, phone, email,
all three employers with dates and bullets, four projects, skills, education,
languages.

Marked **NEEDS-CONFIRMATION** in `src/content/`:

- **Surname casing** — CV shows "Al-khodor", work email uses "alkhodor", LinkedIn
  uses "mouhannadkhodor". Currently rendering "Mouhannad Al-Khodor".
- **Public email** — using the CV's personal address `mouhannad.m.kh98@gmail.com`
  rather than his Axis work address, since this is a personal portfolio.
- **Domain** — `site.url` is a placeholder `https://mouhannad.dev`. Override with
  `NEXT_PUBLIC_SITE_URL`.
- **Project years** — the CV gives no dates for the four projects; years were
  inferred from employment overlap and are approximate.
- **`metrics: []` on every project is deliberate.** The CV contains no numbers.
  Inventing them would be fabrication. Ask Mouhannad for real figures.

## Status — keep this current

- **Last updated:** 2026-07-28
- **Current sprint:** **Sprint 6 complete (build side). Deploy is the one thing NOT done** —
  the site has never been deployed, there is no git remote, and the entire site
  (Sprints 0–6) is still uncommitted on one `create-next-app` commit. Runbook is
  in `docs/DEPLOY.md`; nothing was committed or pushed without asking.
- **Done (Sprint 6) — QA, accessibility, performance, deploy prep:**
  - **P0 found and fixed — every border radius on the site was silently 0, since
    Sprint 0.** 8 call sites wrote `rounded-[--radius-card]` / `-[--radius-hair]`,
    which is **Tailwind v3** syntax. v4 no longer wraps a bare `--var` arbitrary
    value in `var()`, so the build emitted
    `.rounded-\[--radius-card\]{border-radius:--radius-card}` — invalid CSS the
    browser silently drops. Affected both `ActionLink`/`ActionButton` variants
    (the site's primary CTAs), `ThemeToggle`, both header buttons, the skip link,
    a `/contact` panel and `StatusLed`, while DESIGN.md §1 specifies 2–8px radii.
    Invisible to `tsc`, `lint`, `build` and to reading the JSX — found by grepping
    the **built** stylesheet for declarations whose value is a bare `--token`
    (`grep -oE '[a-z-]+:--[a-z-]+'`), which also proved these were the only three
    such rules. Now `rounded-(--radius-card)`; computed `border-radius: 4px`
    verified on 7 elements
  - **P0 found and fixed — WCAG AA contrast failed in production, in both
    themes.** Independently confirmed two ways (OKLCH→sRGB→WCAG math, and
    axe-core in a real browser), agreeing within rounding:
    | pair | was | now | where |
    | --- | --- | --- | --- |
    | `ink-faint` on paper (light) | **3.69:1** | 5.03:1 | `.meta` — every mono eyebrow, section index, spec label, form label, sitewide |
    | `ink-faint` on paper (dark) | **3.98:1** | 5.00:1 | same |
    | `signal` as text (light) | **3.62:1** | 5.05:1 | section numerals, active nav |
    | `signal-ink` on `signal` (light) | **3.78:1** | 5.28:1 | **the primary filled CTA** |
    | `amber` on paper (light) | **3.52:1** | 4.66:1 | form validation messages |
    | `signal` on `signal-soft` (light) | **4.34:1** | 4.63:1 | active `/work` filter chip |
    `.meta` is 12px text, so 4.5:1 applies — the 3:1 large-text allowance never
    covered it. Fixed at the **token** level in `globals.css` (light `--ink-faint`
    0.6→0.525, `--signal` 0.58→0.495, `--amber` 0.62→0.552, `--ink-muted`
    0.44→0.42 to keep the three ink levels separated, `--signal-soft` alpha
    0.11→0.07; dark `--ink-faint` 0.55→0.605 — **lighter**, because in dark theme
    paper is the lighter surface). Fixing the one `--signal` token fixed both the
    text and the CTA-fill failures and keeps a bare `text-signal` safe by
    default, rather than adding a text-only variant that call sites must remember
    — the same "fix the default" reasoning as Sprint 5's
    `--default-transition-*`. **This is a visible brand change in light theme:
    the accent is now a deeper forest green (`#00936a` → `#007952`).**
    `--amber-soft` alpha was left alone — only `ink`/`ink-muted` sit on that tint
  - **P0 found and fixed — the whole page required JavaScript to be visible.**
    Proved by `curl` alone: all three `h1` lines ship as
    `style="transform:translateY(110%)"` inside `overflow-clip` wrappers (clipped
    out of view), plus 17 more elements at `opacity:0` on `/`. Every reveal is
    `whileInView`, so its hidden state is **server-rendered** and only released
    on hydration. Fixed with a third mirror of the `[data-reveal]` override:
    `@media (scripting: none)`, beside the existing `prefers-reduced-motion` and
    `print` blocks. Verified Lightning CSS preserves the `scripting` feature
    (ran it through `lightningcss.transform` before trusting the build)
  - **Mobile nav overlay declared `aria-modal="true"` and broke that promise.**
    The 7th Tab moved focus onto a link on the page *behind* the overlay, and
    closing left focus stranded there. Added a real Tab trap (queried per
    keypress, because the children are staggered in by motion so a list captured
    on open goes stale) plus focus restoration to the hamburger. Also:
    reduced motion branched the curtain's animated *values* but not its
    *duration*, so dismissing still took the full 720ms — measured 737ms.
    Verified after: 14 Tab presses never leave the dialog, focus returns to the
    trigger, and Escape→unmount is **9ms** under reduced motion (737ms with
    motion, which is the intended curtain)
  - **Contact form: `outline-none` defeated the site's one focus ring.** All four
    fields measured `outlineStyle: "none"`; the only affordance was a 1px border
    tint, against a `globals.css` rule annotated *"Never remove it — restyle
    it."* Removed; now `2px solid` at `--signal`, offset 3px, 5.08:1 (light) /
    12.17:1 (dark)
  - **Contact form wiped every field on a failed submit.** React 19 auto-resets
    uncontrolled fields whenever a `<form action>` **returns** — success or not —
    and this action returns `{status:"error"}` as a normal value, so one typo in
    the email meant retyping everything. The fields are `register()`-bound
    (uncontrolled) *on purpose*, because that is what makes the no-JS native
    submission work, so the fix is not to make them controlled: the action now
    echoes the submitted values back on failure only, and the client restores
    them **before** applying `setError` (`reset()` clears errors, so the other
    order would wipe the messages). Verified: all four values survive, only
    `email` flagged `aria-invalid`
  - **Marquee: an unlabelled scroll region in the tab order.** Under reduced
    motion it becomes `overflow-x-auto`, and Chromium makes any scrollport
    implicitly focusable — keyboard users landed on an anonymous `DIV`
    (axe `scrollable-region-focusable`, serious). Given a name, a `role="group"`
    and an explicit `tabIndex`, turning an accident into a real affordance
  - **`<main>` got `tabIndex={-1}`** so the skip link actually moves focus rather
    than only scrolling
  - **Verified by running (production build, `next start`):**
    - `tsc` + `lint` + `build` clean, 26/26 routes still prerendered static
    - **axe-core 4.12.1, run for real: ZERO violations across 38 runs** — 11
      routes × 2 themes under normal motion (22) and 8 routes × 2 themes under
      reduced motion (16)
    - **66 cells** (11 routes × 375/768/1440 × light/dark): **zero horizontal
      overflow, zero console errors, zero React warnings** (the only console
      output is the browser's own 404 for the deliberately-missing route),
      exactly one `h1` and one `main` everywhere, no heading-level skips
    - **82 distinct fg/bg pairs** measured from the colours the browser actually
      rendered: **zero contrast failures**, lowest sitewide 4.63:1. The theme was
      **asserted** per measurement (`data-theme` + sampled paper RGB) after a
      first pass silently measured dark twice — the ratios coincide across
      themes, so that would have hidden a light-theme failure
    - Reduced motion: **0 hidden `[data-reveal]`** on all 16 runs, no scrolling
    - Route transitions still work under `experimental.viewTransition`:
      `startViewTransition` fires exactly once per navigation, pseudo-elements
      measured at **dur=420 delay=120** — the Sprint 5 spec
  - **CARRIED-IN ITEM 1 RESOLVED — the LCP diagnosis was wrong, and no CSS
    entrance was needed.** Sprint 5 concluded "the binding constraint is
    hydration (~600ms)". Measured directly: the reveal gate opens at
    **70–100ms on every route, including `/`** — hydration is fast. LCP is the
    hero **lead paragraph** on all four routes sampled, and the ~610ms on `/` is
    the hero's own **~480ms entrance animation**, not JS gating: with animations
    resolved instantly (`reduce`), `/` LCP drops **612ms → 96ms**, a 6× move.
    `/work` 104ms, `/about` 104ms, `/work/rentals-ms` 92ms — those routes were
    never slow. So the proposed CSS-driven entrance would **not** have helped: a
    CSS animation costs the same 480ms. 612ms local is comfortably inside
    Google's "good" (<2.5s) for a static, image-free, CDN-served page.
    **Decision: not chasing it.** The genuinely broken half of that finding was
    the no-JS gating, which is fixed above
  - **CARRIED-IN ITEM 2 RESOLVED — the Lattice long tasks do not reproduce.**
    Matched Sprint 5's conditions exactly (DPR 2, **2850×2144 = 6.11 megapixel**
    buffer, 1419 nodes — its notes say "6.2-megapixel / ~1450 arcs"), continuous
    pointer input, 3s window: **0 long tasks, 0ms blocked, 60fps at 1×/2×/4×/6×**,
    and still 0 at 8× and 10×. `lattice.tsx` was **not touched**, so the code is
    identical to what Sprint 5 shipped — the difference is environmental (Sprints
    2/4 both documented other Claude sessions loading this machine, which
    inflates long tasks). Per gotcha 18 ("measure the optimisation; don't reason
    about it") an improvement cannot be measured against a baseline of zero, so
    changing the Lattice would be unfalsifiable risk. **Closed, no code change**
  - **CARRIED-IN ITEM 3 FIXED — the 768 header brand lockup.** Measured: the row
    needed 337px for the full lockup but only ~202px remained after the nav
    (402px), toggle (36px), two 24px gaps and the shell padding — 135px short. It
    wrapped to **three** 16px lines in an 81px header on every route, stayed
    wrapped (2 lines) to 892px, and only cleared itself at 924px. `/ shortRole`
    is the only element that frees enough (142px), so it is dropped exactly
    across the band where the nav competes — `md` (768, nav appears) to `lg`
    (1023, room returns) — plus `whitespace-nowrap` to make wrapping
    structurally impossible. Verified at 639/640/767/**768**/769/796/892/1023/
    1024/1440: **1 line at every width, no horizontal overflow.** (An earlier
    28px-step sweep stepped straight over 768 — the exact width being fixed)
  - **`/not-found` is now verified** (the Sprint 4 gap): HTTP 404, 375/768/1440 ×
    both themes, console clean, axe clean, one `h1`
  - **Design-contract compliance scan is clean:** no Tailwind palette colours, no
    hex outside `src/app/_og/` and the two `theme-color` metas, no arbitrary or
    default font sizes, no `rounded-full` on containers (only genuine dots), no
    hand-written beziers outside the token definitions
  - **NOT verified:** real assistive-technology pass (axe + DOM inspection is an
    automated-rules proxy, not a screen reader); anything on a **deployed** build
    — the deploy has not happened
- **Done (Sprint 5) — Motion audit, motion-system repair, route transitions:**
- **Done (Sprint 5) — Motion audit, motion-system repair, route transitions:**
  - **P0 fixed — the `/work` filter permanently blanked the ledger.**
    `WorkList`'s `RevealGroup` drives children with `whileInView` + `once:true`;
    once fired it never re-propagates `visible`, so every row a filter change
    *mounts* stayed pinned at `blockIn.hidden` (`opacity:0`) in the viewport,
    forever. Measured before: All→Healthcare→Logistics→All left **0 of 4 rows
    visible**. After a `key={active ?? "all"}` on `<WorkList>`: **4/4 → 1/1 →
    1/1 → 4/4**. Reduced-motion users never saw the bug (the globals.css
    override forces opacity 1), so it only hit the majority
  - **The Lattice was the sole source of every long task on the site.** It
    redrew ~1450 arcs over a 6.2-megapixel buffer *every frame* even with the
    pointer stationary. Added a quantised dirty-check (`paintIfDirty`), a
    cached canvas origin (was calling `getBoundingClientRect()` on every
    `pointermove`), and a coarse-pointer short-circuit that paints one settled
    frame and never starts a loop. Production, pointer idle, 3s window:
    **6× CPU went 39 long tasks / 2062ms blocked → 0 paints, 0 long tasks.**
    Under *continuous* pointer input: 0 long tasks at 1×/2×/4×, 36 at 6×
  - **A cached-bitmap "optimisation" of the Lattice was tried and REVERTED —
    it measured worse** (4× CPU went 0 → 36 long tasks). Blitting a 2880×2144
    base grid through the DPR transform each frame costs more than the 1450
    path fills it replaces. This is recorded as a `MEASURED DEAD END` comment
    in `lattice.tsx` so nobody re-attempts it
  - **The CSS half of the motion system was entirely hand-copied.** 14 sites
    across 9 files wrote `duration-[240ms] ease-[cubic-bezier(0.25,1,0.5,1)]`
    literally, and 29 more elements silently used Tailwind's *default*
    `cubic-bezier(.4,0,.2,1)` at 150ms — a curve in neither `globals.css` nor
    `motion.ts`. Fixed at the root by overriding
    `--default-transition-duration` / `--default-transition-timing-function`
    in `@theme`, so a bare `transition-*` is on-system by default. Verified:
    **0 elements** on the old default curve; hover measures 0.24s outQuart,
    header state 0.42s inOutQuart
  - **`maskUp` is now transform-only (no opacity).** The line already sits in
    an `overflow-clip` wrapper, so the clip *is* the reveal; the extra fade
    made the signature a mask/fade hybrid — the "fade-up" DESIGN.md §1 rules
    out. Measured emergence of the h1's first line: 10% at 215ms, 50% at
    281ms, fully seated at 479ms, at **opacity 1 throughout**
  - **Route transitions** — React `<ViewTransition>` behind
    `experimental.viewTransition: true`, mounted as `RouteTransition` inside
    `<main>` wrapping only `{children}`. Treatment is a *withdraw / seat*
    exchange: old page 120ms opacity+`translateY(-6px)` on inOutQuart, new
    page 420ms outExpo `translateY(12px)`→0 after a 120ms delay. Transform and
    opacity only — deliberately **no blur**, though Next's own docs example
    uses `filter: blur()`. Verified in-flight: `startViewTransition` called
    once per nav, pseudo-element animations measured at exactly 120ms/420ms+120
  - **Also fixed:** `led-pulse` animated `box-shadow` (a paint property, infinite
    loop) **and hardcoded `--signal-glow`, so amber LEDs pulsed green** — now a
    transform+opacity ring that inherits its tone (`led-ring`); permanent
    `will-change-transform` on every headline line removed (motion manages it
    itself); nav curtain uses `transition.curtain` instead of a hand-written
    `0.62s`; `AnimatePresence` child given a stable `key`; `RuleDraw` now uses
    the previously-dead `ruleDraw` variant; sonner's off-token motion
    (including an animated `height`, banned by AGENTS.md) pulled onto the house
    tokens; **print CSS finally got the `[data-reveal]` override** deferred
    since Sprint 3
  - **Tailwind was scanning `.claude/**`.** Prose containing the string
    `ease-in` in a skill markdown file was shipping an `.ease-in` utility and
    its unsanctioned curve. Scoped detection with
    `@import "tailwindcss" source(none); @source "../";` — verified `.ease-in`
    is gone from the production CSS
  - **Verified by running:** `tsc` + `lint` + `build` clean, all 26 routes
    still prerendered static. 8 routes × 3 breakpoints × 2 themes: no
    horizontal overflow, correct theme, **zero console errors/warnings** (the
    only console output is the browser's own HTTP 404 for the deliberately
    missing route). Reduced motion, no scrolling: **0 hidden `[data-reveal]`
    on all 8 routes**; LED halo `display:none`, core dot solid. CLS **0.0000**
    everywhere
  - **NOT fixed — LCP is unchanged.** The audit flagged reveals delaying LCP by
    520–660ms. Removing the `delay` from the four LCP elements and making
    `maskUp` transform-only did **not** move it: median-of-5 is now 708 / 636 /
    664 / 624ms on `/` `/work` `/about` `/work/rentals-ms` against the audit's
    752 / 608 / 660 / 624 — within noise. The binding constraint is hydration
    (~600ms), not the 200ms delay. A real fix means not gating above-the-fold
    content on JS at all (a CSS-driven entrance); deliberately not attempted
    late in this sprint. **Carry to Sprint 6**
- **Done (Sprint 4) — Metadata, OG images, SEO, 404:**
  - **Per-route metadata:** `/work`, `/work/[slug]`, `/about`, `/services`,
    `/contact`, `/resume` each got full `openGraph`/`twitter` objects added to
    their existing `title`/`description`/`alternates.canonical` (root defaults
    stayed in `layout.tsx`, untouched). **Load-bearing gotcha:** Next.js merges
    metadata *shallowly per key* between a layout and a page — a child's
    `openGraph` object **replaces** the root's wholesale rather than deep-merging,
    so every child repeats `siteName`/`locale`/`type` or `og:site_name` silently
    disappears on that route. Confirmed via `curl` that all 7 routes keep it.
    `/about` uses `og:type: "profile"`; the rest use `"website"`;
    `/work/[slug]` uses `"article"`
  - **7 dynamic OG images** (`opengraph-image.tsx` — home, `/work`, `/work/[slug]`
    ×4 via `generateStaticParams`, `/about`, `/services`, `/contact`, `/resume`),
    built from a shared `src/app/_og/{theme,fonts,card}.tsx` (implementation
    plumbing, not a `DESIGN.md` primitive — Satori can't render the site's real
    components). Dark theme chosen for every card regardless of the site's
    active theme — social platforms ignore `prefers-color-scheme`, so one
    consistent look is correct
  - **Satori (the renderer behind `next/og`) understands neither `oklch()` nor
    `next/font`.** `_og/theme.ts` hand-resolves the dark-theme tokens to sRGB hex,
    each with a comment naming its exact `globals.css` source token, so a future
    token edit is traceable. `_og/fonts.ts` fetches Geist/Geist Mono/Instrument
    Serif from the Google Fonts API as legacy **woff** (not woff2 — sent via an
    old-browser User-Agent string), memoised once per server process
  - **Two real Satori bugs found and fixed during verification, not just
    polish:** (1) the `/about` card's footer meta row overflowed the 1200px
    canvas on a long value — fixed with `flexWrap` instead of a fixed no-wrap
    row; (2) an inline accent `<span>` inside a *wrapping* paragraph detached and
    floated to the wrong position instead of reflowing with the text — Satori
    doesn't merge a text/element/text run back into one paragraph once it needs
    to wrap. Fixed by restricting the accent treatment to single-line headings
    only (documented in `_og/card.tsx`)
  - **JSON-LD** (`src/components/json-ld.tsx`): `Person`+`WebSite` via one
    `@graph`, rendered once in `layout.tsx` (site-wide, every page). `CreativeWork`
    per case study, rendered in `work/[slug]/page.tsx`. Every field traces to
    `src/content/*` — `sameAs` filtered to `http` URLs only (so `tel:`/`mailto:`
    socials are correctly excluded), no `award`/`rating`/`worksFor` invented
  - `sitemap.ts` (10 URLs: 6 static + 4 project slugs, one `BUILD_TIME` module
    constant — no invented dates), `robots.ts` (allow all, points at the
    sitemap), `manifest.ts` (name/short_name/theme colours from `site.ts`;
    icons only reference the existing `favicon.ico` — **no dedicated 192/512 PNG
    app icon exists**, flagged rather than fabricated)
  - `not-found.tsx` — composes the same primitives as every other page
    (`Reveal`, `RevealLines`, `StatusLed`, `ActionLink`, `shell`), a real
    sentence instead of the framework default, `robots: {index:false}`, links
    back to `/` and `/work`
  - **Verified by running:** `tsc` + `lint` + `build` clean; all 26 routes
    prerendered static, including all 7 OG image routes and both dynamic
    segments. All 7 OG images verified as **actual rendered PNG bytes** —
    downloaded via `curl` and visually inspected directly (this needs no
    browser: `next/og` rasterizes via Satori independently of one). All 7
    non-image routes' `og:*`/`twitter:*` meta tags confirmed distinct and
    correctly sourced via `curl`; `sitemap.xml`/`robots.txt` confirmed parseable;
    JSON-LD on `/` and `/work/rentals-ms` confirmed present and valid
    (`JSON.parse` succeeds) with every field traced to content. The 404 route
    confirmed via `curl`: HTTP 404, single `h1`, correct copy, both links,
    `noindex`
  - **NOT verified — the shared Playwright MCP browser was locked by other
    concurrently-running Claude sessions for the entire task**, both for the
    dispatched agent and for my own re-verification pass afterward (repeated
    retries, session-long, never freed up — this is a more severe recurrence of
    gotcha #7 below). The 404 page's actual rendered layout at 375/768/1440 in
    both themes, and a live console-clean check, could not be produced.
    Mitigating: `not-found.tsx` composes exactly the same primitives already
    verified responsive on `/about`/`/contact`/`/work` in Sprints 1–3, and no
    new client-side logic was added. **Recommend a quick Playwright pass on
    `/not-found` once the browser is free**, before treating this as fully closed
  - **Minor, not a bug in our files:** the 404 page ships two
    `<meta name="robots">` tags — Next's own internal `_not-found` boundary
    emits a default (`noindex, nofollow`) alongside our explicit one
    (`noindex`). Both say noindex, no conflicting signal
- **Done (Sprint 3) — Contact + Résumé:**
  - `/contact` — hero → `ContactForm` (7-col) + direct channels from `socials` and
    a résumé cross-link (4-col margin). Fields: name, email, subject/company,
    message, plus an off-screen honeypot (`tabIndex=-1`, `aria-hidden`, out of
    tab order)
  - **Wiring:** the `<form>`'s `action` is bound directly to `submitContact` via
    `useActionState` (native progressive-enhancement submission — works without
    JS), while `react-hook-form` + `zodResolver` layer instant client-side
    feedback on top (`mode: "onTouched"`). Server-returned `fieldErrors` are
    merged back into the same RHF error state via `setError`, so there is one
    rendering path for errors regardless of origin. `useFormStatus` (in a
    dedicated `SubmitButton` child) drives the pending state
  - **The honesty requirement, done right:** no email provider is configured,
    and `actions.ts` never fakes a "sent" state. A valid submission is
    server-logged (`console.info`, visible via `pm2 logs portfolio-dev`) and
    returns a `mailto:` link prebuilt from the submitted values — verified the
    query string uses `encodeURIComponent` (not `URLSearchParams`, which would
    have encoded spaces as literal `+`, breaking real mail clients)
  - Rate limiting: in-memory, per-IP, 4 attempts/60s window — a courtesy guard
    only, **not** durable across serverless invocations. Honeypot: filled field
    → generic rejection, reason never revealed to the client
  - `/resume` — full CV as a page: masthead (name, role, contact, headline,
    focus tags) → Profile → Experience (every bullet, every role) → Projects →
    Education & Languages → Skills. All from `src/content/*`. `Download PDF`
    and `Print` controls carry `data-print-hide`
  - **Judgement call, reviewed and accepted:** `/resume` deliberately does
    **not** use `Section`/`Reveal`/`RevealLines` — those gate content behind
    `opacity: 0` until scroll, and there was no `@media print` override to force
    it visible (only the reduced-motion one). Printing immediately on load
    would otherwise leave everything below the fold blank. Confirmed myself via
    `page.emulateMedia({ media: 'print' })`: the résumé renders **complete in
    one pass**, no scrolling required. Static markup reuses the exact same
    tokens/type-scale/hairlines as the rest of the site, so it doesn't read as
    a different, unstyled page. **Not fixed at the token level this sprint** —
    a two-line `@media print { [data-reveal] { opacity: 1 !important; ... } }`
    addition to `globals.css` (mirroring the existing reduced-motion rule)
    would let a future page reuse `Reveal` and still print correctly, but
    nothing in the site needs that yet, so it's deferred rather than added
    speculatively
  - The source CV (`Mouhannad Alkhodor 2026.pdf`, repo root) was moved to
    `public/mouhannad-alkhodor-cv.pdf` and is linked with `download` — verified
    the route serves it (`200`, `application/pdf`, 65935 bytes, byte-identical)
  - **Minor UX nuance found in review, not a blocker:** after a full submit
    populates all four field errors via server `setError`, correcting a field's
    value doesn't clear its error until that field is blurred — `react-hook-form`'s
    `mode: "onTouched"` only revalidates on change *after* a field's first blur,
    and a manually-`setError`'d field was never blurred by the user yet. Normal
    tab-through-the-form usage self-corrects this; it only surfaces if you edit
    a field and immediately re-submit without leaving it. Not reworked — low
    severity, standard RHF semantics, would cost a `mode: "onChange"` switch if
    ever prioritized
  - **Verified by running:** `tsc` + `lint` + `build` clean, both routes
    prerendered static. Both routes at 375/768/1440 × light/dark: no horizontal
    overflow, console clean. All three `/contact` form states driven for real
    (empty → 4 errors + summary + `aria-invalid`/`aria-describedby`; invalid
    email → inline client error; valid → honest success banner, working
    `mailto:` link, sonner toast, form reset). Landing `/` now shows **zero**
    `_rsc` console 404s for `/contact`/`/resume` (was two on every route since
    Sprint 1). `gitnexus_detect_changes` (scope `all`): risk **low**, 0 affected
    processes — the only changed symbols it tracks are pre-existing uncommitted
    edits to `AGENTS.md`/`CLAUDE.md`/`layout.tsx`/`page.tsx` from before this
    sprint, not anything Sprint 3 touched (`globals.css` confirmed untouched by
    file timestamp)
  - **NOT independently re-verified this sprint:** rate-limit and honeypot
    rejection paths (trusted the agent's `pm2 logs` evidence + code read —
    logic is simple and correct: a `Map<string, number[]>` keyed by IP,
    generic rejection message either way), and full keyboard-only tab
    traversal (trusted code read: real `<label>`s, `tabIndex={-1}` on the
    honeypot, `focus-visible:border-signal` on every control — not re-driven
    by hand)
- **Done (Sprint 2) — About + Services:**
  - `/about` — hero (editorial h1 + lead + Role/Location/Availability spec column)
    → Profile (`bio.long`, all four paragraphs, `max-w-prose`, Focus in the right
    margin) → Skill Matrix → Experience (`ExperienceList compact={false}`, every
    CV bullet) → a closing headingless Education + Languages spec band.
    Asymmetry is varied per band (8+4 · 7+4 · 3+9 · 4+8 · 6+4) rather than one
    repeated ratio
  - `/services` — hero → `CapabilityList detailed` → headingless contact band.
    **The payoff:** every capability's `evidence` slug resolves to a real link —
    `capability-evidence.ts` maps an employment slug to `/about#<slug>` and a
    project slug to `/work/<slug>`, so claims point at proof instead of asserting.
    8 links, 0 unresolved. Unresolvable slugs are dropped *and* reported, never
    rendered dead
  - **New components, both justified:** `SkillsMatrix` (nothing rendered
    `skillGroups`; built as ruled data-sheet rows, not a tag cloud) and
    `capability-evidence.ts` (pure content lookup — kept out of the shared client
    component, which now only renders what it is given)
  - **`ExperienceList` anchors are an orchestrator-owned seam.** Each role
    carries `id={job.slug}` + `scroll-mt-28` so /services can deep-link the exact
    role that proves a capability. Don't remove them — /services depends on them
  - **`CapabilityList` was extended additively only** — an optional `evidence`
    prop, default off. Home page proven byte-identical: 0 links in cards, 0
    deliverable lists, first card still renders `summary` not `detail`
  - **Three rework rounds, all orchestrator-caught, none self-reported:** the h1
    retyped `profile.role` instead of deriving it; "Six groups" hardcoded
    `skillGroups.length`; and the h1 wrapped at every breakpoint, splitting
    "Senior Full-" / "Stack Engineer" and collapsing two visual lines into one
    mask wrapper. The h1 is now editorial copy (`"The long" / "version."`) that
    holds one line per entry at 375/768/1440, with `profile.role` moved to the
    spec column
  - **Verified by running, in a clean production build:** `tsc` + `lint` +
    `build` clean, both routes prerendered static. At 375/768/1440 × light/dark:
    no horizontal overflow, exactly one `h1` per page, no heading skips, exactly
    two Instrument Serif uses per page, 0 missing focus rings across every tab
    stop, 0 of 34 (`/about`) and 0 of 14 (`/services`) `[data-reveal]` hidden at
    true scroll-bottom, and 0 hidden under `prefers-reduced-motion: reduce` with
    no scrolling at all. All three `/about#<role>` anchors land clear of the
    sticky header. The "Motion dev-mode notice" seen in dev does **not** occur in
    a production build
- **Done (Sprint 1) — Work section:**
  - `/work` — full four-project ledger. Server Component; the domain filter is
    client state in `WorkFilter` (**not** `searchParams`, which would opt the
    route out of static rendering). All chips are `outline size="sm"` with the
    active one tinted `border-signal bg-signal-soft text-signal`, so the box is
    identical in every state and the row never reflows
  - `/work/[slug]` ×4 — `generateStaticParams` + async `generateMetadata`
    (awaits the `params` Promise), `notFound()` on an unknown slug. Structure:
    hero (name / tagline / index-domain-year-stack spec column) → Problem →
    Approach (numbered) → Outcome → prev/next via `projectNeighbours()`
  - **Signature move:** `ScrollProgress` — a scroll-linked hairline pinned top,
    `scaleX` only, no spring, `aria-hidden`, `z-[55]` (between the `z-50` header
    and the `z-60` nav curtain)
  - `ApproachSteps` — semantic `<ol>` with signal mono numerals. A new component
    because `RevealGroup` injects a `motion.div` that would be invalid between
    `<ol>` and `<li>`
  - `WorkList`, `ui/*`, `lib/*`, `content/*`, `globals.css` all untouched —
    verified by timestamp, not by claim. `metrics: []` renders nothing; no
    number, client or logo was invented
  - **Verified by running:** `tsc --noEmit` + `lint` + `build` clean, all 4 slugs
    prerendered SSG. Browser at 375 / 768 / 1440 in both themes: no horizontal
    overflow, zero console errors/warnings across all 6 routes, logical tab order
    with a 2px signal focus ring on every control, and reduced motion leaving
    0 of 16 `[data-reveal]` elements hidden. Unknown slug → 404
- **Done (Sprint 0):**
  - Scaffolded with `create-next-app` (Next 16.2.12, TS, Tailwind v4, src/, App Router)
  - Dependency stack installed
  - Design system: OKLCH tokens both themes, closed type scale, motion tokens,
    `shell`/`meta`/`blueprint` utilities, print CSS
  - Motion primitives: RevealLines, Reveal, RevealGroup, RuleDraw, Marquee,
    ScrambleText, Magnetic, Lattice (pointer-reactive canvas), SmoothScroll (Lenis)
  - UI kit: Section, SectionTitle, Accent, ActionLink/Button (3 variants), StatusLed, Tag
  - Content layer transcribed from the CV (profile, experience, projects, skills, site)
  - Shell: root layout with metadata + viewport, header (scramble nav, mobile
    curtain overlay, theme toggle), footer, Beirut clock, skip link
  - **Home page** — hero + work ledger + capabilities + experience. This is the
    reference implementation; new pages must match its bar
  - Four docs (CLAUDE.md, AGENTS.md, docs/CONTEXT.md, docs/DESIGN.md) + docs/SPRINTS.md
  - 9 project-local design skills, 6 project-local agents, settings.json, .mcp.json
  - **Verified:** `tsc --noEmit` clean, `npm run build` passes, home page rendered
    in Chromium at 1440 in both themes, console clean
- **In progress:** nothing
- **Blocked / next:**
  - **DEPLOY — the only remaining Sprint 6 item. DELIBERATELY DEFERRED by
    Mouhannad on 2026-07-28**, when asked directly at the end of Sprint 6: leave
    the runbook, touch neither git nor Vercel, and hold off on choosing a site
    URL. So this is a *decision already taken*, not an oversight — don't re-open
    it unprompted. Nothing was committed, no remote was created, nothing was
    pushed, and `src/content/site.ts` still carries the placeholder domain.
    Full runbook in `docs/DEPLOY.md`. What will need deciding whenever it
    resumes, in order:
    1. **Nothing is committed.** `git log` is one `create-next-app` commit and
       `git status` has 27+ entries — Sprints 0–6, the entire site, are
       uncommitted. **No remote is configured.** Nothing was committed or pushed
       this sprint; that is the user's call.
    2. **`NEXT_PUBLIC_SITE_URL` is a BUILD-TIME variable.** `site.url` feeds
       `metadataBase`, and all 26 routes are prerendered, so it is inlined at
       build. Setting it in the Vercel dashboard afterwards does nothing without
       a **redeploy**. Verified against the current build: canonical, `og:url`,
       `og:image`, `sitemap.xml` and `robots.txt` all have the placeholder
       `https://mouhannad.dev` baked in
    3. Route transitions must be **re-verified on the deployed build** — they
       work only because of the exact Next version resolved at build time
       (gotcha 17). Versions are pinned exactly and `package-lock.json` is
       committed; **keep them pinned**
    4. OG cards need a real-crawler scrape once the final domain is live
  - **A real assistive-technology pass is still outstanding.** axe-core is clean
    across 38 runs, but automated rules are not a screen reader
  - **Waiting on Mouhannad:** surname casing, public email, **the real domain**
    (blocks a correct deploy), and any real project metrics
  - **GitNexus index re-analyzed after Sprint 6** (`gitnexus analyze --force`):
    571 nodes / 920 edges / 14 clusters / 14 flows (was 414/642/12/2)

### Environment gotchas found in Sprint 1 (they will cost you again)

1. **This headless Chromium has OS-level reduced motion ON by default.** Every
   reveal therefore resolves instantly via the `[data-reveal] { … !important }`
   rule, so animations look "fine" while never actually running. Call
   `page.emulateMedia({ reducedMotion: 'no-preference' })` before judging motion.
2. **`fullPage: true` screenshots are worthless on this site.** They capture a
   scroll-reveal page in its pre-reveal state — the ledger photographs as a blank
   band. Scroll to the section, wait, then capture the **viewport**.
3. **GitNexus `impact` returns 0 upstream for React components here.** JSX usage
   isn't recorded as a graph edge, so `WorkList` and `ScrollProgress` both report
   `LOW / 0 callers` while being rendered by real pages. Confirm a component's
   consumers by reading imports; don't trust the verdict.
4. **`gitnexus analyze` says "Already up to date" when there are no new commits**,
   even after files change. Use `gitnexus analyze --force`.

### Environment gotchas found in Sprint 2 (all cost real time)

5. **Lenis eats scripted scroll, so reveals never fire.** A loop of
   `window.scrollTo` in `page.evaluate` lurches past sections without them
   crossing the `amount: 0.35` viewport threshold — a sweep done that way
   reported *15 of 34* `[data-reveal]` still hidden and would have produced
   half-revealed screenshots. Driving real `page.mouse.wheel` input to the true
   bottom gives **0 of 34**. Verify motion with wheel input, never scripted
   scrollTo. Sibling of gotcha 1 — both make motion "verification" a lie.
6. **…but Lenis momentum overshoots after the last wheel tick**, by ~400px, so
   you cannot frame a screenshot with wheel input alone. Correct order: wheel to
   the bottom to *fire* the reveals (they're `once: true`, so they stay
   resolved), then one precise `window.scrollTo` to *frame* the shot.
7. **Concurrently-dispatched agents share ONE Playwright browser**, and the
   "current tab" pointer is mutable — both Sprint 2 agents had navigations
   hijacked mid-sequence by the other, and one screenshotted the *other agent's*
   page. It silently produces false evidence. Either serialise browser work, or
   have each agent resolve its own page atomically inside a single call:
   `page.context().pages().find(p => p.url().includes('<its port>'))`.
8. **Next locks one `next dev` per project directory, not per port.** A second
   parallel agent's `npm run dev -- --port 3113` exits immediately with
   "Another next dev server is already running" and little other signal. For
   parallel verification use `next build && next start -p <port>` instead.
9. **JSX drops the space between `{expr}` and text on the following line.**
   `{pad(n)}\n  roles & systems` renders as `04roles`. Standard JSX whitespace
   semantics (leading whitespace on a line is stripped) — *not* SWC- or
   Turbopack-specific, despite appearances. Keep the expression and its trailing
   text on one line, or use an explicit `{" "}`.

### Environment gotchas found in Sprint 4

10. **Next.js metadata merging is shallow per key, not deep, across a layout →
    page boundary.** Declaring `openGraph: { title, description }` on a page
    does not layer onto the root's `openGraph` — it replaces the whole object,
    so `siteName`/`locale`/`type` vanish from `og:*` tags on that route unless
    every child repeats them. Caught by `curl`-diffing `og:site_name` across
    routes, not by the type system (this is intentional Next.js behaviour, not
    a bug).
11. **Satori (`next/og`'s renderer) understands neither `oklch()` nor
    `next/font`.** Every colour in `globals.css` had to be hand-resolved to
    sRGB hex (CSS Color 4 pipeline, same math a browser's
    `getComputedStyle` would do) and fonts had to be fetched from the raw
    Google Fonts API as legacy **woff** — not woff2 — by sending an old-browser
    User-Agent string. It also doesn't reflow a text/element/text run inside a
    *wrapping* paragraph: an inline accent `<span>` there detaches and
    mis-positions instead of wrapping with the surrounding text, so an accent
    treatment is only safe on guaranteed-single-line headings.
12. **Gotcha #7 (shared Playwright browser across concurrent agents) can persist
    for an entire session, not just a moment.** In Sprint 4 the browser stayed
    locked by other running Claude sessions through the whole task, for both the
    dispatched agent and the orchestrator's own re-verification — every retry
    failed the same way. When this happens, don't sleep-loop retrying: substitute
    non-browser evidence where the target allows it (`next/og` images can be
    curled and inspected as PNG bytes directly, HTML/meta/JSON-LD can be curled
    and parsed), and explicitly label whatever genuinely needs a rendered
    viewport (responsive layout, live console) as UNVERIFIED rather than
    inferring it from adjacent evidence.

### Environment gotchas found in Sprint 5

13. **`pkill -f "next start -p 3112"` kills its own shell.** `pkill -f` matches
    the full command line, and the bash invocation *contains that literal
    string* — so it SIGTERMs itself and every chained step after it silently
    never runs (exit 144). This burned a rebuild: the build looked like it
    finished, the server kept serving a stale bundle, and the "verification"
    that followed measured the OLD code. Kill by port instead
    (`ss -ltnp | grep ':3112' | grep -oP 'pid=\K[0-9]+'`), and **always confirm
    a rebuild landed** by curling for a known-changed string before trusting a
    measurement.
14. **Tailwind v4 has an `--ease-*` namespace but NO `--duration-*` namespace.**
    `ease-out-expo` is a real generated utility; `duration-fast` silently does
    not exist. Write a duration as `duration-(--duration-fast)`. Separately,
    `tailwind-merge`'s `ease` group resolves through a *theme getter*, so a
    custom curve must be registered in `src/lib/utils.ts` or `cn()` treats it
    as unknown, keeps both conflicting classes, and lets stylesheet order
    decide the winner. Same family as trap #1 above.
15. **`--default-transition-duration` / `--default-transition-timing-function`
    are the high-leverage fix for off-system CSS transitions.** Overriding them
    in `@theme` puts every bare `transition-*` on the house curve at once,
    rather than patching dozens of call sites — which is exactly how they
    drifted apart in the first place.
16. **Tailwind's automatic source detection scanned `.claude/**`.** Prose in a
    skill markdown file containing the string `ease-in` was enough to emit an
    `.ease-in` utility and its unsanctioned curve into production CSS. Scope
    it: `@import "tailwindcss" source(none); @source "../";`
17. **React's `ViewTransition` type-checks against stable `react@19.2.4` but is
    `undefined` at runtime there** — it only exists in the canary React that
    Next bundles, which is what App Router code resolves to. `tsc` passing
    proves nothing; verify in a browser. Two more silent failures: wrapping
    `{children}` **without a `key`** does nothing at all (the boundary never
    unmounts, so `startViewTransition` is never called — no error, no warning),
    and a `view-transition-name` must be globally unique, so the docs' bare
    `header` recipe aborts the whole transition here (five `<header>` elements
    match).
18. **Fewer canvas draw calls is not automatically faster.** Caching the resting
    lattice to an offscreen bitmap and blitting it — ~60 arcs per frame instead
    of ~1450 — measured *worse* (4× CPU: 0 → 36 long tasks), because rescaling a
    2880×2144 bitmap through the DPR transform every frame costs more than the
    path fills it replaced. What actually worked was not painting when nothing
    changed. Measure the optimisation; don't reason about it.

### Environment gotchas found in Sprint 6

19. **Audit the BUILT stylesheet, not the source.** `rounded-[--radius-card]` is
    Tailwind **v3** syntax; v4 emits the value literally, producing
    `border-radius: --radius-card` — invalid CSS the browser silently drops. The
    class generates, the sheet validates, `tsc`/`lint`/`build` all pass, and the
    JSX reads correctly. One grep over the built CSS finds the entire family at
    once: `grep -oE '[a-z-]+:--[a-z-]+' .next/static/chunks/*.css`. Any hit is a
    declaration being thrown away. Run it after any Tailwind major, and whenever
    a token "isn't applying" for no visible reason. Same silent-failure family as
    traps #1 and #14.
20. **Setting `data-theme` after load races next-themes, and the ratios coincide
    across themes, so the false pass is invisible.** A first contrast sweep
    measured the **dark** tokens twice while reporting one run as "light" — and
    because `ink-faint` is tuned to ~5:1 in *both* themes, the numbers looked
    entirely plausible. Seed the theme with `addInitScript` **before** navigation
    so next-themes boots into it, and then **assert** it per measurement
    (`data-theme` plus a sampled paper RGB) rather than assuming the write took.
    Sibling of gotcha 1: the measurement harness lies more often than the site.
21. **The house default transition now animates `outline-color`, so focus-ring
    colour assertions must wait ~240ms.** `transition-colors` includes
    `outline-color`, and since Sprint 5 a bare `transition-*` runs at
    `--duration-fast`. Reading `getComputedStyle(el).outlineColor` immediately
    after focus catches it mid-flight at its initial value — `currentColor` — so
    a correct signal-coloured ring reads as an ink-coloured one. This looked
    exactly like a real bug for several rounds. Also: `el.focus()` does **not**
    reliably match `:focus-visible` on every element type — drive real `Tab`
    presses, and read the style **before** moving focus elsewhere.
22. **A carried-forward performance number can be an artefact of machine load.**
    Sprint 5's "36 long tasks at 6× CPU" did not reproduce at all under matched
    conditions (same DPR 2, same 6.11-megapixel buffer, same ~1419 nodes, same
    continuous input) with the *identical* untouched `lattice.tsx` — 0 long tasks
    at 1×/2×/4×/6×/8×/10×. Sprints 2 and 4 both documented other Claude sessions
    saturating this machine. Before optimising a carried-in regression, **re-measure
    the baseline first**: you cannot demonstrate an improvement against zero, and
    gotcha 18 already forbids reasoning about canvas cost instead of measuring it.
