---
name: taste
description: Judgment calls on visual restraint and high-end craft — deciding what to remove, where to spend attention, and whether a page reads as designed or assembled. Use when a page is technically correct but feels generic, when choosing between design options, or before shipping any screen. Complements impeccable (which checks measurements) by checking intent.
---

# taste

`impeccable` checks whether the measurements agree. This checks whether the page
was **decided**. A page can pass every mechanical rule and still look like a
template, because taste is about what you left out.

## The one principle

> **Every element must justify its presence. Most cannot.**

Amateur work adds. Professional work removes, then spends everything it saved on
one or two moments that matter. A page with three ideas executed at full
conviction beats a page with ten executed politely — every time.

## The subtraction pass (do this first, always)

Go element by element and ask: *if this disappeared, what breaks?*

Delete on sight:
- Borders that separate things already separated by space
- A second accent colour "for variety"
- Icons next to labels that already say the thing
- A card wrapper around content that isn't a card
- Gradient overlays on solid backgrounds
- A subtitle restating the headline in more words
- Any "Learn more" that leads nowhere specific
- The third font weight
- Decorative shapes with no meaning
- A hover effect on something that isn't interactive

**Then delete 20% more.** The first pass is always too gentle.

## Where to spend

You get **one** hero moment per page and **one** secondary moment. Not five.

| Page | The moment |
| --- | --- |
| Home | The mega headline with the serif italic |
| Case study | The problem statement, set large |
| About | One long editorial paragraph at generous measure |
| Contact | The oversized "Let's talk" |

Everything else is support and should be quiet, consistent and correct. If two
things on a page are both shouting, neither is heard.

## Contrast is the tool, not decoration

High-end work reads that way because of deliberate contrast on **one** axis at a
time:

- **Scale**: 128px display against 11px mono metadata. Nothing in between.
- **Weight**: one heavy face, one light. Never three.
- **Density**: a crowded ruled ledger next to a lot of empty space.
- **Texture**: grotesk structure interrupted once by serif italic.
- **Temperature**: a neutral ink page with one saturated signal.

The mistake is mild contrast everywhere — 18px next to 16px next to 20px. That
reads as indecision. Either commit to a jump or make them the same.

## Space is content

- Whitespace around an element is what says "this matters". Cramping the one
  important thing to fit a fold is self-defeating.
- Asymmetry beats centring. A headline in columns 1–7 with metadata in 9–12 reads
  designed; both centred reads default.
- Let things be uneven on purpose. A perfectly balanced grid is a wireframe.
- Empty right margins are fine. Filling them is why pages look busy.

## Reading generic — the specific tells

If a screen feels templated, it's almost always one of these:

| Tell | Fix |
| --- | --- |
| Everything centred | Move to an asymmetric 12-col layout |
| Three cards in a row, equal weight | Make one dominant, or use a ledger instead |
| Rounded corners everywhere | Square it up; radii ≤ 8px |
| One flat type size for all text | Widen the jump — mega vs mono, nothing between |
| Soft shadows for depth | Hairlines and surface tone |
| Icon + heading + paragraph, ×4 | Kill the icons; number the items instead |
| Full-width hero with centred CTA | Off-centre, one signal action |
| Copy that could describe any engineer | Say the specific thing he actually did |

## Copy is design

Bad copy makes good layout look generic. In this repo, facts come from
`src/content/*` — but *framing* is a design decision.

- Concrete beats abstract. "Correspondence tracking with RBAC" beats "innovative
  enterprise solutions".
- Specific beats superlative. Never "cutting-edge", "seamless", "passionate about
  excellence" as filler.
- No invented numbers, ever. An honest sentence beats a fabricated metric — and a
  fabricated metric is a lie that will be caught in an interview.
- Cut every adjective that survives without evidence behind it.
- Read it aloud. If you wouldn't say it to a hiring manager's face, rewrite it.

## The final check

Before shipping a screen, answer these honestly:

1. **What is the one thing** someone remembers 10 seconds after leaving? If you
   can't name it, the page has no centre.
2. **Could this be any other engineer's portfolio?** If yes, the specificity
   isn't there yet.
3. **What did I remove?** If nothing, you haven't finished designing.
4. **Squint test.** Blur your eyes (or set `filter: blur(6px)` on `body`). The
   structure and one focal point should still be legible. If it's uniform grey
   mush, the contrast is too mild.
5. **Zoom out to 50%.** Does the page have shape and rhythm, or is it evenly
   packed top to bottom?

## What this skill will not do

It won't tell you a page is good because it's finished. If a screen is correct but
generic, say so plainly and name the specific change that would fix it. "Looks
great" is not a review.
