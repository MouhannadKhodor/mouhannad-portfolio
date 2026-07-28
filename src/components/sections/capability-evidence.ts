import { experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import { capabilities } from "@/content/skills";

/**
 * /services' payoff: every capability's `evidence` (a list of slugs on
 * `Capability` in skills.ts) resolves to a real link instead of asserting
 * itself. A slug is either
 *  - an employment slug in experience.ts  → /about#<slug>
 *  - a project slug in projects.ts        → /work/<slug>
 *
 * This is a pure content lookup (no client state), so it lives here rather
 * than in the shared, client-side `CapabilityList` — that component only
 * renders what it is given.
 */
export type EvidenceLink = {
  label: string;
  href: string;
  kind: "role" | "project";
};

function resolveSlug(slug: string): EvidenceLink | null {
  const job = experience.find((entry) => entry.slug === slug);
  if (job) {
    return { label: job.company, href: `/about#${slug}`, kind: "role" };
  }

  const project = getProject(slug);
  if (project) {
    return { label: project.name, href: `/work/${slug}`, kind: "project" };
  }

  return null;
}

/**
 * Resolves every capability's evidence slugs. Unresolvable slugs are
 * dropped — never rendered as a dead link — but returned in `unresolved` so
 * the caller can report the content bug instead of silently swallowing it.
 */
export function buildEvidenceMap(): {
  map: Record<string, EvidenceLink[]>;
  unresolved: string[];
} {
  const map: Record<string, EvidenceLink[]> = {};
  const unresolved: string[] = [];

  for (const capability of capabilities) {
    const links: EvidenceLink[] = [];
    for (const slug of capability.evidence) {
      const resolved = resolveSlug(slug);
      if (resolved) {
        links.push(resolved);
      } else {
        unresolved.push(`${capability.id} → "${slug}"`);
      }
    }
    map[capability.id] = links;
  }

  return { map, unresolved };
}

/** Count of distinct roles/systems referenced across all capabilities. */
export function countUniqueEvidence(map: Record<string, EvidenceLink[]>) {
  const hrefs = new Set<string>();
  for (const links of Object.values(map)) {
    for (const link of links) hrefs.add(link.href);
  }
  return hrefs.size;
}
