# DEPLOY.md — shipping this site to Vercel

> Target: **Vercel** (zero-config for Next.js 16). Nothing about the deploy is
> exotic; the two things that will actually bite you are in §2 and §5.

---

## 1. Preconditions

**The repository is not deploy-ready yet.** As of Sprint 6:

```
git log --oneline      → 86939ac  "Initial commit from Create Next App"  (one commit)
git remote -v          → (empty — no remote configured)
git status --porcelain → 27 entries
```

Every line of Sprints 0–5 — the whole site — is **uncommitted**, and there is no
remote. So before a git-connected deploy there is real work: commit the site,
create the remote, push. Both are decisions for Mouhannad, not for an agent, and
nothing here pushes anything on its own.

Versions are **pinned exactly** in `package.json` (`next: 16.2.12`,
`react`/`react-dom: 19.2.4`, `eslint-config-next: 16.2.12`) and
`package-lock.json` is committed, so Vercel's `npm ci` reproduces this build
byte-for-byte. **Keep them pinned** — see §5.

---

## 2. `NEXT_PUBLIC_SITE_URL` is a BUILD-TIME variable

This is the one detail people get wrong.

`src/content/site.ts` reads it at module scope:

```ts
url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://mouhannad.dev",
```

`site.url` then feeds `metadataBase` in `src/app/layout.tsx`, and from there every
canonical URL, every `og:url`, every `og:image` URL, `sitemap.xml` and
`robots.txt`. All of those routes are **prerendered at build time** (26/26 static),
and `NEXT_PUBLIC_*` values are **inlined by the bundler**.

Consequences:

1. The variable must exist **before the build runs**, not just at request time.
2. Changing it in the Vercel dashboard does **nothing** to an existing
   deployment. You must **redeploy**.
3. If you forget it, the placeholder domain is silently baked in. Verified
   against the current local production build:

   ```
   <link rel="canonical" href="https://mouhannad.dev"/>
   <meta property="og:url" content="https://mouhannad.dev"/>
   <meta property="og:image" content="https://mouhannad.dev/opengraph-image?…"/>
   sitemap.xml → <loc>https://mouhannad.dev</loc>
   robots.txt  → Sitemap: https://mouhannad.dev/sitemap.xml
   ```

   Those are absolute URLs pointing at a domain nobody owns. Social previews and
   canonicals would all be wrong while the site itself looked perfect.

Set it with **no trailing slash** (the code strips one anyway) and **with the
scheme**: `https://mouhannad.dev`.

---

## 3. Path A — git-connected (recommended)

Vercel rebuilds on every push and gives you preview deployments per branch. This
is the right long-term setup.

```bash
# 1. Commit the site (nothing is committed yet — see §1)
git add -A
git status                     # read it before committing
git commit -m "Portfolio: sprints 0-6"

# 2. Create the remote and push  ← ASK FIRST; this publishes the repo
gh repo create <name> --private --source=. --remote=origin
git push -u origin main
```

Then in the Vercel dashboard: **Add New → Project → import the repo**. Framework
preset auto-detects as Next.js; build command, output dir and install command all
stay default.

**Before clicking Deploy**, add the environment variable in the same screen:

| Key | Value | Environments |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://<your-domain>` | Production, Preview, Development |

Adding it *before* the first build saves you an immediate redeploy.

If the real domain isn't chosen yet, deploy once, take the
`<project>.vercel.app` URL Vercel assigns, set that as the value, and redeploy.
It is better to be correct about a temporary domain than wrong about a permanent
one.

---

## 4. Path B — CLI direct (no remote needed)

Useful to get a live URL today without publishing a repo. Verified present here:
**Vercel CLI 41.6.2**.

```bash
vercel login
vercel link                                        # creates/links the project
vercel env add NEXT_PUBLIC_SITE_URL production     # paste the value when prompted
vercel env add NEXT_PUBLIC_SITE_URL preview
vercel env ls                                      # confirm it landed
vercel deploy                                      # preview build — check it first
vercel deploy --prod                               # production
```

`vercel env pull .env.local` brings the same values down for local runs.

Two environment notes for **this** machine:

- The `vercel` on `PATH` is the **Windows** binary reached through WSL interop
  (`/mnt/c/Users/ProUser/AppData/Roaming/npm/vercel`). It reports a version fine,
  but a Windows binary uploading from a Linux path is a known friction point.
  If it misbehaves, install the Linux CLI inside WSL: `npm i -g vercel`.
- 41.6.2 is not current. `vercel curl` / `vercel logs --deployment` (handy for
  §5) may be missing; upgrade if you want them.

---

## 5. Post-deploy verification — do not skip these three

### 5a. Route transitions must still work

`next.config.ts` sets `experimental.viewTransition: true`. Sprint 5's gotcha 17
is the reason this needs a real check:

> React's `ViewTransition` **type-checks** against stable `react@19.2.4` but is
> `undefined` at runtime there. It only exists in the canary React that Next
> bundles. `tsc` passing proves nothing.

So the transition works **because** of the exact Next version resolved at build
time. On a deployed build:

1. Open the site, navigate `/` → `/work` → `/about` by clicking.
2. Confirm the *withdraw / seat* exchange runs (old page lifts and fades over
   120ms, new page settles over 420ms after a 120ms delay).
3. Confirm no console error.

If transitions are dead on Vercel but alive locally, the cause is almost always a
different Next version being resolved — check the build log's installed version
against `16.2.12`. **Do not un-pin `next` to "get the latest fix".** An
`experimental.*` flag is unstable by definition; re-verify in a browser after any
deliberate Next upgrade, and revert if the exchange breaks.

### 5b. The absolute URLs must be the real domain

```bash
curl -s https://<domain>/ | grep -E 'og:url|og:image|canonical'
curl -s https://<domain>/sitemap.xml | head
curl -s https://<domain>/robots.txt
```

Every one must show the deployed domain, not `https://mouhannad.dev`. If any
still shows the placeholder, the env var was missing at **build** time (§2) —
fix it and redeploy.

### 5c. OG images with a real crawler

The 7 dynamic `next/og` cards were verified as real PNG bytes locally, but social
platforms fetch them over the public internet and cache aggressively.

- Facebook Sharing Debugger → `developers.facebook.com/tools/debug/`
- X Card Validator, or LinkedIn Post Inspector
- Or just `curl -I https://<domain>/opengraph-image` and check
  `content-type: image/png` and a `200`.

Do this **once the final domain is live**, and re-scrape after any change — the
platforms cache by URL and will happily serve a stale card for days.

---

## 6. What is intentionally not configured

- **No custom domain yet.** `site.url` is still a placeholder and is one of the
  four open **NEEDS-CONFIRMATION** items in `docs/CONTEXT.md`.
- **No analytics.** Adding `@vercel/analytics` is a one-line change if wanted;
  it was not added speculatively.
- **No CI.** The gate is `npx tsc --noEmit && npm run lint && npm run build`
  plus the Playwright sweep, run by hand. Vercel's own build acts as a
  build-level CI once connected.
- **No email provider**, so `/contact` degrades honestly to a `mailto:`
  fallback. This is deliberate — see the Sprint 3 notes in `docs/CONTEXT.md`.
  Its in-memory rate limiter does **not** survive serverless invocations, and
  will be effectively inert on Vercel. It was always a courtesy guard, not a
  security control.
