<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — Mouhannad Portfolio

Source of truth for **how to write code here**. Design decisions live in
`docs/DESIGN.md`; current state lives in `docs/CONTEXT.md`.

## What this repo is

A multi-page personal portfolio for **Mouhannad Al-Khodor**, Technical Lead &
Senior Full-Stack Engineer (Beirut). Marketing site, no backend, no database.
Content is typed TypeScript modules transcribed from his CV. The point of the
project is **design and motion quality** — it is a showcase, so craft is the
feature.

## Stack

| | |
| --- | --- |
| Framework | Next.js **16.2.12**, App Router, Turbopack, `src/` dir |
| React | **19.2.4** (Server Components by default) |
| Styling | Tailwind CSS **v4** — CSS-first `@theme`, **no `tailwind.config.js`** |
| Motion | `motion` **12.x** (import from `motion/react`) |
| Smooth scroll | `lenis` |
| Icons | `lucide-react` |
| Theme | `next-themes`, `attribute="data-theme"` |
| Forms | `react-hook-form` + `zod` **v4** + `@hookform/resolvers` |
| Toasts | `sonner` |
| Primitives | `@radix-ui/*` used directly. **No shadcn** — see below |
| Fonts | `next/font/google`: Geist, Geist Mono, Instrument Serif |

### Layout

```
src/
  app/            routes only — page.tsx, layout.tsx, metadata files
  components/
    motion/       animation primitives (Reveal, Marquee, Lattice, …)
    ui/           design-system atoms (Action, Section, StatusLed, Tag)
    sections/     composed page sections (HeroIndex, WorkList, …)
    shell/        header, footer, theme provider, clock
  content/        ★ ALL FACTS. profile / experience / projects / skills / site
  lib/            utils (cn), motion tokens
docs/             CONTEXT.md · DESIGN.md · SPRINTS.md
```

## Next.js 16 specifics that will bite you

- `params` and `searchParams` are **Promises**. `const { slug } = await params`.
- In Next 16 the params passed to `opengraph-image.tsx`, `icon.tsx` and
  `twitter-image.tsx` generators are **also Promises**. Await them.
- `generateMetadata` and `metadata` are **Server Components only**.
- Dynamic routes need `generateStaticParams` to prerender — we want fully static
  output, so every `[slug]` route must export it.
- Server Components are the default. Add `"use client"` only when you need
  state, effects, refs or event handlers. Motion components are client; the
  pages that compose them stay server.

## Conventions (binding)

1. **Facts come from `src/content/*`.** No hardcoded names, dates, bullets,
   emails. No invented metrics — see CLAUDE.md.
2. **Colour**: semantic tokens only (`text-ink`, `bg-paper`, `border-rule`,
   `text-signal`). Never a hex, never `text-zinc-*`/`bg-slate-*`.
3. **Type**: only the closed role scale — `mono-xs label body-sm body body-lg
   lead h3 h2 h1 mega`. Never `text-4xl`, never `text-[42px]`.
4. **Spacing**: 4px grid. Tailwind's default steps only; no arbitrary `p-[27px]`.
5. **Motion**: import curves from `src/lib/motion.ts`. Never hand-write a bezier.
   Every animation handles `prefers-reduced-motion`.
6. **Compose the primitives** in `components/motion` and `components/ui` rather
   than re-deriving effects. Check `docs/DESIGN.md` §6 first.
7. **`cn()` from `src/lib/utils.ts`** for all conditional classes — and if you
   add a `--text-*` or `--color-*` token, register it in the arrays in that file
   (see DESIGN.md §7; skipping this silently deletes classes).
8. **`shell`** utility is the page container. `md:grid-cols-12` for layout.
9. **Accessibility is not a pass at the end.** Semantic landmarks, one `h1` per
   page, real button/anchor elements, `aria-hidden` on every decorative node,
   visible focus, labelled form fields.
10. **Images** (if any are ever added): `next/image` with explicit
    `width`/`height` or `fill` + a sized parent. Never a raw `<img>`.

## Quality gates

```bash
npx tsc --noEmit      # types
npm run lint          # eslint (flat config, eslint-config-next)
npm run build         # production build — must pass
npm run dev -- --port 3111   # then verify in a browser
```

No CI configured yet. The gate is the human + Playwright verification loop in
`docs/DESIGN.md` §8.

## Things NOT to do

- **Don't add shadcn/ui.** Deliberate: its default look is exactly the templated
  aesthetic this site exists to avoid, and its theme layer would fight
  `globals.css`. Use `@radix-ui/*` primitives directly and style them with our
  tokens. (Registry components from 21st.dev / MagicUI may be used as *reference
  for motion technique* — port the idea, restyle with our tokens; don't paste
  their theme.)
- **Don't create `tailwind.config.js`.** Tailwind v4 is configured in
  `src/app/globals.css`.
- **Don't add a state-management library.** There is no app state.
- **Don't `"use client"` a whole page** to animate one child. Push the boundary
  down to the smallest component.
- **Don't animate `width`, `height`, `top`, `left`.** Transform and opacity only.
- **Don't use `AnimatePresence` without a stable `key`.**
- Don't commit `.env*`, `.next/`, or `.playwright-mcp/`.
- Don't hand-edit `next-env.d.ts` or anything under `.next/`.

<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project is indexed by GitNexus as **Web-Ui tests** (571 symbols, 920 relationships, 14 execution flows). Use the GitNexus MCP tools to understand code, assess impact, and navigate safely.

> If any GitNexus tool warns the index is stale, run `npx gitnexus analyze` in terminal first.

## Always Do

- **MUST run impact analysis before editing any symbol.** Before modifying a function, class, or method, run `gitnexus_impact({target: "symbolName", direction: "upstream"})` and report the blast radius (direct callers, affected processes, risk level) to the user.
- **MUST run `gitnexus_detect_changes()` before committing** to verify your changes only affect expected symbols and execution flows.
- **MUST warn the user** if impact analysis returns HIGH or CRITICAL risk before proceeding with edits.
- When exploring unfamiliar code, use `gitnexus_query({query: "concept"})` to find execution flows instead of grepping. It returns process-grouped results ranked by relevance.
- When you need full context on a specific symbol — callers, callees, which execution flows it participates in — use `gitnexus_context({name: "symbolName"})`.

## Never Do

- NEVER edit a function, class, or method without first running `gitnexus_impact` on it.
- NEVER ignore HIGH or CRITICAL risk warnings from impact analysis.
- NEVER rename symbols with find-and-replace — use `gitnexus_rename` which understands the call graph.
- NEVER commit changes without running `gitnexus_detect_changes()` to check affected scope.

## Resources

| Resource | Use for |
|----------|---------|
| `gitnexus://repo/Web-Ui tests/context` | Codebase overview, check index freshness |
| `gitnexus://repo/Web-Ui tests/clusters` | All functional areas |
| `gitnexus://repo/Web-Ui tests/processes` | All execution flows |
| `gitnexus://repo/Web-Ui tests/process/{name}` | Step-by-step execution trace |

## CLI

| Task | Read this skill file |
|------|---------------------|
| Understand architecture / "How does X work?" | `.claude/skills/gitnexus/gitnexus-exploring/SKILL.md` |
| Blast radius / "What breaks if I change X?" | `.claude/skills/gitnexus/gitnexus-impact-analysis/SKILL.md` |
| Trace bugs / "Why is X failing?" | `.claude/skills/gitnexus/gitnexus-debugging/SKILL.md` |
| Rename / extract / split / refactor | `.claude/skills/gitnexus/gitnexus-refactoring/SKILL.md` |
| Tools, resources, schema reference | `.claude/skills/gitnexus/gitnexus-guide/SKILL.md` |
| Index, status, clean, wiki CLI commands | `.claude/skills/gitnexus/gitnexus-cli/SKILL.md` |

<!-- gitnexus:end -->
