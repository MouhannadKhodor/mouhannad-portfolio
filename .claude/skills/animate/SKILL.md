---
name: animate
description: Build micro-transitions and scroll animations for this repo using motion/react. Use when adding any animation, hover state, reveal, marquee, counter, or scroll-linked effect. Contains the house curves plus ready recipes (mask reveal, scroll scrub, magnetic, scramble, counter, tilt, spotlight, progress rail) with the reduced-motion and performance handling already correct.
---

# animate

Animation recipes for this site. **Import curves from `src/lib/motion.ts` — never
hand-write a bezier.** Every recipe below already handles
`prefers-reduced-motion`; keep that when you adapt them.

## The curves, and when each is right

| Curve | Bezier | Use for |
| --- | --- | --- |
| `ease.outExpo` | `0.16, 1, 0.3, 1` | Entrances, reveals. Arrives fast, settles with no overshoot |
| `ease.outQuart` | `0.25, 1, 0.5, 1` | Hover, small transforms, underlines |
| `ease.inOutQuart` | `0.76, 0, 0.24, 1` | Symmetric state change (open/close, toggle) |
| `ease.inOutCirc` | `0.85, 0, 0.15, 1` | Full-screen curtains, nav overlay |

Durations: `120 / 240 / 420 / 720 / 1000ms`. Stagger: `40 / 60 / 90ms`.

**Rule of thumb:** the bigger the element, the slower it moves. A 14px label
moves in 240ms; a full-viewport curtain takes 720ms. Getting this backwards is
the most common reason motion feels cheap.

**No springs**, except `Magnetic`. Springs read playful; this site reads engineered.

## Recipe 1 — Masked line reveal (the site's signature)

Already implemented as `RevealLines`. Use it. The technique, for when you need a
variant: wrap each line in `overflow-clip` and slide the inner span from `110%`.

```tsx
<span className="block overflow-clip pb-[0.14em] -mb-[0.14em]">
  {/* pb/-mb gives descenders room inside the clip window */}
  <motion.span
    data-reveal
    variants={{ hidden: { y: "110%" }, visible: { y: "0%" } }}
    transition={transition.reveal}
    className="block will-change-transform"
  >
    {line}
  </motion.span>
</span>
```

**Never** wrap wrapping text in a single clip window — it clips descenders and
the reveal happens all at once. One wrapper per visual line.

## Recipe 2 — Scroll-linked scrub (progress rails, parallax)

```tsx
"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

export function ProgressRail() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // Transform, never width/height — width animation triggers layout every frame.
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref}>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 h-px origin-left bg-signal"
        style={{ scaleX: reduced ? 1 : scaleX }}
      />
    </div>
  );
}
```

`useScroll` with a `target` needs the ref on an element that actually spans the
scroll range, or progress will be stuck at 0.

## Recipe 3 — Stagger a list

```tsx
<RevealGroup className="..." each={0.06}>
  {items.map((it) => (
    <motion.li key={it.id} variants={blockIn} data-reveal>{it.label}</motion.li>
  ))}
</RevealGroup>
```

Children inherit orchestration from the parent — do **not** put `whileInView` on
both parent and children, they fight and you get a double trigger.

Cap total stagger at ~500ms. Twelve items × 90ms = 1.08s of the user waiting;
tighten `each` as the list grows.

## Recipe 4 — Number counter

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? to : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduced, to]);

  // tabular-nums stops the width jittering as digits change.
  return <span ref={ref} className="tabular-nums">{n}{suffix}</span>;
}
```

## Recipe 5 — Magnetic / tilt hover

`Magnetic` exists. For tilt, same shape — read pointer offset, map to
`rotateX/rotateY` through a spring, cap at ~6°, and gate on
`e.pointerType === "mouse"` so touch never triggers it.

Always reset on `pointerleave` **and** `blur`, or a keyboard user leaves the
element stuck mid-transform.

## Recipe 6 — Spotlight / hover glow

Track the pointer into CSS custom properties and let CSS paint. No React state,
so no re-render per frame:

```tsx
const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};
```

```css
background: radial-gradient(
  240px circle at var(--mx, 50%) var(--my, 50%),
  var(--signal-soft), transparent 70%
);
```

## Recipe 7 — Marquee

`Marquee` exists and is CSS-only (duplicate the track, translate `-50%`, so the
seam is exact). Don't rebuild it with a rAF loop — that burns main thread for
nothing.

## Recipe 8 — Scramble text

`ScrambleText` exists. Note what makes it correct and keep it if you adapt: it
resolves **left-to-right** (a fully random scramble is noise, not decoding), it
reserves final width so hover never reflows, and the real text stays in the DOM
in an `sr-only` span.

## Performance contract

- Animate **`transform` and `opacity` only**. Never `width`, `height`, `top`,
  `left`, `margin`, or `box-shadow`.
- `will-change` goes on the element only while it animates. Leaving it on
  permanently keeps a compositor layer alive and costs memory.
- Canvas/rAF work must be gated by `IntersectionObserver` — see `Lattice`.
- Pointer-driven animation reads from a **ref**, never React state.
- Anything that runs on scroll must be `{ passive: true }`.
- Cap concurrent animated elements. A stagger over 40 rows is 40 live
  animations; virtualise or reveal in batches.

## Reduced motion — the actual requirement

`prefers-reduced-motion: reduce` must leave the user on a **complete, correct**
page:

- Reveals resolve to their **end** state (`initial="visible"`), never stay hidden.
- Decorative loops (marquee, LED pulse, lattice) stop.
- Scroll hijacking (Lenis) is not installed at all.
- Parallax and scrub go to a fixed value, not to zero-height.

Test it, don't assume it:

```js
// Playwright MCP
await page.emulateMedia({ reducedMotion: 'reduce' });
```

Then confirm every heading and section is visible and readable.
