import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, projectNeighbours, projects } from "@/content/projects";
import { site } from "@/content/site";
import { RevealLines, Reveal } from "@/components/motion/reveal";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ApproachSteps } from "@/components/sections/approach-steps";
import { Section } from "@/components/ui/section";
import { ActionLink } from "@/components/ui/action";
import { Tag } from "@/components/ui/status-led";
import { CreativeWorkJsonLd } from "@/components/json-ld";
import { pad } from "@/lib/utils";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const url = `/work/${project.slug}`;
  const title = project.title;
  const description = project.tagline;

  return {
    title,
    description,
    alternates: { canonical: url },
    // See src/app/work/page.tsx — a child's openGraph/twitter replaces the
    // root's wholesale, so siteName/locale are repeated, not lost.
    openGraph: {
      type: "article",
      locale: site.locale,
      url,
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
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = projectNeighbours(project.slug);

  return (
    <ScrollProgress>
      <CreativeWorkJsonLd project={project} />

      {/* --- Hero header ---------------------------------------------------- */}
      <section
        className="relative overflow-clip pt-16 md:pt-20"
        aria-label={`${project.name} case study`}
      >
        <div className="shell relative pb-16 pt-12 md:pb-24 md:pt-20">
          <Reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4 md:mb-16">
            <ActionLink href="/work" variant="bare">
              All work
            </ActionLink>
            <p className="meta">Case study</p>
          </Reveal>

          <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <RevealLines
                as="h1"
                className="text-h1 font-medium text-ink [font-feature-settings:'ss01']"
                lines={[<Fragment key="name">{project.name}</Fragment>]}
              />
              {/* No `delay` — LCP element. See work/page.tsx. */}
              <Reveal>
                <p className="mt-6 max-w-prose text-lead text-ink-muted">
                  {project.tagline}
                </p>
              </Reveal>
            </div>

            {/* Right margin: the spec-sheet column — mirrors HeroIndex's aside. */}
            <aside className="flex flex-col gap-8 md:col-span-4 md:pt-3">
              <Reveal delay={0.26}>
                <p className="meta mb-2">Index</p>
                <p className="font-mono text-body-sm tabular-nums text-ink">
                  {project.index}{" "}
                  <span className="text-ink-faint">
                    / {pad(projects.length)}
                  </span>
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="meta mb-2">Domain</p>
                <p className="text-body-sm text-ink">{project.domain}</p>
              </Reveal>
              <Reveal delay={0.34}>
                <p className="meta mb-2">Year</p>
                <p className="font-mono text-body-sm tabular-nums text-ink">
                  {project.year}
                </p>
              </Reveal>
              <Reveal delay={0.38}>
                <p className="meta mb-2">Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* --- Problem ---------------------------------------------------------- */}
      <Section id="problem" label="Problem" className="pt-24 md:pt-36">
        <div className="grid gap-x-8 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <p className="max-w-prose text-lead text-ink-muted">
              {project.problem}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* --- Approach — numbered; the numerals are the visual device here. --- */}
      <Section id="approach" label="Approach" className="pt-24 md:pt-36">
        <ApproachSteps steps={project.approach} />
      </Section>

      {/* --- Outcome ------------------------------------------------------------ */}
      <Section id="outcome" label="Outcome" className="pt-24 md:pt-36">
        <div className="grid gap-x-8 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <p className="max-w-prose text-lead text-ink-muted">
              {project.outcome}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* --- Prev / next ---------------------------------------------------- */}
      <Section className="pt-24 md:pt-36">
        {prev && next && (
          <nav aria-label="More work" className="border-t border-rule">
            <div className="grid divide-y divide-rule md:grid-cols-2 md:divide-x md:divide-y-0">
              <Link
                href={`/work/${prev.slug}`}
                className="group flex flex-col gap-3 py-10 md:pr-10"
              >
                <span className="meta">Previous</span>
                <span className="text-h3 font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-signal">
                  {prev.name}
                </span>
              </Link>
              <Link
                href={`/work/${next.slug}`}
                className="group flex flex-col gap-3 py-10 md:items-end md:pl-10 md:text-right"
              >
                <span className="meta">Next</span>
                <span className="flex items-center gap-2 text-h3 font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-signal">
                  {next.name}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 opacity-0 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </span>
              </Link>
            </div>
          </nav>
        )}
      </Section>
    </ScrollProgress>
  );
}
