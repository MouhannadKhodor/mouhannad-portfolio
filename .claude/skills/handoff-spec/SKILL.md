---
name: handoff-spec
description: Write the professional spec that lets another agent (or engineer) build a page correctly on the first attempt — route contract, data source, layout grid, states, motion, and definition of done. Use when dispatching a subagent to build UI, when scoping a sprint slice, or when a delegated slice came back wrong and the brief was the reason.
---

# handoff-spec

Most failed delegation is a failed brief. An agent given "build the about page,
make it look good" will invent a layout, invent facts, invent tokens, and return
something that has to be rebuilt. The fix is a spec that removes every decision
the agent shouldn't be making.

## The rule

> Specify **what** and **with which parts**. Let the agent decide **how**.
> Never let it decide **what's true**, **what colour**, or **what size**.

## The template

Copy this, fill it, hand it to the agent verbatim.

```markdown
## Slice: <route> — <one-line purpose>

### Contract
- Route: `src/app/<path>/page.tsx`  (Server Component)
- Renders statically. If dynamic segment: export `generateStaticParams` +
  `generateMetadata`. `params` is a Promise — `await` it.
- You own ONLY these files: <explicit list>
- You must NOT edit: src/app/globals.css, src/lib/*, src/content/*,
  src/app/layout.tsx, src/components/shell/*, src/components/ui/*
  → if you need a change there, STOP and report it back.

### Data
- Source of truth: `src/content/<module>.ts` — import, never retype
- Fields available: <list the exact exported names>
- Facts you may NOT add: metrics, clients, testimonials, dates, awards.
  `metrics: []` stays empty. Inventing a number is a defect, not a flourish.

### Layout
- Container: `shell`. Grid: `md:grid-cols-12`.
- Structure: <e.g. "headline cols 1–7, metadata cols 9–12, asymmetric on purpose">
- Section rhythm: `pt-24 md:pt-36`
- Reading measure: prose ≤ ~70ch

### Compose these (do not rebuild)
- <Section>, <SectionTitle>, <RevealLines>, <Reveal>, <RevealGroup>,
  <ActionLink>, <Tag>, <StatusLed>  … name the ones this slice needs
- New component? Only if none fits, and say why in your report.

### Motion
- Curves from `src/lib/motion.ts` only
- Headline: `RevealLines` (mask sweep). Blocks: `Reveal`/`RevealGroup`
- Signature move for this page: <one specific thing, or "none">
- Reduced motion must land on complete content

### States to handle
- Empty / zero-item case: <what shows>
- Long content: <what wraps, what truncates>
- 375px: <what stacks, what hides>
- Hover / focus / active on every interactive element
- Error case, if the page has one

### Definition of done (all required, with evidence)
- [ ] `npx tsc --noEmit` clean, `npm run build` passes
- [ ] Rendered at 375 / 768 / 1440 — no horizontal scroll
- [ ] Verified in BOTH light and dark
- [ ] Console: zero errors, zero React warnings
- [ ] Keyboard reachable, visible focus, logical order
- [ ] `prefers-reduced-motion: reduce` shows complete content
- [ ] No banned pattern (docs/DESIGN.md §1), no off-token colour (§2),
      no off-scale font size (§3)

### Report back
1. Files created/changed (paths)
2. Screenshots: 375 + 1440, light + dark
3. Anything you could NOT verify — label it UNVERIFIED
4. Anything you wanted to change outside your ownership
5. Any judgement call you made that I should overrule
```

## Writing a good brief — the parts people skip

- **The "must NOT edit" list is the most valuable line.** Without it agents edit
  tokens to make their page work, and the design system rots.
- **Name the exported symbols**, not just the module. "Use projects.ts" invites
  guessing; "use `getProject(slug)`, `projectNeighbours(slug)`, `project.approach`"
  doesn't.
- **State the asymmetry explicitly.** Agents default to centred and symmetric.
  If you want cols 1–7 / 9–12, say so.
- **Specify one signature move per page**, or say "none". Otherwise you get either
  nothing memorable or five competing effects.
- **List the states.** Empty, long, narrow, hover, error. Unspecified states are
  where delegated work breaks.
- **Ask for the overrule list.** Point 5 above surfaces the decisions the agent
  made under uncertainty — that's where the real problems hide.

## Reviewing what comes back

The agent's summary is a **claim**. Before accepting:

1. Read the actual diff. Not the summary — the files.
2. Run the page yourself at 375 and 1440, both themes.
3. Grep for violations: off-token colours, off-scale sizes, hand-written beziers,
   edits outside its ownership.
4. Check its facts against `src/content/*`. Invented content is the failure that
   matters most and the easiest to miss.

If it fails, **send it back to the same agent** with specific findings — it still
holds its context, so a re-run is cheap. Don't silently fix it yourself: the
agent will make the same mistake next slice.
