---
name: design-motion
description: Three-lens audit of every animation on a page — purpose, physics, performance. Use when reviewing motion work, when animation "feels off" but you can't say why, before closing a sprint that added animation, or when the motion-auditor agent runs. Produces a verdict per animation, not vague praise.
---

# design-motion — the three-lens motion audit

Motion fails in exactly three ways, and they need different questions. Audit each
animation through all three lenses and give it a verdict. Vague approval is
useless; a specific "this violates lens 2 because the 900ms duration on a 14px
label makes it feel sluggish" is actionable.

## Procedure

1. **Inventory.** List every animation on the page. Include CSS transitions,
   `motion/react` components, keyframe loops, scroll-linked effects, and hover
   states. Miss the hover states and you've missed half the motion.
   ```bash
   grep -rnE 'motion\.|whileInView|whileHover|useScroll|useTransform|animate\(|transition-|animation:|@keyframes' src/ --include=*.tsx --include=*.css
   ```
2. Run each of the three lenses below.
3. Verify in a browser — with reduced motion on and off, and with the CPU
   throttled 4× (motion that only works on a fast machine is broken motion).
4. Report a table: `animation · lens failed · why · fix`. Then fix.

---

## Lens 1 — PURPOSE: does it mean anything?

Every animation must answer "what does the user learn from this?" There are only
four legitimate answers:

| Purpose | Example |
| --- | --- |
| **Continuity** — this came from there | Nav overlay sweeping from the button |
| **Hierarchy** — read this first | Staggered reveal ordering a section |
| **Feedback** — your input registered | Hover underline, button press |
| **State** — something changed | Theme swap, LED pulse meaning "live" |

**Fail conditions**

- Decoration with no message. Delete it. A page with three purposeful animations
  beats one with twelve.
- The same element animating for two reasons at once (reveal + float + scale) —
  the meanings collide and it reads as noise.
- Animation that delays information the user came for. A hero headline that takes
  1.4s to become readable is a cost with no benefit.
- Repeating loops in the reading path. A pulse next to body text steals attention
  permanently. Loops are for status only.
- Animating on **every** scroll pass rather than `once: true` — re-revealing
  content the user already read is disorienting.

**Ask:** if I deleted this, would the page be worse? If the answer is "no, just
less busy", delete it.

---

## Lens 2 — PHYSICS: does it feel right?

Motion has an implied mass and an implied cause. Wrong physics is what people
mean by "it feels cheap".

**Checks**

- **Curve matches direction.** Entrances use ease-**out** (fast in, settle).
  Exits use ease-**in** (slow start, accelerate away). A linear entrance reads
  mechanical in the wrong way; an ease-in entrance reads broken.
- **Duration scales with distance and size.** Small + short travel = 120–240ms.
  Large + long travel = 420–720ms. A full curtain = 720ms+. A 14px label taking
  900ms is sluggish; a full-screen panel in 150ms is a jump-cut.
- **No overshoot on anything that reads as rigid.** This site's language is
  mechanical: `outExpo`, not a bouncy spring. Overshoot on a hairline rule or a
  data row is a category error.
- **Origin is truthful.** If a panel opens from a button, its transform origin is
  that button. A menu that fades in from nowhere loses the continuity it was
  supposed to provide.
- **Stagger total is bounded.** Cap at ~500ms across the group. `each × count`
  is the number that matters, not `each`.
- **Enter and exit are consistent.** If it slides up to enter, it slides down to
  leave. Fading out something that slid in is a mismatch.
- **Interruptibility.** Hover in and straight out — does it snap awkwardly or
  animate back cleanly? Springs and `motion` values interrupt well; CSS
  transitions with long durations often don't.

---

## Lens 3 — PERFORMANCE: does it cost what it's worth?

**Hard rules**

- `transform` and `opacity` only. Anything animating `width`, `height`, `top`,
  `left`, `margin` or `box-shadow` is a defect — it triggers layout or paint
  every frame.
- No layout reads inside a rAF loop (`getBoundingClientRect`, `offsetHeight`)
  mixed with writes. That's forced synchronous layout.
- Pointer-driven animation stores position in a **ref**. A `setState` per
  `pointermove` is 60 React renders per second.
- rAF loops are gated by `IntersectionObserver`. An off-screen canvas animating
  is pure waste — see `Lattice` for the pattern.
- `will-change` is temporary. Permanent `will-change` keeps a compositor layer
  alive forever.
- Scroll listeners are `{ passive: true }`.
- Canvas is DPR-capped at 2. On a 3× phone an uncapped canvas is 9× the pixels.

**Measure, don't guess**

```js
// Long tasks — anything over 50ms is a jank frame the user can feel
new PerformanceObserver((l) =>
  l.getEntries().forEach((e) => console.log('LONG TASK', Math.round(e.duration), 'ms'))
).observe({ entryTypes: ['longtask'] });
```

```js
// Layer count and CLS — animation that moves layout will show up here
new PerformanceObserver((l) => {
  let cls = 0;
  l.getEntries().forEach((e) => { if (!e.hadRecentInput) cls += e.value; });
  console.log('CLS', cls.toFixed(4));
}).observe({ type: 'layout-shift', buffered: true });
```

Targets: **CLS < 0.02** (animation should contribute ~0), no long task over
50ms during entrance, 60fps while scrolling with the lattice visible.

Then throttle: DevTools → Performance → CPU 4× slower, and scroll the page. If
the reveals stutter, the animation budget is too high.

---

## The reduced-motion gate (blocking)

An audit that passes all three lenses still fails if reduced motion is wrong.

```js
await page.emulateMedia({ reducedMotion: 'reduce' });
```

Then verify **every** heading, paragraph and section is visible and readable, no
element is stuck at `opacity: 0`, no layout has collapsed to zero height, and no
decorative loop is still running.

The failure mode to hunt for: an element whose only path to visible was the
animation you just disabled.

---

## Verdict format

```
ANIMATION            LENS   VERDICT   NOTE
hero RevealLines     1,2,3  PASS      purposeful hierarchy; 1000ms suits mega type
work row hover wash  2      FAIL      420ms on a hover is sluggish → 240ms
LED pulse            1      PASS      status loop, outside reading path
lattice canvas       3      FAIL      not IO-gated → runs off-screen
```

One line per animation. No animation left unjudged.
