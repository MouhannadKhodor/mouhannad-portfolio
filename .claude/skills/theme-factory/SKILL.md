---
name: theme-factory
description: Generate or adjust perceptually-even OKLCH colour ramps and paired light/dark theme tokens. Use when adding a colour token, changing the accent, tuning surface or ink levels, or when a colour looks muddy, too hot, or inconsistent between themes. Includes a runnable contrast validator.
---

# theme-factory

This site's colour is **OKLCH only**, because OKLCH is perceptually uniform:
equal steps in `L` look like equal steps in brightness, and changing `H` doesn't
change how light a colour appears. Neither is true of HSL, which is why HSL ramps
look muddy in the middle and blow out at the ends.

`oklch(L C H / A)` — `L` 0→1 lightness, `C` 0→~0.37 chroma, `H` 0→360 hue.

## The current system

```
                        LIGHT                      DARK
paper          oklch(0.976 0.005  95)   oklch(0.163 0.012 265)
paper-raised   oklch(0.995 0.003  95)   oklch(0.202 0.014 265)
paper-sunken   oklch(0.945 0.007  95)   oklch(0.132 0.011 265)
ink            oklch(0.190 0.014 265)   oklch(0.965 0.004 265)
ink-muted      oklch(0.440 0.014 265)   oklch(0.720 0.012 265)
ink-faint      oklch(0.600 0.012 265)   oklch(0.550 0.014 265)
signal         oklch(0.580 0.140 168)   oklch(0.820 0.185 166)
amber          oklch(0.620 0.130  62)   oklch(0.800 0.145  72)
```

Note the deliberate asymmetries — copy this thinking, not just the numbers:

- **Light paper is warm (H 95), dark paper is cool (H 265).** Warm paper reads as
  paper; cool dark reads as a screen. Using the same hue for both makes one of
  them look wrong.
- **Neither extreme is pure.** `L 0.976` not 1.0, `L 0.163` not 0.0. Pure white
  glares; pure black kills the hairlines that carry this design.
- **The accent is lighter and more chromatic in dark** (`L 0.58 C 0.14` →
  `L 0.82 C 0.185`). A colour that reads as vivid on white looks dull on near
  black. Reusing one accent value across both themes is the most common theming
  mistake.
- **Chroma stays low on neutrals** (`C ≤ 0.014`). A hint of hue in the greys makes
  them feel intentional; more than ~0.02 and they read as tinted.

## Generating a ramp

Perceptually-even ramp: step `L` linearly, and bow `C` so the mid-tones are the
most saturated (ends have less room for chroma before clipping).

```js
// node -e
const ramp = (hue, steps = 9) =>
  Array.from({ length: steps }, (_, i) => {
    const t = i / (steps - 1);
    const L = 0.97 - t * 0.79;              // 0.97 → 0.18
    const C = 0.02 + Math.sin(t * Math.PI) * 0.16;  // peaks mid-ramp
    return `oklch(${L.toFixed(3)} ${C.toFixed(3)} ${hue})`;
  });
console.log(ramp(166).join('\n'));
```

For a **neutral** ramp, hold `C` at 0.004–0.014 and step only `L`.

## Adding a token — all four places

Miss any one and it breaks silently.

1. `globals.css` `:root, [data-theme="light"]` — the light value
2. `globals.css` `[data-theme="dark"]` — the dark value (re-tuned, not copied)
3. `globals.css` `@theme inline` — `--color-<name>: var(--<name>)` so Tailwind
   generates utilities
4. `src/lib/utils.ts` — add the name to the `COLORS` array, **or `cn()` will
   strip your class** (see DESIGN.md §7)

## Validate — don't eyeball it

Run in the browser on a real page, in **both** themes:

```js
(() => {
  const css = getComputedStyle(document.documentElement);
  const px = (v) => { const d=document.createElement('div');
    d.style.color=v; document.body.appendChild(d);
    const c=getComputedStyle(d).color; d.remove(); return c; };
  const lum = (c) => { const [r,g,b]=c.match(/[\d.]+/g).slice(0,3).map(Number)
    .map(v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4});
    return 0.2126*r+0.7152*g+0.0722*b; };
  const ratio=(a,b)=>{const[x,y]=[lum(px(a)),lum(px(b))].sort((p,q)=>q-p);return (x+0.05)/(y+0.05)};
  const V = (n) => css.getPropertyValue(n).trim();
  const pairs = [
    ['ink','paper',4.5], ['ink-muted','paper',4.5], ['ink-faint','paper',4.5],
    ['ink','paper-raised',4.5], ['ink-muted','paper-raised',4.5],
    ['signal','paper',3], ['signal','paper-raised',3], ['amber','paper',3],
  ];
  console.table(pairs.map(([f,b,need]) => {
    const r = ratio(V(`--${f}`), V(`--${b}`));
    return { fg:f, bg:b, ratio:+r.toFixed(2), need, pass: r>=need ? 'PASS':'FAIL' };
  }));
})()
```

**`signal-ink` on `signal`** must also clear 4.5:1 — it's the CTA's label on the
CTA's fill, the highest-stakes pair on the site.

## Changing the accent hue

If Mouhannad wants a different signal colour, change **hue only** and keep the
L/C relationships:

```
light:  oklch(0.580 0.140 <H>)
dark:   oklch(0.820 0.185 <H>)
soft:   same L/C as base, / 0.11 (light) or / 0.13 (dark)
glow:   same L/C as base, / 0.28 (light) or / 0.32 (dark)
ink:    light → oklch(0.99 0.01 <H>) · dark → oklch(0.16 0.03 <H>)
```

Then re-run the validator. Some hues (pure yellow ~100, cyan ~200) are much
lighter at the same `L` and may need `L` dropped 0.04–0.08 in light mode to keep
the CTA label readable.

## Gamut

`oklch()` can express colours outside sRGB. Browsers clip, and clipping shifts
hue unpredictably. Keep `C ≤ 0.19` for the accent and `C ≤ 0.15` for anything
that carries text, then confirm the rendered value:

```js
const d=document.createElement('div'); d.style.color='oklch(0.82 0.185 166)';
document.body.appendChild(d); console.log(getComputedStyle(d).color); d.remove();
```

If the returned sRGB value is at a channel ceiling (255) the colour was clipped —
lower `C`.

## Don't

- Don't add a third hue. One signal + amber-for-state is the system.
- Don't introduce a colour that only exists in one theme.
- Don't use colour as the only carrier of meaning — pair it with a label, icon or
  position.
- Don't tune a token by looking at one screenshot. Check it against `paper`,
  `paper-raised` and `paper-sunken`.
