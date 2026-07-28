import { Fragment } from "react";
import { profile } from "@/content/profile";
import { marqueeStack } from "@/content/skills";
import { yearsOfExperience } from "@/content/experience";
import { Lattice } from "@/components/motion/lattice";
import { Marquee } from "@/components/motion/marquee";
import { RevealLines, Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { ActionLink } from "@/components/ui/action";
import { StatusLed } from "@/components/ui/status-led";

/**
 * The home hero. This is the reference implementation for the whole site —
 * agents should match its density, rhythm and restraint.
 *
 * Structure: a 12-column spec sheet. Mono metadata pinned to the margins,
 * one enormous statement in the middle, one signal CTA, and a stack marquee
 * closing the block against a hairline.
 */
export function HeroIndex() {
  const years = yearsOfExperience();

  return (
    <section className="relative overflow-clip pt-16 md:pt-20" aria-label="Introduction">
      {/* Decorative field — the visual argument for the dashboard work. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(120%_85%_at_50%_0%,black,transparent_72%)]"
      >
        <Lattice />
      </div>

      <div className="shell relative pb-16 pt-12 md:pb-24 md:pt-20">
        {/* --- Top metadata strip ------------------------------------------- */}
        <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 md:mb-20">
          <StatusLed label={profile.availability.short} />
          <p className="meta">{profile.location}</p>
        </Reveal>

        {/* --- The statement ------------------------------------------------ */}
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-9">
            <RevealLines
              as="h1"
              className="text-mega font-medium text-ink [font-feature-settings:'ss01']"
              // Keys are required: this array crosses the server→client
              // boundary into RevealLines, and React validates element arrays.
              lines={[
                <Fragment key="l1">Enterprise</Fragment>,
                <Fragment key="l2">
                  systems,{" "}
                  <em className="font-display italic font-normal text-signal">
                    legible
                  </em>
                </Fragment>,
                <Fragment key="l3">by design.</Fragment>,
              ]}
            />
          </div>

          {/* Right margin: the spec-sheet column. */}
          <aside className="flex flex-col gap-8 md:col-span-3 md:pt-4">
            <Reveal delay={0.28}>
              <p className="meta mb-2">Role</p>
              <p className="text-body-sm text-ink">{profile.role}</p>
            </Reveal>
            <Reveal delay={0.34}>
              <p className="meta mb-2">Experience</p>
              <p className="text-body-sm text-ink">
                <span className="font-mono tabular-nums">{years}+</span> years,
                enterprise delivery
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="meta mb-2">Core</p>
              <ul className="space-y-1">
                {profile.focus.map((f) => (
                  <li key={f} className="text-body-sm text-ink-muted">
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>

        {/* --- Lead + actions ---------------------------------------------- */}
        <div className="mt-14 grid gap-x-8 gap-y-8 md:mt-20 md:grid-cols-12">
          {/* No `delay` — LCP element on the home route. */}
          <Reveal className="md:col-span-6 md:col-start-1">
            <p className="text-lead text-ink-muted">{profile.bio.short}</p>
          </Reveal>

          <Reveal
            delay={0.3}
            className="flex flex-wrap items-center gap-3 md:col-span-5 md:col-start-8 md:justify-end"
          >
            <Magnetic>
              <ActionLink href="/work" variant="signal" size="lg" arrow>
                Selected work
              </ActionLink>
            </Magnetic>
            <ActionLink href="/contact" variant="outline" size="lg">
              Get in touch
            </ActionLink>
          </Reveal>
        </div>
      </div>

      {/* --- Stack marquee, closing the hero block ------------------------- */}
      <div className="border-y border-rule bg-paper-sunken/40 py-4">
        <Marquee items={marqueeStack} speed={54} />
      </div>
    </section>
  );
}
