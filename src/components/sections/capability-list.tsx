"use client";

import { motion } from "motion/react";
import { capabilities } from "@/content/skills";
import { blockIn } from "@/lib/motion";
import { RevealGroup } from "@/components/motion/reveal";
import { ActionLink } from "@/components/ui/action";
import { cn } from "@/lib/utils";

/** A capability's evidence, already resolved to a real href by the caller. */
export type CapabilityEvidenceLink = {
  label: string;
  href: string;
  kind: "role" | "project";
};

/**
 * Capabilities as a four-quadrant instrument panel. Each cell keeps the mono
 * index in the corner so the grid reads as a diagram rather than a feature list.
 */
export function CapabilityList({
  className,
  detailed = false,
  evidence,
}: {
  className?: string;
  /** /services shows deliverables; the home page shows only the summary. */
  detailed?: boolean;
  /**
   * Resolved evidence links, keyed by capability id. Opt-in — /services
   * passes this (see capability-evidence.ts); the home page omits it, so
   * this block never renders there and the card is unchanged.
   */
  evidence?: Record<string, CapabilityEvidenceLink[]>;
}) {
  return (
    <RevealGroup
      className={cn(
        "grid border-t border-l border-rule sm:grid-cols-2",
        className,
      )}
      each={0.07}
    >
      {capabilities.map((c) => {
        const links = evidence?.[c.id];
        const roles = links?.filter((l) => l.kind === "role") ?? [];
        const projectLinks = links?.filter((l) => l.kind === "project") ?? [];

        return (
          <motion.article
            key={c.id}
            variants={blockIn}
            data-reveal
            className="group relative border-b border-r border-rule p-6 md:p-8 lg:p-10"
          >
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <span aria-hidden className="meta text-signal">
                {c.index}
              </span>
              <span
                aria-hidden
                className="h-px flex-1 origin-right scale-x-0 bg-rule-strong transition-transform group-hover:scale-x-100"
              />
            </div>

            <h3 className="text-h3 font-medium tracking-[-0.02em] text-ink">
              {c.title}
            </h3>
            <p className="mt-3 max-w-sm text-body text-ink-muted">
              {detailed ? c.detail : c.summary}
            </p>

            {detailed && (
              <ul className="mt-6 space-y-2 border-t border-rule pt-5">
                {c.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex gap-3 text-body-sm text-ink-muted"
                  >
                    <span aria-hidden className="mt-2 size-1 shrink-0 bg-signal" />
                    {d}
                  </li>
                ))}
              </ul>
            )}

            {detailed && (roles.length > 0 || projectLinks.length > 0) && (
              <div className="mt-6 space-y-3 border-t border-rule pt-5">
                <p className="meta">Evidence</p>
                {roles.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="meta shrink-0 text-ink-faint">Role</span>
                    {roles.map((l) => (
                      <ActionLink key={l.href} href={l.href} variant="outline" size="sm" arrow>
                        {l.label}
                      </ActionLink>
                    ))}
                  </div>
                )}
                {projectLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="meta shrink-0 text-ink-faint">
                      Project
                    </span>
                    {projectLinks.map((l) => (
                      <ActionLink key={l.href} href={l.href} variant="outline" size="sm" arrow>
                        {l.label}
                      </ActionLink>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.article>
        );
      })}
    </RevealGroup>
  );
}
