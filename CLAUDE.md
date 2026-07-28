# Mouhannad Portfolio — Claude Code Operating Rules

> How Claude operates in **this** repo. Coding conventions live in @AGENTS.md.
> Live architecture & current status live in docs/CONTEXT.md — read it first.
> The design contract lives in docs/DESIGN.md — read it before writing any UI.

@AGENTS.md

## Read first — every session

1. **docs/CONTEXT.md** — what this is, what's built, what's next, how to run it.
2. **docs/SPRINTS.md** — the sprint plan. Find the current sprint; do that work.
3. **docs/DESIGN.md** — the design contract. Binding for all UI work.
4. Durable cross-session lessons are auto-loaded from Claude memory.

## This project is built in sprints across chats

The site is deliberately split into sprints so no single chat runs out of
context. Each sprint has a ready-made **next-chat prompt** in
`docs/SPRINTS.md`. At the end of a sprint:

1. Verify the work in a real browser (see "Verify by running" below).
2. Update the **Status** block in `docs/CONTEXT.md`.
3. Save any durable lesson to Claude memory (`/checkpoint`).
4. Hand the user the next sprint's prompt.

Don't start a later sprint's work early — the sprint boundaries are what keep
each chat's context small enough to do good work.

## Content is data, not markup

Every fact about Mouhannad lives in `src/content/*.ts`, transcribed from his CV.

- **Never** hardcode a name, date, employer, bullet, skill or contact detail in a
  component. Import it.
- **Never invent a fact.** No fabricated metrics ("reduced load time 40%"), no
  invented clients, no awards, no fake testimonials. The CV is the ceiling on
  claims. If a case study wants a number Mouhannad hasn't supplied, leave
  `metrics: []` — an empty array is honest, a made-up percentage is not.
- Anything inferred rather than sourced is marked `NEEDS-CONFIRMATION` in the
  content files. Don't silently promote those to fact.

## Agents & orchestration

Project-local agents live in `.claude/agents/` — each owns a slice of the site
and carries the right skills. `docs/SPRINTS.md` holds the agent↔section
assignment and the collaboration protocol.

**The orchestrator (main session) owns** the design system, `src/content/*`, the
shell (`layout.tsx`, header, footer), routing decisions, and integration.
**Agents own individual pages and sections.** Agents must not edit design
tokens, `src/lib/motion.ts`, `src/lib/utils.ts` or `src/content/*` — if a slice
needs a new token or fact, it reports back and the orchestrator adds it.

After any agent returns, the orchestrator **reads the actual diff and runs the
page** before accepting it. An agent's summary is a claim, not evidence.

## Code intelligence — GitNexus first

- **Before editing a shared symbol** (anything in `src/components/ui`,
  `src/components/motion`, `src/lib`, `src/content`), run
  `gitnexus_impact({target, direction:"upstream"})` and report the blast radius.
- Explore with `gitnexus_query({query})`; known symbols with `gitnexus_context`.
- **Before committing**, run `gitnexus_detect_changes()`.
- Renames: `gitnexus_rename`, never find-and-replace.
- After a sprint adds files, re-index: `gitnexus analyze`.

## Verify by running — "compiles" is not "done"

```bash
npx tsc --noEmit && npm run build     # necessary, not sufficient
npm run dev -- --port 3111            # then drive it with Playwright MCP
```

Every page must be seen at **375 / 768 / 1440**, in **both themes**, with a
**clean console**, before it is called done. Show the screenshots. Anything you
could not run is labelled **UNVERIFIED** — never implied working.

## Deploy

Not configured yet. Target is Vercel (zero-config for Next.js 16).
`NEXT_PUBLIC_SITE_URL` must be set in the deploy environment, or OG and
canonical URLs will point at the placeholder domain in `src/content/site.ts`.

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
