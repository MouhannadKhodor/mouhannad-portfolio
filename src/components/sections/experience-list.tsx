"use client";

import { motion } from "motion/react";
import { experience } from "@/content/experience";
import { blockIn } from "@/lib/motion";
import { RevealGroup } from "@/components/motion/reveal";
import { Tag } from "@/components/ui/status-led";
import { cn } from "@/lib/utils";

/**
 * Experience as a timeline rail. The rail is a single hairline with a node per
 * role; the current role's node is the signal colour, so "where he is now" is
 * readable at a glance without a badge.
 *
 * `compact` (home page) shows the one-line summary. Full (/about) shows every
 * CV bullet — those bullets are the substance and should not be truncated there.
 */
export function ExperienceList({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <RevealGroup className={cn("relative", className)} each={0.08}>
      {/* The rail. */}
      <span
        aria-hidden
        className="absolute left-[3px] top-2 bottom-2 hidden w-px bg-rule md:block"
      />

      {experience.map((job) => {
        const current = job.end === null;

        return (
          <motion.article
            key={job.slug}
            // Anchor target: /services links each capability's `evidence` slug
            // at the exact role that proves it (/about#axis-software-solutions).
            id={job.slug}
            variants={blockIn}
            data-reveal
            className="relative scroll-mt-28 border-b border-rule py-8 last:border-b-0 md:pl-10"
          >
            {/* Node on the rail. */}
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-[2.35rem] hidden size-[7px] rounded-full md:block",
                current
                  ? "bg-signal ring-4 ring-signal-soft"
                  : "bg-ink-faint",
              )}
            />

            <div className="grid gap-x-8 gap-y-4 md:grid-cols-12">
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
                {compact ? (
                  <p className="text-body text-ink-muted">{job.summary}</p>
                ) : (
                  <ul className="space-y-3">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-body text-ink-muted">
                        <span
                          aria-hidden
                          className="mt-[0.65rem] size-1 shrink-0 bg-signal"
                        />
                        <span className="max-w-prose">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </RevealGroup>
  );
}
