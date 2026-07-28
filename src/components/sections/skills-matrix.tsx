"use client";

import { motion } from "motion/react";
import { skillGroups } from "@/content/skills";
import { blockIn } from "@/lib/motion";
import { RevealGroup } from "@/components/motion/reveal";
import { Tag } from "@/components/ui/status-led";
import { cn, pad } from "@/lib/utils";

/**
 * The six CV skill groups as a spec table — a mono index and label on the
 * left, the items as square tags on the right, one row per group. Rows with
 * hairline dividers read as a data sheet; a card grid or a bare cloud of tags
 * would not carry the labels that make it legible as a matrix.
 */
export function SkillsMatrix({ className }: { className?: string }) {
  return (
    <RevealGroup className={cn("border-t border-rule", className)} each={0.06}>
      {skillGroups.map((group, i) => (
        <motion.div
          key={group.label}
          variants={blockIn}
          data-reveal
          className="grid gap-x-8 gap-y-3 border-b border-rule py-6 md:grid-cols-12 md:py-7"
        >
          <div className="md:col-span-3">
            <span aria-hidden className="meta text-signal">
              {pad(i + 1)}
            </span>
            <h3 className="mt-2 text-body font-medium text-ink">
              {group.label}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5 md:col-span-9">
            {group.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </motion.div>
      ))}
    </RevealGroup>
  );
}
