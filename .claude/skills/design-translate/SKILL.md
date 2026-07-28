---
name: design-translate
description: Turn a visual reference — screenshot, Figma frame, dribbble shot, or a live site — into code that fits THIS design system rather than copying the source's theme. Use when the user shares a design to implement or an inspiration image, or when porting an animation technique from a component registry like 21st.dev or MagicUI.
---

# design-translate

There is no Figma file for this project, so the realistic inputs are screenshots,
live sites, and registry components. The job is never "reproduce this pixel for
pixel" — it's **extract the structural idea and re-express it in our tokens**.

Copying a reference's colours, radii and type gives you a page that fights the
rest of the site. Extract the *idea*; discard the *skin*.

## Procedure

### 1. Read the reference structurally

Before writing any code, write down:

- **Grid**: how many columns, where does content start and stop, what's asymmetric
- **Hierarchy**: what's biggest, what's second, what's metadata
- **Density**: crowded or airy, and where the contrast between them sits
- **The one idea**: what makes this reference worth referencing at all
- **The motion**: what moves, what triggers it, roughly how long

### 2. Separate idea from skin

| Take (structure) | Leave (skin) |
| --- | --- |
| Column proportions, asymmetry | Their colours |
| Type hierarchy *ratios* | Their fonts and exact px sizes |
| Interaction pattern | Their border radii |
| Motion technique and timing feel | Their shadows and gradients |
| Information ordering | Their iconography and imagery |

### 3. Map onto our system — the substitution table

| Reference has | We use |
| --- | --- |
| Any hex / rgb / HSL colour | Nearest semantic token: `paper*`, `ink*`, `rule*`, `signal*` |
| A gradient background | Flat `paper` + `blueprint` lattice, or `paper-sunken` |
| A drop shadow for elevation | `border-rule` hairline + `paper-raised` |
| `rounded-xl` / `rounded-full` cards | `rounded-[--radius-card]` (4px) |
| Their display font | Geist Sans; **or** Instrument Serif italic if the reference's move is genuinely editorial emphasis |
| A specific px size (e.g. 42px) | Nearest role token — `h2` or `h1`, never `text-[42px]` |
| Two or three accent colours | One `signal`; state-only things become `amber` |
| Icon-heavy layout | Mono index numerals (`01`, `02`) instead of icons |
| Fade-up scroll reveal | `RevealLines` mask sweep / `Reveal` |
| Their spring physics | `ease.outExpo` — no springs (except `Magnetic`) |
| A `<img>` illustration or 3D blob | Nothing. Type and rules carry the page |

### 4. Build with our primitives

Check `docs/DESIGN.md` §6 first. If the reference's pattern is close to an
existing primitive, extend it rather than writing a parallel one. Two components
doing the same reveal slightly differently is how a design system dies.

### 5. Verify against the system, not the reference

The success test is **not** "does it match the screenshot". It is:

- Does it sit beside the home page without looking imported?
- Does it pass the `impeccable` grep sweep?
- Does it use only tokens and role sizes?
- Would the `taste` subtraction pass delete anything I just added?

## Porting from 21st.dev / MagicUI / Aceternity

These registries are genuinely useful for **motion technique** and are the
intended source of the animation ideas in this project. The rule:

**Read the component, understand the mechanism, then rewrite it.**

```
✔ DO   port the technique: how it computes the transform, what it observes,
       the trigger, the timing relationships
✔ DO   restyle entirely with our tokens and curves
✔ DO   add the reduced-motion path — registry components usually skip it
✔ DO   add IntersectionObserver gating if it uses rAF or canvas
✔ DO   check for setState-per-pointermove and convert it to a ref

✘ DON'T `npx shadcn add` a registry URL into this repo. It pulls their theme
       layer and a components.json we deliberately don't have (AGENTS.md)
✘ DON'T keep their Tailwind classes — they will be off-token
✘ DON'T keep their `framer-motion` import path — we use `motion/react`
✘ DON'T keep spring configs — our language is expo-out
✘ DON'T paste code you haven't read line by line
```

Typical defects to strip when porting: hard-coded `#hex` colours, `rounded-2xl`,
`shadow-2xl`, `backdrop-blur` glassmorphism, `text-4xl`, a `useState` in a
`mousemove` handler, no `prefers-reduced-motion` branch, and an unbounded
`requestAnimationFrame` loop that never stops.

## Implementing from a screenshot the user sends

1. Describe what you see back to the user in structural terms and say which parts
   you intend to take and which you intend to drop. Get that confirmed before
   building — it's cheaper than rebuilding.
2. Ask about anything the image can't tell you: hover states, mobile behaviour,
   what's real content vs placeholder.
3. Build it in our tokens.
4. Screenshot yours next to theirs and show both, and be explicit about where you
   deliberately diverged and why.

Never silently reproduce a reference's colours "because that's what they asked
for" — say plainly that it would break the system, and show the token version.
