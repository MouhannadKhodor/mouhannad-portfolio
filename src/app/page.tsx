import { featuredProjects } from "@/content/projects";
import { homeSections } from "@/content/site";
import { HeroIndex } from "@/components/sections/hero-index";
import { WorkList } from "@/components/sections/work-list";
import { CapabilityList } from "@/components/sections/capability-list";
import { ExperienceList } from "@/components/sections/experience-list";
import { Section, SectionTitle } from "@/components/ui/section";
import { ActionLink } from "@/components/ui/action";

export default function HomePage() {
  const [, work, caps, exp] = homeSections;

  return (
    <>
      <HeroIndex />

      <Section
        id="work"
        index={work.index}
        label={work.label}
        className="pt-24 md:pt-36"
      >
        <div className="mb-12 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <SectionTitle
            className="md:col-span-7"
            lines={["Four systems built", "end to end."]}
          />
          <p className="text-body-lg text-ink-muted md:col-span-4 md:col-start-9">
            Property, education, logistics and healthcare. Different domains, one
            recurring problem: information that has to stay accurate,
            permissioned and findable.
          </p>
        </div>

        <WorkList projects={featuredProjects} />

        <div className="mt-10">
          <ActionLink href="/work" variant="outline" arrow>
            All work
          </ActionLink>
        </div>
      </Section>

      <Section
        id="capabilities"
        index={caps.index}
        label={caps.label}
        className="pt-24 md:pt-36"
      >
        <div className="mb-12 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <SectionTitle
            className="md:col-span-7"
            lines={["What I'm brought in", "to do."]}
          />
          <p className="text-body-lg text-ink-muted md:col-span-4 md:col-start-9">
            Leading delivery, architecting the front end, and building the
            document, workflow and reporting systems the business actually runs
            on.
          </p>
        </div>

        <CapabilityList />

        <div className="mt-10">
          <ActionLink href="/services" variant="outline" arrow>
            How I work
          </ActionLink>
        </div>
      </Section>

      <Section
        id="experience"
        index={exp.index}
        label={exp.label}
        className="pt-24 md:pt-36"
      >
        <div className="mb-12 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <SectionTitle
            className="md:col-span-7"
            lines={["Where I've been", "doing it."]}
          />
        </div>

        <ExperienceList compact />

        <div className="mt-10 flex flex-wrap gap-3">
          <ActionLink href="/about" variant="outline" arrow>
            Full background
          </ActionLink>
          <ActionLink href="/resume" variant="bare">
            Read the résumé
          </ActionLink>
        </div>
      </Section>
    </>
  );
}
