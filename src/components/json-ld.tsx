import { site } from "@/content/site";
import { profile, socials, education } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import type { Project } from "@/content/projects";

/**
 * Structured data — Server Components only, rendered as
 * `<script type="application/ld+json">`. Every field here traces to
 * `src/content/*`; nothing is invented (no `award`, `rating`, or `worksFor`
 * that isn't sourced — see `docs/CONTEXT.md` / CLAUDE.md "never invent a
 * fact").
 */

function jsonLd(data: unknown) {
  // `data` is always our own typed content, never user input — safe to
  // serialise directly into a script tag.
  return { __html: JSON.stringify(data) };
}

/**
 * `Person` (Mouhannad himself) + `WebSite` (this portfolio), linked via
 * `@graph` so the site's `publisher`/`author` points at the same node
 * instead of duplicating the facts. Rendered once, site-wide — see
 * `src/app/layout.tsx`.
 */
export function PersonAndWebsiteJsonLd() {
  const [addressLocality, addressCountry] = profile.location
    .split(",")
    .map((part) => part.trim());

  const sameAs = socials
    .filter((s) => s.href.startsWith("http"))
    .map((s) => s.href);

  const knowsAbout = skillGroups.flatMap((group) => group.items);

  const alumniOf = education.map((ed) => ({
    "@type": "EducationalOrganization",
    name: ed.institution,
    address: {
      "@type": "PostalAddress",
      addressLocality: ed.location,
    },
  }));

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: profile.name,
        jobTitle: profile.role,
        url: site.url,
        email: profile.email,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality,
          addressCountry,
        },
        sameAs,
        knowsAbout,
        alumniOf,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: site.url,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": `${site.url}/#person` },
        author: { "@id": `${site.url}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLd(graph)}
    />
  );
}

/** `CreativeWork` for a single case study — rendered on `/work/[slug]`. */
export function CreativeWorkJsonLd({ project }: { project: Project }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${site.url}/work/${project.slug}#creativework`,
    name: project.title,
    description: project.tagline,
    url: `${site.url}/work/${project.slug}`,
    dateCreated: project.year,
    keywords: project.stack.join(", "),
    genre: project.domain,
    author: { "@id": `${site.url}/#person` },
    isPartOf: { "@id": `${site.url}/#website` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLd(data)}
    />
  );
}
