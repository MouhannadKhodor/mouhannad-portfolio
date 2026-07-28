import type { Metadata } from "next";
import { Fragment } from "react";
import { capabilities } from "@/content/skills";
import { navigation, site } from "@/content/site";
import { RevealLines, Reveal } from "@/components/motion/reveal";
import { CapabilityList } from "@/components/sections/capability-list";
import {
  buildEvidenceMap,
  countUniqueEvidence,
} from "@/components/sections/capability-evidence";
import { Section, SectionTitle, Accent } from "@/components/ui/section";
import { ActionLink } from "@/components/ui/action";
import { pad } from "@/lib/utils";

const servicesTitle = "Services";
const servicesDescription = `${capabilities.map((c) => c.title).join(" · ")}. Every capability links to the role or system that proves it.`;

export const metadata: Metadata = {
  title: servicesTitle,
  description: servicesDescription,
  alternates: { canonical: "/services" },
  // A child's openGraph/twitter object replaces the root's wholesale — see
  // src/app/work/page.tsx — so siteName/locale are repeated, not lost.
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/services",
    siteName: site.name,
    title: servicesTitle,
    description: servicesDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: servicesTitle,
    description: servicesDescription,
  },
};

/**
 * The four capabilities as a spec sheet with receipts: `CapabilityList`
 * (detailed) renders the deliverables, and every card closes with the
 * employment or project that actually produced it — resolved by
 * `buildEvidenceMap` against experience.ts / projects.ts, not asserted.
 *
 * Server Component: evidence resolution is a pure content lookup, no client
 * state needed. `unresolved` slugs are logged rather than swallowed — see
 * capability-evidence.ts.
 */
export default function ServicesPage() {
  const servicesNav = navigation.find((item) => item.href === "/services");
  const { map: evidenceMap, unresolved } = buildEvidenceMap();

  if (unresolved.length > 0) {
    console.warn(
      `[services] evidence slug(s) failed to resolve: ${unresolved.join(", ")}`,
    );
  }

  const recordCount = countUniqueEvidence(evidenceMap);

  return (
    <>
      {/* --- Hero header ---------------------------------------------------- */}
      <section
        className="relative overflow-clip pt-16 md:pt-20"
        aria-label="Services introduction"
      >
        <div className="shell relative pb-16 pt-12 md:pb-24 md:pt-20">
          <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 md:mb-16">
            <p className="meta">{servicesNav?.index ?? "03"} — Services</p>
            <p className="meta">{pad(recordCount)} roles &amp; systems referenced</p>
          </Reveal>

          <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
            <RevealLines
              as="h1"
              className="text-h1 font-medium text-ink [font-feature-settings:'ss01'] md:col-span-7"
              lines={[
                <Fragment key="l1">Capability,</Fragment>,
                <Fragment key="l2">with proof.</Fragment>,
              ]}
            />

            {/* Right margin: the spec-sheet column. */}
            <aside className="flex flex-col gap-8 md:col-span-4 md:col-start-9 md:pt-3">
              <Reveal delay={0.26}>
                <p className="meta mb-2">Reading this page</p>
                <p className="text-body-sm text-ink-muted">
                  Every deliverable below links to where it happened. No
                  packages, no pricing — just the record.
                </p>
              </Reveal>
            </aside>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-8 md:mt-20 md:grid-cols-12">
            <Reveal delay={0.2} className="md:col-span-6 md:col-start-1">
              <p className="max-w-prose text-lead text-ink-muted">
                Four things I&apos;m brought in to lead inside a product
                team — each one backed by the role or system where it
                actually <Accent>shipped</Accent>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Capabilities ----------------------------------------------------- */}
      <Section
        id="capabilities"
        label="Capabilities"
        className="pt-24 md:pt-36"
      >
        <div className="mb-12 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <SectionTitle
            className="md:col-span-6"
            lines={["The four things", "I actually do."]}
          />
          <p className="text-body-lg text-ink-muted md:col-span-4 md:col-start-9">
            Same shape for every card: what it is, what it produces, and the
            proof underneath it.
          </p>
        </div>

        <CapabilityList detailed evidence={evidenceMap} />
      </Section>

      {/* --- Contact --------------------------------------------------------- */}
      <Section className="pt-24 md:pt-36 pb-24 md:pb-36">
        <div className="grid gap-x-8 gap-y-8 border-t border-rule pt-10 md:grid-cols-12 md:pt-14">
          <Reveal className="md:col-span-7">
            <p className="max-w-prose text-lead text-ink-muted">
              None of this is a pitch on its own — if one of these matches
              what you&apos;re building, the next step is a{" "}
              <Accent>conversation</Accent>.
            </p>
          </Reveal>
          <Reveal
            delay={0.12}
            className="flex flex-wrap items-start gap-3 md:col-span-4 md:col-start-9 md:justify-end"
          >
            <ActionLink href="/contact" variant="signal" size="lg" arrow>
              Get in touch
            </ActionLink>
            <ActionLink href="/resume" variant="outline" size="lg">
              Read the résumé
            </ActionLink>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
