import type { Metadata } from "next";
import { education, languages, profile, socials } from "@/content/profile";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { navigation, site } from "@/content/site";
import { ActionLink } from "@/components/ui/action";
import { Tag } from "@/components/ui/status-led";
import { PrintButton } from "@/components/sections/print-button";
import { cn, pad } from "@/lib/utils";

const resumeTitle = "Résumé";
const resumeDescription = `${profile.name} — ${profile.role}. Full experience, projects, education and skills, with a PDF download.`;

export const metadata: Metadata = {
  title: resumeTitle,
  description: resumeDescription,
  alternates: { canonical: "/resume" },
  // A child's openGraph/twitter object replaces the root's wholesale — see
  // src/app/work/page.tsx — so siteName/locale are repeated, not lost.
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/resume",
    siteName: site.name,
    title: resumeTitle,
    description: resumeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: resumeTitle,
    description: resumeDescription,
  },
};

/**
 * The full CV as a page, AND a document that has to print correctly on A4.
 *
 * Deliberately NOT built from `Section` / `SectionTitle` / `Reveal` /
 * `RevealLines` / `RevealGroup` (the primitives every other page uses).
 * Those gate content behind `opacity: 0` until scrolled into view via
 * Framer Motion's `whileInView`, and `globals.css` only forces that content
 * visible for `prefers-reduced-motion` — there is no equivalent override for
 * `@media print`, and this route may not add one. A visitor who opens
 * `/resume` and prints immediately, without scrolling the whole page first,
 * would get a page with everything below the fold still invisible.
 *
 * A résumé is a document, not a scroll story, so the loss is purely
 * cosmetic: every heading/row below is styled with the exact same tokens and
 * type scale as the rest of the site (hairlines, mono meta labels, the
 * closed type scale), just rendered immediately instead of revealed. See the
 * sprint report for the full reasoning — this is called out as a judgement
 * call for review.
 */
export default function ResumePage() {
  const resumeNav = navigation.find((item) => item.href === "/resume");
  const linkedin = socials.find((s) => s.label === "LinkedIn");

  return (
    <article className="shell pb-24 pt-16 md:pb-36 md:pt-20">
      {/* --- Masthead --------------------------------------------------------- */}
      <header>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
          <p className="meta">{resumeNav?.index ?? "04"} — Résumé</p>
          <div className="flex flex-wrap gap-3" data-print-hide>
            <ActionLink
              href="/mouhannad-alkhodor-cv.pdf"
              download="mouhannad-alkhodor-cv.pdf"
              variant="outline"
              size="sm"
            >
              Download PDF
            </ActionLink>
            <PrintButton />
          </div>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <h1 className="text-h1 font-medium tracking-[-0.03em] text-ink [font-feature-settings:'ss01']">
              {profile.name}
            </h1>
            <p className="mt-3 text-lead text-ink-muted">{profile.role}</p>
          </div>

          <div className="flex flex-col gap-2 text-body-sm md:col-span-4 md:col-start-9 md:items-end md:text-right">
            <p className="text-ink">{profile.location}</p>
            <a
              href={`mailto:${profile.email}`}
              className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-signal"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phoneHref}`}
              className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-signal"
            >
              {profile.phone}
            </a>
            {linkedin && (
              <a
                href={linkedin.href}
                className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-signal"
              >
                {linkedin.handle}
              </a>
            )}
          </div>
        </div>

        <p className="mt-8 max-w-prose text-body-lg text-ink-muted">
          {profile.headline}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {profile.focus.map((f) => (
            <Tag key={f}>{f}</Tag>
          ))}
        </div>
      </header>

      {/* --- Profile ------------------------------------------------------------ */}
      <section aria-labelledby="resume-profile" className="mt-16 md:mt-24">
        <div className="mb-6 flex items-baseline gap-4 border-b border-rule pb-3">
          <span aria-hidden className="meta text-signal">
            01
          </span>
          <h2 id="resume-profile" className="meta">
            Profile
          </h2>
        </div>
        <div className="space-y-4">
          {profile.bio.long.map((paragraph, i) => (
            <p key={i} className="max-w-prose text-body text-ink-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* --- Experience — every bullet, every role ------------------------------- */}
      <section aria-labelledby="resume-experience" className="mt-16 md:mt-24">
        <div className="mb-6 flex items-baseline gap-4 border-b border-rule pb-3">
          <span aria-hidden className="meta text-signal">
            02
          </span>
          <h2 id="resume-experience" className="meta">
            Experience
          </h2>
        </div>

        <div>
          {experience.map((job) => (
            <article
              key={job.slug}
              id={job.slug}
              className="break-inside-avoid border-b border-rule py-8 first:pt-0 last:border-b-0"
            >
              <div className="grid gap-x-8 gap-y-3 md:grid-cols-12">
                <header className="md:col-span-4">
                  <p className="meta mb-2">{job.period}</p>
                  <h3 className="text-h3 font-medium tracking-[-0.02em] text-ink">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-body-sm text-ink-muted">
                    {job.role}
                    <span className="text-ink-faint">
                      {" "}
                      &middot; {job.engagement} &middot; {job.location}
                    </span>
                  </p>
                </header>

                <div className="md:col-span-8">
                  <ul className="space-y-3">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-body text-ink-muted">
                        <span aria-hidden className="mt-[0.65rem] size-1 shrink-0 bg-signal" />
                        <span className="max-w-prose">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* --- Projects ------------------------------------------------------------ */}
      <section aria-labelledby="resume-projects" className="mt-16 md:mt-24">
        <div className="mb-6 flex items-baseline gap-4 border-b border-rule pb-3">
          <span aria-hidden className="meta text-signal">
            03
          </span>
          <h2 id="resume-projects" className="meta">
            Projects
          </h2>
        </div>

        <div>
          {projects.map((project) => (
            <article
              key={project.slug}
              id={project.slug}
              className="break-inside-avoid border-b border-rule py-8 first:pt-0 last:border-b-0"
            >
              <div className="grid gap-x-8 gap-y-3 md:grid-cols-12">
                <header className="md:col-span-4">
                  <p className="meta mb-2">
                    {project.domain} &middot; {project.year}
                  </p>
                  <h3 className="text-h3 font-medium tracking-[-0.02em] text-ink">
                    {project.name}
                  </h3>
                  <p className="mt-1 max-w-prose text-body-sm text-ink-muted">
                    {project.tagline}
                  </p>
                </header>

                <div className="md:col-span-8">
                  <ul className="space-y-3">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-body text-ink-muted">
                        <span aria-hidden className="mt-[0.65rem] size-1 shrink-0 bg-signal" />
                        <span className="max-w-prose">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* --- Education & Languages ------------------------------------------------ */}
      <section
        aria-labelledby="resume-credentials"
        className="mt-16 md:mt-24"
      >
        <div className="mb-6 flex items-baseline gap-4 border-b border-rule pb-3">
          <span aria-hidden className="meta text-signal">
            04
          </span>
          <h2 id="resume-credentials" className="meta">
            Education &amp; Languages
          </h2>
        </div>

        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="meta mb-4">Education</p>
            <ul className="space-y-4">
              {education.map((ed) => (
                <li
                  key={ed.credential}
                  className="flex flex-col gap-1 border-b border-rule pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <div>
                    <p className="max-w-prose text-body text-ink">
                      {ed.credential}
                    </p>
                    <p className="mt-1 text-body-sm text-ink-muted">
                      {ed.institution} &middot; {ed.location}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-body-sm tabular-nums text-ink-faint">
                    {ed.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="meta mb-4">Languages</p>
            <ul className="space-y-2">
              {languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-baseline justify-between gap-4 border-b border-rule pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="text-body-sm text-ink">{l.name}</span>
                  <span className="meta">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --- Skills --------------------------------------------------------------- */}
      <section aria-labelledby="resume-skills" className="mt-16 md:mt-24">
        <div className="mb-6 flex items-baseline gap-4 border-b border-rule pb-3">
          <span aria-hidden className="meta text-signal">
            05
          </span>
          <h2 id="resume-skills" className="meta">
            Skills
          </h2>
        </div>

        <div>
          {skillGroups.map((group, i) => (
            <div
              key={group.label}
              className={cn(
                "grid gap-x-8 gap-y-3 border-b border-rule py-6 md:grid-cols-12",
                i === 0 && "pt-0",
              )}
            >
              <div className="md:col-span-3">
                <span aria-hidden className="meta text-signal">
                  {pad(i + 1)}
                </span>
                <h3 className="mt-2 text-body font-medium text-ink">
                  {group.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5 md:col-span-9">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
