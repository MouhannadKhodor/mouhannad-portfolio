# SPRINTS.md — how this site gets built across chats

> The site is built in **7 sprints**, one per chat, so no single conversation
> runs out of context. Each sprint is independently verifiable and ends with a
> copy-paste prompt for the next chat (§4).

---

## 1. The agent roster

Project-local agents live in `.claude/agents/`. Each owns a slice, carries a
fixed skill set, and is deliberately narrow.

| Agent | Owns | Skills it must load |
| --- | --- | --- |
| `work-curator` | `/work` index + all 4 `/work/[slug]` case studies | `frontend-design`, `animate`, `impeccable` |
| `narrative-designer` | `/about`, `/services` — long-form editorial layout | `frontend-design`, `taste`, `impeccable` |
| `contact-engineer` | `/contact` form + server action, `/resume` + print CSS | `frontend-design`, `vercel-react-best-practices` |
| `seo-og-engineer` | metadata, OG images, sitemap, robots, JSON-LD, `not-found` | `seo-schema`, `seo-technical` |
| `motion-auditor` | reviews **all** motion; three-lens audit; no feature work | `design-motion`, `taste`, `animate` |
| `qa-verifier` | Playwright sweep: 3 breakpoints × 2 themes × every page | `playwright-verify`, `web-design-guidelines` |

Plus the global agents when useful: `impact-analyst` (cheap blast-radius),
`code-reviewer` (Opus, read-only), `code-explorer`.

### What the orchestrator keeps

The main session (Opus) **never delegates**:

- `src/app/globals.css` — design tokens
- `src/lib/motion.ts`, `src/lib/utils.ts`
- `src/content/*` — all facts
- `src/app/layout.tsx`, `components/shell/*`
- routing structure, and every integration seam

If an agent needs a new token, a new fact, or a shell change, it **reports back**
rather than editing. This is the rule that keeps the design system coherent when
six agents are writing pages.

---

## 2. How agents work together

```
      ┌─ orchestrator: read CONTEXT.md + SPRINTS.md, define the slice contract
      │
      ├─ dispatch agents IN PARALLEL (one message, multiple Agent calls)
      │     each gets: the route it owns, the content module it reads,
      │                the primitives it must compose, the DoD checklist
      │
      ├─ agent returns → orchestrator READS THE DIFF and RUNS THE PAGE
      │     ✗ fails review → SendMessage back to the SAME agent with specific
      │                      findings (it keeps its context) → re-review
      │     ✓ passes       → integrate
      │
      ├─ after all slices land: motion-auditor, then qa-verifier
      │
      └─ checkpoint: update CONTEXT.md Status, save memory, emit next prompt
```

**Rules of engagement**

1. **Parallel only when genuinely independent.** `/work` and `/about` don't
   touch the same files → parallel. `/contact` and the contact server action are
   one slice → one agent.
2. **Contract first.** Before dispatching, the orchestrator states: the exact
   route path, which `src/content` module supplies the data, which primitives to
   compose, and what "done" means. Agents don't make cross-cutting decisions.
3. **An agent's summary is a claim.** Verify by reading files and running the
   page. Errors found during integration go back to the owning agent, not fixed
   silently.
4. **One reviewer per sprint minimum.** `motion-auditor` for anything animated,
   `qa-verifier` before a sprint is closed.
5. Every dispatched agent is handed §8 of `docs/DESIGN.md` as its definition of
   done. No agent's work is accepted without browser evidence.

---

## 3. The sprints

### Sprint 0 — Foundation ✅ COMPLETE

Scaffold (`create-next-app`), dependency stack, design tokens, motion system, UI
kit, content layer transcribed from the CV, app shell (header/footer/theme),
**home page as the reference implementation**, the four docs, skills, agents.
Verified: build passes, both themes, console clean.

### Sprint 1 — Work: index + 4 case studies
**Agent:** `work-curator` · **Routes:** `/work`, `/work/[slug]`

- `/work` — full `WorkList` ledger + domain filter (client-side, `projectDomains`)
- `/work/[slug]` × 4 — must export `generateStaticParams` and `generateMetadata`
- Case study structure: hero (name, tagline, year, domain, stack) → problem →
  approach (numbered) → outcome → prev/next via `projectNeighbours()`
- Data: `src/content/projects.ts` only. `metrics: []` stays empty — do not invent
- Signature move: a scroll-linked progress hairline on the case-study page

### Sprint 2 — About + Services
**Agents:** `narrative-designer` ×2 in parallel · **Routes:** `/about`, `/services`

- `/about` — `profile.bio.long` as editorial prose, full `ExperienceList`
  (`compact={false}`, every CV bullet), skills matrix from `skillGroups`,
  `education`, `languages`
- `/services` — `CapabilityList detailed`, and each capability links to its
  `evidence` slugs so claims point at proof

### Sprint 3 — Contact + Résumé
**Agent:** `contact-engineer` · **Routes:** `/contact`, `/resume`

- `/contact` — `react-hook-form` + `zod` v4 (`z.email()`, not the deprecated
  `z.string().email()`), a Server Action, `sonner` toasts, honeypot + basic rate
  limit. Direct channels from `socials`. **No email provider is configured** —
  the action must degrade honestly (log + surface a mailto fallback), not pretend
  to send
- `/resume` — the full CV as a web page, print-perfect (`@media print` in
  `globals.css` already sets this up), plus a download link to the source PDF
  moved into `public/`

### Sprint 4 — Metadata, OG, SEO, 404
**Agent:** `seo-og-engineer`

- Per-route `generateMetadata`; dynamic `opengraph-image.tsx` using `next/og`
  (remember: params are Promises in Next 16)
- `sitemap.ts`, `robots.ts`, `manifest.ts`
- JSON-LD `Person` + `WebSite`; `CreativeWork` per case study
- A `not-found.tsx` that belongs to this design system, not the default

### Sprint 5 — Motion polish & page transitions
**Agents:** `motion-auditor` then implementation

- Route-change treatment (curtain or View Transitions), consistent enter/exit
- Three-lens audit of every animation on the site (see the `design-motion` skill)
- Perf: no layout thrash, no long tasks from the lattice, `will-change` hygiene

### Sprint 6 — QA, a11y, performance, deploy
**Agent:** `qa-verifier`

- Every route × {375, 768, 1440} × {light, dark}: screenshots, zero console errors
- Keyboard traversal, focus order, `prefers-reduced-motion` pass
- Lighthouse / axe pass; fix what's real
- Vercel deploy, set `NEXT_PUBLIC_SITE_URL`, verify OG with a real crawler

---

## 4. Next-chat prompts

Paste the one for the sprint you're starting. Each is self-contained.

### → Sprint 1

```
Sprint 1 — Work section. Read docs/CONTEXT.md, docs/SPRINTS.md and
docs/DESIGN.md first, then build /work and /work/[slug].

Dispatch the work-curator agent for the case studies. Use ONLY facts from
src/content/projects.ts — metrics stay empty, invent nothing. Compose the
existing primitives (WorkList, Section, SectionTitle, RevealLines, Reveal);
don't create new ones without telling me why.

Every [slug] route must export generateStaticParams and generateMetadata
(params are Promises in Next 16). Add a scroll-linked progress hairline to the
case-study page as its signature move.

Review the agent's diff yourself, then verify in a real browser at 375/768/1440
in both themes with a clean console, and show me screenshots. Finish by
updating the Status block in docs/CONTEXT.md and giving me the Sprint 2 prompt.
```

### → Sprint 2

```
Sprint 2 — About + Services. Read docs/CONTEXT.md, docs/SPRINTS.md and
docs/DESIGN.md first.

Dispatch two narrative-designer agents in parallel: one for /about, one for
/services. /about uses profile.bio.long, the full ExperienceList with every CV
bullet, a skills matrix from skillGroups, plus education and languages.
/services uses CapabilityList detailed with each capability linking to its
evidence slugs.

Long-form editorial layout is the challenge here — asymmetric 12-column, the
Instrument Serif italic used no more than twice per page, generous measure.

Review both diffs, run both pages at 375/768/1440 in both themes, show
screenshots, update docs/CONTEXT.md Status, and give me the Sprint 3 prompt.
```

### → Sprint 3

```
Sprint 3 — Contact + Résumé. Read docs/CONTEXT.md, docs/SPRINTS.md and
docs/DESIGN.md first.

Dispatch the contact-engineer agent. /contact needs react-hook-form + zod v4
(z.email(), not z.string().email()), a Server Action, sonner toasts, a honeypot
and basic rate limiting. No email provider is configured — the action must fail
honestly with a mailto fallback rather than pretending to send. Ask me before
adding any email service.

/resume is the full CV as a web page that prints perfectly to A4 (globals.css
already has the @media print block). Move "Mouhannad Alkhodor 2026.pdf" into
public/ and link it for download.

Review, verify in a browser including an actual print preview, show screenshots,
update docs/CONTEXT.md Status, and give me the Sprint 4 prompt.
```

### → Sprint 4

```
Sprint 4 — Metadata, OG images, SEO, 404. Read docs/CONTEXT.md,
docs/SPRINTS.md and docs/DESIGN.md first.

Dispatch the seo-og-engineer agent: per-route generateMetadata, dynamic
opengraph-image.tsx via next/og (params are Promises in Next 16), sitemap.ts,
robots.ts, manifest.ts, JSON-LD Person + WebSite + CreativeWork per case study,
and a not-found.tsx that belongs to this design system.

OG images must use the site's own type and tokens — no generic gradient cards.

Review, verify the rendered OG images by loading their routes directly, show
screenshots, update docs/CONTEXT.md Status, and give me the Sprint 5 prompt.
```

### → Sprint 5

```
Sprint 5 — Motion polish and page transitions. Read docs/CONTEXT.md,
docs/SPRINTS.md and docs/DESIGN.md first.

Dispatch motion-auditor to run a three-lens audit over every animation on the
site (purpose / physics / performance), then implement its findings plus a
route-change treatment consistent with the Blueprint direction.

Hard constraints: curves come from src/lib/motion.ts, transform+opacity only,
prefers-reduced-motion must land on complete content, and the Lattice must not
produce long tasks.

Show before/after evidence, update docs/CONTEXT.md Status, and give me the
Sprint 6 prompt.
```

### → Sprint 6

```
Sprint 6 — QA, accessibility, performance, deploy. Read docs/CONTEXT.md,
docs/SPRINTS.md and docs/DESIGN.md first.

Dispatch qa-verifier for a full sweep: every route × {375, 768, 1440} ×
{light, dark}, zero console errors, keyboard traversal, focus order,
prefers-reduced-motion, and an axe/Lighthouse pass. Fix what's real, report
what isn't.

Then walk me through deploying to Vercel and setting NEXT_PUBLIC_SITE_URL.
Ask before pushing anything to a remote.

Finish with a final CONTEXT.md update and an honest verified-vs-assumed summary.
```
