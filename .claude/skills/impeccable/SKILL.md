---
name: impeccable
description: Enforce strict OKLCH colour and 4px-grid discipline on any UI in this repo. Use when writing or reviewing components, when a layout "looks slightly off", or before calling any screen done. Catches the specific token, spacing and contrast violations that make a page read as amateur.
---

# impeccable

Precision is the aesthetic. A page reads as professional when its measurements
agree with each other — and as amateur when one value is 27px because someone
eyeballed it. This skill is the mechanical check.

Run it **before** claiming any screen is done, and **after** any agent returns UI.

## 1. Colour — OKLCH tokens only

Grep the diff. Every hit is a defect:

```bash
# Raw colour values that must not exist in src/
grep -rnE '#[0-9a-fA-F]{3,8}\b' src/ --include=*.tsx --include=*.ts
grep -rnE '\b(rgb|rgba|hsl|hsla)\(' src/ --include=*.tsx
# Tailwind default palette leaking in
grep -rnE '\b(text|bg|border|from|to|via|ring|fill|stroke)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]{2,3}\b' src/
# Opacity shorthand on a non-token colour
grep -rnE '\b(text|bg|border)-(white|black)(/[0-9]+)?\b' src/
```

Allowed colour classes are **only** those built from the semantic tokens:
`paper`, `paper-raised`, `paper-sunken`, `ink`, `ink-muted`, `ink-faint`,
`rule`, `rule-strong`, `grid-line`, `signal`, `signal-ink`, `signal-soft`,
`signal-glow`, `amber`, `amber-soft`.

**Contrast gates** (verify in the browser, both themes):

| Content | Minimum |
| --- | --- |
| Body / prose | 4.5:1 |
| Large display (≥24px semibold or ≥30px) | 3:1 |
| Mono metadata (`meta`, `ink-faint`) | 4.5:1 — if it fails, it's `ink-muted`, not `ink-faint` |
| Focus ring vs both adjacent surfaces | 3:1 |
| Non-text UI boundary (input border) | 3:1 |

```js
// Paste into the browser console to audit the current page.
(() => {
  const lum = (c) => { const [r,g,b]=c.match(/[\d.]+/g).slice(0,3).map(Number)
    .map(v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4});
    return 0.2126*r+0.7152*g+0.0722*b; };
  const ratio = (a,b)=>{const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return (x+0.05)/(y+0.05)};
  const bgOf = (el) => { let n=el; while(n){const bg=getComputedStyle(n).backgroundColor;
    if(bg && !/rgba?\(0, 0, 0, 0\)|transparent/.test(bg)) return bg; n=n.parentElement;} return 'rgb(255,255,255)'; };
  const bad=[];
  document.querySelectorAll('p,li,span,a,h1,h2,h3,h4,button,label,td').forEach(el=>{
    if(!el.textContent?.trim() || el.children.length) return;
    const cs=getComputedStyle(el); if(cs.visibility==='hidden'||cs.display==='none') return;
    const size=parseFloat(cs.fontSize), weight=+cs.fontWeight;
    const large = size>=30 || (size>=24 && weight>=600);
    const r = ratio(cs.color, bgOf(el));
    if (r < (large?3:4.5)) bad.push({t:el.textContent.trim().slice(0,42), r:+r.toFixed(2), size, need:large?3:4.5});
  });
  console.table(bad); return `${bad.length} contrast failures`;
})()
```

## 2. Spacing — the 4px grid

```bash
# Arbitrary pixel values that break the grid
grep -rnE '\[[0-9]+px\]' src/ --include=*.tsx | grep -vE '\[1px\]|\[2px\]|\[3px\]|\[7px\]'
```

Rules:
- Use Tailwind's default scale (already 4px-based). `gap-6` = 24px ✔
- Arbitrary values are allowed **only** for: hairlines (`1px`), optical
  corrections on type (`-mb-[0.14em]`), and small dot sizes (`size-[7px]`).
  Each such use needs a comment saying why.
- Section rhythm is `pt-24 md:pt-36`. If a section uses something else, it needs
  a reason.
- Vertical gaps inside a block: pick from `2 3 4 5 6 8 10 12 16 20 24`. Don't mix
  `gap-7` in among them.

## 3. Type — the closed scale

```bash
# Off-scale font sizes
grep -rnE '\btext-(xs|sm|base|lg|xl|[2-9]xl)\b' src/ --include=*.tsx
grep -rnE 'text-\[[^\]]*(px|rem)\]' src/ --include=*.tsx
```

Only these are legal: `text-mono-xs text-label text-body-sm text-body
text-body-lg text-lead text-h3 text-h2 text-h1 text-mega`.

Also check:
- **One `<h1>` per page.** No skipped heading levels.
- Measure: prose lines cap at ~70ch. `max-w-prose` or a `col-span` that lands
  there. A 1400px-wide paragraph is a defect.
- `text-wrap: balance` on headings, `pretty` on paragraphs — already in base, but
  don't override it.
- Instrument Serif italic appears **≤ 2 times per page**.

## 4. Alignment & structure

- Everything sits in `shell` and on the `md:grid-cols-12` grid. Column spans, not
  magic margins.
- Hairlines (`border-rule`) separate sections. No `shadow-*` for elevation.
- Radii: `2px` / `4px` / `8px` only. Any `rounded-full` outside a status dot or
  avatar is a defect.
- Optical alignment: mono numerals in the margin must sit on the same baseline as
  the label beside them (`items-baseline`, not `items-center`).

## 5. The `cn()` trap — check this specifically

`tailwind-merge` cannot read Tailwind v4's `@theme`. Any new `--text-*` or
`--color-*` token **must** be added to the `FONT_SIZES` / `COLORS` arrays in
`src/lib/utils.ts`, or `cn()` will silently strip the class.

Verify a suspicious element in the browser rather than trusting the source:

```js
const el = document.querySelector('SELECTOR');
console.log(el.className, getComputedStyle(el).fontSize);
```

If a class you wrote is missing from `el.className`, that's the bug.

## 6. Output

Report as a table: `file:line · rule broken · fix`. Then fix them. Don't file a
finding you aren't going to correct, and don't report a "violation" you haven't
confirmed in the actual file.
