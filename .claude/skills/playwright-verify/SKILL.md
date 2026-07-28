---
name: playwright-verify
description: Drive the running site with Playwright MCP to prove a page works — screenshots at 3 breakpoints in both themes, console error check, keyboard traversal, reduced-motion pass. Use before claiming any page is done, when an agent returns UI work, or when the user asks to verify/see/screenshot the site. This is the evidence step; "it compiles" does not substitute.
---

# playwright-verify

The rule in this repo is *verify by running*. This skill is the loop that
produces the evidence. **A page is not done until this has been run and the
screenshots shown.**

## Setup

```bash
npm run dev -- --port 3111    # run in background
```

Wait for readiness properly — never a bare sleep:

```bash
until curl -sf -o /dev/null http://localhost:3111/; do sleep 1; done; echo UP
```

Screenshots must be written **inside the project** (Playwright MCP refuses paths
outside its roots). Use `.playwright-mcp/` — it's gitignored.

## The sweep — every route gets all of this

For each route in `{ /, /work, /work/[slug], /about, /services, /resume, /contact }`:

### 1. Three breakpoints

```
375 × 812    phone
768 × 1024   tablet
1440 × 900   desktop
```

At each: `browser_resize` → `browser_navigate` → `browser_take_screenshot`.

**Check for horizontal overflow at 375 — the single most common failure:**

```js
() => ({
  docWidth: document.documentElement.scrollWidth,
  viewport: window.innerWidth,
  overflows: document.documentElement.scrollWidth > window.innerWidth,
  culprits: [...document.querySelectorAll('*')]
    .filter(el => el.getBoundingClientRect().right > window.innerWidth + 1)
    .slice(0, 10)
    .map(el => `${el.tagName}.${el.className}`.slice(0, 90)),
})
```

If `overflows` is true, `culprits` names the element. Fix it; don't add
`overflow-hidden` to hide it.

### 2. Both themes

```js
// dark
() => { localStorage.setItem('theme','dark');
        document.documentElement.setAttribute('data-theme','dark'); }
// light
() => { localStorage.setItem('theme','light');
        document.documentElement.setAttribute('data-theme','light'); }
```

Screenshot both. A page that only works in dark is half-built.

### 3. Console must be clean

`browser_console_messages` with `level: "error"`. **Zero errors and zero React
warnings.** Common ones in this repo:

| Message | Cause |
| --- | --- |
| `Each child in a list should have a unique "key"` | Element array crossing the server→client boundary without keys — use `<Fragment key>` |
| `Hydration failed` / text mismatch | Server-rendered time, date, or `Math.random()`. Render it after mount |
| `Cannot update a component while rendering` | `setState` during render, often in a motion callback |
| `Image with src … has either width or height modified` | `next/image` missing intrinsic dimensions |

### 4. Keyboard traversal

```js
async () => {
  const order = [];
  for (let i = 0; i < 40; i++) {
    // NOTE: run this via page.keyboard.press in the harness, then read order
    order.push(document.activeElement?.tagName + ':' +
      (document.activeElement?.textContent || '').trim().slice(0, 30));
  }
  return order;
}
```

Verify: skip link is first, order matches visual order, every interactive element
is reachable, focus ring is visible on each, and the mobile nav overlay traps
focus and closes on `Escape`.

### 5. Reduced motion

```js
await page.emulateMedia({ reducedMotion: 'reduce' });
```

Reload, then confirm **nothing is invisible**:

```js
() => [...document.querySelectorAll('[data-reveal], h1, h2, h3, p')]
  .filter(el => {
    const cs = getComputedStyle(el);
    return +cs.opacity < 0.9 || cs.visibility === 'hidden';
  })
  .map(el => el.tagName + ':' + (el.textContent||'').trim().slice(0,40));
```

An empty array is the pass condition. Anything listed is content the user can
never see.

### 6. Contrast

Run the audit script from the `impeccable` skill (§1) in both themes.

## Reporting

Show the screenshots. Then a table:

```
ROUTE     375  768  1440  LIGHT  DARK  CONSOLE  KEYBOARD  RM   NOTES
/         ✔    ✔    ✔     ✔      ✔     0 err    ✔         ✔    —
/work     ✔    ✔    ✗     ✔      ✔     0 err    ✔         ✔    filter row overflows at 1440
```

## Honesty rules

- If you didn't run a check, the cell is **`—` not `✔`**.
- If the dev server wouldn't start, say so and label the page **UNVERIFIED**.
  Don't infer behaviour from the source.
- A screenshot that renders but is visually wrong is a **failure**, not a pass.
  Look at the image and say what's wrong with it.
- Don't summarise a broken page as "mostly working". Name what's broken.

## Cleanup

Stop the dev server when the sweep is finished. Leave `.playwright-mcp/` out of
commits (it's gitignored).
