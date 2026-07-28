---
name: brandkit
description: Produce a one-shot identity board — the locked decisions behind a visual direction (thesis, palette, type pairing, motion language, banned patterns, signature moves). Use when starting a new visual direction, when the design language drifts across pages, or when onboarding an agent that needs the whole identity in one read.
---

# brandkit

An identity board is the **short, binding** answer to "what does this look like
and why". It exists so six agents building six pages produce one site.

For this project the board is already locked and lives in `docs/DESIGN.md`. Use
this skill to (a) brief an agent from it, or (b) author a new board if the
direction changes.

## The seven fields

A board is not a mood board. It is seven decisions, each one sentence to a short
table. If a field is vague, it isn't a decision yet.

### 1. Thesis — why this looks the way it does
One sentence connecting the subject's substance to the visual choice.

> *Mouhannad builds enterprise systems that make complex information legible and
> controllable — so the site is designed as a precision instrument panel:
> ruled, dense, quietly confident.*

Without this, every later choice is arbitrary and gets re-litigated.

### 2. Palette — semantic, OKLCH, both themes
Not "a colour palette". A **role table**: surfaces, three ink levels, hairlines,
one accent, one state colour. Both themes, with the accent re-tuned per theme
(see the `theme-factory` skill).

### 3. Type — faces with jobs, and a closed scale
Each face gets exactly one job. The size scale is named by **role**, not size, and
it is closed — agents cannot invent a size.

> *Geist Sans = structure · Geist Mono = metadata · Instrument Serif italic =
> emphasis, ≤2 uses per page.*

### 4. Structure — grid, container, elevation
Column count, the single container utility, the radii set, and how depth is
expressed.

> *12 columns at md+ · one `shell` utility · radii 2/4/8 · elevation via hairlines
> and surface tone, never shadow.*

### 5. Motion language — the adjective, then the curves
Name the feeling in one word, then the curves that produce it.

> *Mechanical. Expo-out entrances, no springs except magnetic hover, mask sweeps
> instead of fades.*

### 6. Banned patterns — the negative space of the brand
This field does more work than any other. Be specific and absolute.

> *No gradient hero washes · no glassmorphism · no pills · no fade-up-only
> reveals · no drop shadows · no emoji icons · no stock imagery · no second
> accent hue.*

### 7. Signature moves — what makes it memorable
Two to four recurring devices someone would recognise across pages.

> *Mask-sweep line reveals · mono index numerals in the margin · pointer-reactive
> dot lattice · pulsing status LED · serif italic on one word.*

## Authoring a new board

1. **Start from the subject, not from references.** What is the person or product
   actually about? The thesis comes from there. Starting from "sites I like"
   produces pastiche.
2. **Pick one axis of contrast** and commit hard (scale, weight, density,
   texture, temperature). One extreme axis reads designed; mild contrast on five
   axes reads generic.
3. **Choose the ban list before the aesthetic list.** It's faster and sharper —
   ruling out the ten most common looks leaves something distinctive by
   subtraction.
4. **Name the signature moves explicitly.** If you can't name what makes it
   recognisable, it isn't yet.
5. **Write it down as a contract, in one file, with a §8-style definition of
   done.** A direction that lives only in a chat is a direction that drifts.

## Briefing an agent from the board

Hand it, in this order: the thesis (one line) → the ban list → the primitives it
must compose → the specific route it owns → the definition of done. Do **not**
paste the whole board and hope; lead with the thesis and the bans, because those
are what prevent generic output.

## Drift check

Run when pages start feeling like different sites:

- Screenshot every route at 1440 in both themes and put them side by side.
- For each of the 7 fields, ask: does every page obey it?
- The usual drift: an agent introduced a second accent, used `text-2xl`, added
  `shadow-lg`, or reached for `rounded-xl`. Grep for those specifically (see the
  `impeccable` skill).
- Fix by editing the page toward the board, never by loosening the board.
