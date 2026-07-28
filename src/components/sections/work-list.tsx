"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { blockIn } from "@/lib/motion";
import { Tag } from "@/components/ui/status-led";
import { RevealGroup } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Work index rendered as a LEDGER, not a card grid.
 *
 * Reasoning: a card grid of four screenshot-less projects reads as empty. A
 * ruled ledger — index, name, domain, year, stack — reads as a specification
 * and suits an engineer whose work is systems rather than visuals. On hover the
 * row lifts its own hairline and the title shifts toward the accent.
 */
export function WorkList({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  return (
    <RevealGroup className={cn("border-t border-rule", className)} each={0.07}>
      {projects.map((project) => (
        <motion.div key={project.slug} variants={blockIn} data-reveal>
          <Link
            href={`/work/${project.slug}`}
            className="group relative block border-b border-rule py-7 md:py-9"
          >
            {/* Hover wash — kept extremely subtle; the row is the interface. */}
            <span
              aria-hidden
              className="absolute inset-x-[-1.25rem] inset-y-0 -z-10 scale-y-95 bg-paper-raised opacity-0 transition-[opacity,transform] group-hover:scale-y-100 group-hover:opacity-100 md:inset-x-[-2.5rem]"
            />

            <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-3">
              <span aria-hidden className="meta col-span-2 md:col-span-1">
                {project.index}
              </span>

              <div className="col-span-10 md:col-span-5">
                <h3 className="flex items-baseline gap-2 text-h3 font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-signal">
                  {project.name}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 opacity-0 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </h3>
                <p className="mt-1.5 max-w-md text-body-sm text-ink-muted">
                  {project.tagline}
                </p>
              </div>

              <p className="col-span-6 md:col-span-2 meta">{project.domain}</p>

              <div className="col-span-6 flex flex-wrap gap-1.5 md:col-span-3 md:justify-end">
                {project.stack.slice(0, 3).map((s) => (
                  // The class is applied unconditionally on purpose: branching it
                  // on useReducedMotion() would differ from the server render and
                  // cause a hydration mismatch. The reduced-motion rule in
                  // globals.css already zeroes every transition duration.
                  <Tag
                    key={s}
                    className="transition-colors group-hover:border-rule-strong"
                  >
                    {s}
                  </Tag>
                ))}
              </div>

              <span aria-hidden className="meta col-span-12 md:col-span-1 md:text-right">
                {project.year}
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </RevealGroup>
  );
}
