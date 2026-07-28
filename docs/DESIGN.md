# DESIGN.md — the design contract

> **Binding.** Every agent that writes UI in this repo reads this file first.
> The home page (`src/app/page.tsx` + `src/components/sections/hero-index.tsx`)
> is the reference implementation. Match its density, rhythm and restraint.

---

## 1. The thesis

Mouhannad's work is **enterprise systems that make complex information legible
and controllable** — correspondence tracking, secure document management with
RBAC, BI dashboards. The site's design argues that case rather than decorating
around it.

**Direction: "Blueprint / Instrument."** The page should read like a beautifully
engineered instrument panel or a technical spec sheet — precise, ruled,
information-dense, quietly confident. Not a gradient template.

What this rules out, permanently:

| Banned | Why |
| --- | --- |
| Purple/blue gradient hero washes | The single most templated look on the web |
| Glassmorphism, neumorphism | Decoration with no argument behind it |
| Pill-shaped buttons, `rounded-full` on containers | Off-brand; this is an instrument, radii are 2–8px |
| Fade-up-on-scroll as the only reveal | Everyone's default. Our signature is a **mask sweep** |
| Bouncy springs on layout | Reads playful. Motion here is mechanical |
| Emoji as iconography | Use `lucide-react` |
| Drop shadows for elevation | Elevation is expressed with **hairlines and paper tone** |
| Stock photos, generic 3D blobs, AI illustration | No filler imagery. Type and rules carry the page |
| More than one accent hue | One signal colour. Amber is *state only* |

---

## 2. Colour — OKLCH only

All colour lives in `src/app/globals.css` as **semantic tokens**. Components
reference the semantic name, never a raw value.

```
paper / paper-raised / paper-sunken   surfaces
ink / ink-muted / ink-faint           text, three levels only
rule / rule-strong / grid-line        hairlines and lattice
signal / signal-ink / signal-soft     THE accent (one)
amber / amber-soft                    state only: archived, warning
```

**Rules**

1. Never write a hex, `rgb()`, or a Tailwind palette colour (`text-zinc-400`,
   `bg-slate-900`) in a component. If you need a colour that isn't a token,
   the answer is almost always that you don't — pick the nearest token.
2. Adding a token means editing **three** places: `globals.css` `:root`,
   `globals.css` `[data-theme="dark"]`, and the `COLORS` array in
   `src/lib/utils.ts`. Skipping the third silently breaks `cn()` — see §7.
3. Text contrast: body text must be ≥ 4.5:1 against its surface, large display
   ≥ 3:1. `ink-faint` is for **mono metadata only**, never running prose.
4. Both themes are first-class. Every screen is verified in light **and** dark
   before it is called done.

---

## 3. Type

Three faces, each with exactly one job:

| Face | Token | Job |
| --- | --- | --- |
| Geist Sans | `font-sans` | Everything structural: headings, body, UI |
| Geist Mono | `font-mono` | Metadata, labels, numerals, section indices |
| Instrument Serif *italic* | `font-display` | **Emphasis only.** One or two words per page |

The serif italic is the site's signature contrast. It is powerful because it is
rare — if it appears more than twice on a page it stops working.

**The scale is closed.** Use these role names; never write `text-[42px]` or
`text-4xl`:

```
mono-xs  label  body-sm  body  body-lg  lead  h3  h2  h1  mega
```

`label` is what `meta` uses (uppercase, 0.14em tracking) — the mono eyebrow that
appears above every section.

---

## 4. Space & grid

- **4px baseline.** Tailwind's default scale is already 4px-based; use it.
  `p-6` (24px) yes, `p-[27px]` no.
- **12-column grid** at `md:` and up via `md:grid-cols-12`. Content sits in
  named column spans, and asymmetry is deliberate — text in `col-span-6/7`,
  metadata pushed to `col-span-3/4` in the right margin.
- **`shell`** utility is the only page container. It handles max-width and the
  responsive inline padding. Don't re-derive it.
- **Hairlines, not shadows.** Sections are separated by `border-rule`. A card is
  a bordered cell, not a floating panel.

Vertical rhythm between major sections: `pt-24 md:pt-36`. Keep it consistent so
the whole site scrolls at one cadence.

---

## 5. Motion

All curves and durations live in `src/lib/motion.ts` and mirror the CSS
`--ease-*` / `--duration-*` tokens. **Import them. Never hand-write a bezier.**

```
outExpo    [0.16, 1, 0.3, 1]     entrances, reveals — arrives fast, settles clean
outQuart   [0.25, 1, 0.5, 1]     hover, small transforms
inOutQuart [0.76, 0, 0.24, 1]    symmetric state change
inOutCirc  [0.85, 0, 0.15, 1]    full-screen curtains (nav overlay)
```

Durations: `instant 120ms · fast 240ms · base 420ms · slow 720ms · reveal 1000ms`.

### The signature move

Headlines are revealed by a **mask sweep**, not a fade. Each line sits in an
`overflow-clip` wrapper and slides up from beneath it. Use `RevealLines`; pass
one array entry per visual line (a single wrapper around wrapping text clips
descenders).

### Springs

Exactly one component uses a spring: `Magnetic`, because physical attraction is
the metaphor. Keep `strength ≤ 0.35`. Nothing else springs.

### Reduced motion is a path, not a downgrade

`prefers-reduced-motion: reduce` must land the user on a **complete, correct**
page — reveals resolve to their end state, decoration stops. Never leave content
hidden because the animation that would have shown it was skipped. Every motion
primitive already handles this via `useReducedMotion()` and the
`[data-reveal]` rule in `globals.css`; if you write a new one, handle it too.

---

## 6. The primitives — compose, don't reinvent

Before writing a component, check whether one of these already does it.

**Motion** (`src/components/motion/`)
| Component | Use |
| --- | --- |
| `RevealLines` | Masked line-by-line headline reveal (**the** headline treatment) |
| `Reveal` | Restrained block entrance for cards, paragraphs |
| `RevealGroup` | Stagger container; children use `variants={blockIn}` |
| `RuleDraw` | Hairline that draws itself into view |
| `Marquee` | CSS-driven infinite strip, zero main-thread cost |
| `ScrambleText` | Terminal decode on hover; a11y-safe, width-reserved |
| `Magnetic` | Low-amplitude cursor attraction (CTAs only) |
| `Lattice` | Pointer-reactive dot field — the hero's decorative surface |
| `SmoothScroll` | Lenis, mounted once in the root layout |

**UI** (`src/components/ui/`)
| Component | Use |
| --- | --- |
| `Section` | Wrapper: mono index numeral + label + self-drawing rule |
| `SectionTitle` | The display headline inside a section |
| `Accent` | Instrument Serif italic emphasis |
| `ActionLink` / `ActionButton` | **Three** action treatments: `signal`, `outline`, `bare`. Do not invent a fourth |
| `StatusLed` | Pulsing live-status dot |
| `Tag` | Square metadata chip for stack items |

**Sections** (`src/components/sections/`) — `HeroIndex`, `WorkList`,
`CapabilityList`, `ExperienceList`.

---

## 7. Three traps that already cost us

**`cn()` is not stock `twMerge`.** tailwind-merge can't read a Tailwind v4
`@theme` block, so it classified `text-h2` as a *colour* and let `text-ink`
delete it — every heading silently rendered at 16px. `src/lib/utils.ts`
registers the custom scales. **Add new `--text-*` / `--color-*` tokens to the
arrays in that file or they will be stripped.**

**Element arrays crossing the server→client boundary need keys.** Passing
`lines={[<>a</>, <>b</>]}` from a server component into a client component
triggers React's key warning. Use `<Fragment key="…">`.

**Never branch rendered output on `useReducedMotion()`.** The server can't read a
media query, so it always renders the non-reduced markup. A client that branches
`initial`, `style` or `className` on the preference produces a hydration mismatch
React refuses to patch — risking content stuck at `opacity: 0` for exactly the
users who need it most.

Instead: render unconditionally, tag the element `data-reveal`, and let the
reduced-motion rule in `globals.css` override it —

```css
@media (prefers-reduced-motion: reduce) {
  [data-reveal] { opacity: 1 !important; transform: none !important; }
}
```

An `!important` author rule beats a normal inline declaration, so motion's inline
styles lose and the content is visible. `useReducedMotion()` is still fine inside
**event handlers and `transition` props** — those don't affect SSR markup.

---

## 8. Definition of done — no exceptions

A screen is done when **all** of these are true and you have shown the evidence:

- [ ] `npx tsc --noEmit` clean and `npm run build` passes
- [ ] Rendered in a real browser at **375 / 768 / 1440**, no horizontal scroll
- [ ] Verified in **both** light and dark
- [ ] Browser console has **zero** errors and zero React warnings
- [ ] Keyboard: every interactive element reachable, visible focus ring, logical order
- [ ] `prefers-reduced-motion: reduce` shows complete content
- [ ] All copy comes from `src/content/*` — no facts hardcoded in components
- [ ] No banned pattern from §1; no colour outside §2; no font size outside §3

"It compiles" is not done. Screenshots or it didn't happen.
