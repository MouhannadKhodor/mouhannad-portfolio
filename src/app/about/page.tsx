import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile, education, languages } from "@/content/profile";
import { navigation, site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { Reveal, RevealLines, RuleDraw } from "@/components/motion/reveal";
import { Section, SectionTitle, Accent } from "@/components/ui/section";
import { StatusLed } from "@/components/ui/status-led";
import { ExperienceList } from "@/components/sections/experience-list";
import { SkillsMatrix } from "@/components/sections/skills-matrix";

const aboutTitle = "About";
const aboutDescription = profile.headline;

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: { canonical: "/about" },
  // A child's openGraph/twitter object replaces the root's wholesale — see
  // src/app/work/page.tsx — so siteName/locale are repeated, not lost.
  openGraph: {
    type: "profile",
    locale: site.locale,
    url: "/about",
    siteName: site.name,
    title: aboutTitle,
    description: aboutDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: aboutTitle,
    description: aboutDescription,
  },
};

/**
 * Wraps one exact substring of a CV string in the display-serif accent. Used
 * sparingly (see docs/DESIGN.md §3) — never alters the underlying fact, only
 * how one phrase of it is set.
 */
function withAccent(text: string, phrase: string): ReactNode {
  const i = text.indexOf(phrase);
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <Accent>{phrase}</Accent>
      {text.slice(i + phrase.length)}
    </>
  );
}

export default function AboutPage() {
  const aboutNav = navigation.find((item) => item.href === "/about");

  return (
    <>
      {/* --- Hero ------------------------------------------------------------ */}
      <section className="relative overflow-clip pt-16 md:pt-20" aria-label="About introduction">
        <div className="shell relative pb-16 pt-12 md:pb-24 md:pt-20">
          <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 md:mb-16">
            <p className="meta">{aboutNav?.index ?? "02"} — About</p>
            <StatusLed label={profile.availability.short} />
          </Reveal>

          <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <RevealLines
                as="h1"
                className="text-h1 font-medium text-ink [font-feature-settings:'ss01']"
                lines={["The long", "version."]}
              />
              {/* No `delay` — LCP element. See work/page.tsx. */}
              <Reveal className="mt-6 max-w-prose">
                <p className="text-lead text-ink-muted">
                  {withAccent(profile.headline, "legible")}
                </p>
              </Reveal>
            </div>

            {/* Right margin: spec column, tight against the headline. */}
            <aside className="flex flex-col gap-8 md:col-span-4 md:col-start-9 md:pt-3">
              <Reveal delay={0.24}>
                <p className="meta mb-2">Role</p>
                <p className="text-body-sm text-ink">{profile.role}</p>
              </Reveal>
              <Reveal delay={0.28}>
                <p className="meta mb-2">Location</p>
                <p className="text-body-sm text-ink">{profile.location}</p>
              </Reveal>
              <Reveal delay={0.34}>
                <p className="meta mb-2">Availability</p>
                <p className="text-body-sm text-ink">
                  {profile.availability.label}
                </p>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* --- Profile — the CV summary, unabridged ----------------------------- */}
      <Section id="profile" index="01" label="Profile" className="pt-24 md:pt-36">
        <div className="mb-12 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <SectionTitle
            className="md:col-span-7"
            lines={["The person", "behind the systems."]}
          />
          <Reveal delay={0.12} className="md:col-span-4 md:col-start-9 md:pt-3">
            <p className="meta mb-3">Focus</p>
            <ul className="space-y-1.5">
              {profile.focus.map((f) => (
                <li key={f} className="text-body-sm text-ink-muted">
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="grid gap-x-8 md:grid-cols-12">
          <div className="space-y-6 md:col-span-7">
            {profile.bio.long.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="max-w-prose text-body-lg text-ink-muted">
                  {i === 1 ? withAccent(paragraph, "the interface") : paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* --- Skill matrix — the CV's skill groups, as a spec table ------------ */}
      <Section id="skills" index="02" label="Skill Matrix" className="pt-24 md:pt-36">
        <div className="mb-12 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <SectionTitle
            className="md:col-span-7"
            lines={["The stack,", "grouped as it's used."]}
          />
          <Reveal delay={0.12} className="md:col-span-4 md:col-start-9 md:pt-3">
            <p className="text-body-lg text-ink-muted">
              {skillGroups.length} groups, straight from the CV — frontend
              through process.
            </p>
          </Reveal>
        </div>

        <SkillsMatrix />
      </Section>

      {/* --- Experience — the full record, every bullet ----------------------- */}
      <Section id="experience" index="03" label="Experience" className="pt-24 md:pt-36">
        <div className="mb-12 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <SectionTitle
            className="md:col-span-7"
            lines={["Every role,", "unabridged."]}
          />
          <Reveal delay={0.12} className="md:col-span-4 md:col-start-9 md:pt-3">
            <p className="text-body-lg text-ink-muted">
              The full record — every responsibility, at every employer, as the
              CV states it.
            </p>
          </Reveal>
        </div>

        <ExperienceList compact={false} />
      </Section>

      {/* --- Credentials — a closing spec band, not two lonely sections ------- */}
      <section className="pt-24 md:pt-36" aria-label="Education and languages">
        <div className="shell">
          <RuleDraw className="mb-10 md:mb-12" />
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
            <Reveal className="md:col-span-6">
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
            </Reveal>

            <Reveal delay={0.08} className="md:col-span-4 md:col-start-9">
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
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
