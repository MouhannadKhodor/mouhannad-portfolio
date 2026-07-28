import type { Metadata } from "next";
import { Fragment } from "react";
import { projects, projectDomains } from "@/content/projects";
import { navigation, site } from "@/content/site";
import { RevealLines, Reveal } from "@/components/motion/reveal";
import { WorkFilter } from "@/components/sections/work-filter";
import { Section } from "@/components/ui/section";
import { pad } from "@/lib/utils";

const title = "Work";
const description =
  "The full case-study ledger — property, education, logistics and healthcare systems, built end to end.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  // A child segment's `openGraph`/`twitter` object REPLACES the root's
  // wholesale (Next.js merges metadata shallowly per-key, not deep) — so
  // `siteName`/`locale`/`type` are repeated here rather than lost.
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/work",
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

/**
 * The full work ledger. A Server Component: the domain filter is client
 * state (`WorkFilter`), not `searchParams`, so this route still prerenders
 * statically — see `WorkFilter` for why.
 */
export default function WorkIndexPage() {
  const workNav = navigation.find((item) => item.href === "/work");

  return (
    <>
      <section
        className="relative overflow-clip pt-16 md:pt-20"
        aria-label="Work index"
      >
        <div className="shell relative pb-16 pt-12 md:pb-24 md:pt-20">
          <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 md:mb-16">
            <p className="meta">{workNav?.index ?? "01"} — Work</p>
            <p className="meta">{pad(projects.length)} systems on record</p>
          </Reveal>

          <div className="grid gap-x-8 gap-y-8 md:grid-cols-12">
            <RevealLines
              as="h1"
              className="text-h1 font-medium text-ink [font-feature-settings:'ss01'] md:col-span-7"
              lines={[
                <Fragment key="l1">The ledger,</Fragment>,
                <Fragment key="l2">complete.</Fragment>,
              ]}
            />
            {/* No `delay`: this paragraph is the measured LCP element on
                this route, and a delay pushes Largest Contentful Paint out by
                exactly its own length. */}
            <Reveal className="md:col-span-4 md:col-start-9 md:pt-3">
              <p className="text-body-lg text-ink-muted">
                Property, education, logistics and healthcare. Filter by
                domain, or read the full record below.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Section id="ledger" label="Full record" className="pt-24 md:pt-36">
        <WorkFilter projects={projects} domains={projectDomains} />
      </Section>
    </>
  );
}
