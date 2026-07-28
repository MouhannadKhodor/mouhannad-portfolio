"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/content/projects";
import { WorkList } from "@/components/sections/work-list";
import { ActionButton } from "@/components/ui/action";
import { cn } from "@/lib/utils";

/**
 * Client-state domain filter for the full work ledger.
 *
 * Why a new component rather than a prop on `WorkList`: `WorkList` is shared
 * with the home page and its signature/markup must stay byte-identical.
 * Filtering only ever narrows the `projects` array already accepted by
 * `WorkList`, so no change to that component is needed — this wrapper holds
 * the `useState` and passes a filtered slice down.
 *
 * Deliberately client state, not URL state (`searchParams`): reading
 * `searchParams` in the page would opt `/work` out of static rendering.
 */
export function WorkFilter({
  projects,
  domains,
  className,
}: {
  projects: Project[];
  domains: string[];
  className?: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  const filtered = useMemo(
    () => (active ? projects.filter((p) => p.domain === active) : projects),
    [projects, active],
  );

  return (
    <div className={className}>
      <div
        role="group"
        aria-label="Filter work by domain"
        // No bottom rule here on purpose: `WorkList` opens with its own
        // `border-t`, and carrying both left an empty ~56px band between two
        // parallel hairlines. The margin stays — the breathing room was right,
        // the duplicate rule wasn't.
        className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-3 md:mb-14"
      >
        <span aria-hidden className="meta">
          Filter
        </span>
        <ActionButton
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={active === null}
          onClick={() => setActive(null)}
          className={cn(active === null && "border-signal bg-signal-soft text-signal")}
        >
          All
        </ActionButton>
        {domains.map((domain) => (
          <ActionButton
            key={domain}
            type="button"
            variant="outline"
            size="sm"
            aria-pressed={active === domain}
            onClick={() => setActive(domain)}
            className={cn(
              active === domain && "border-signal bg-signal-soft text-signal",
            )}
          >
            {domain}
          </ActionButton>
        ))}
      </div>

      {/* The `key` is a correctness fix, not a nicety.
          `WorkList`'s RevealGroup drives its children with
          `whileInView` + `once: true`. Once it has fired it never
          re-propagates `visible`, so rows that mount afterwards — which is
          every row a filter change introduces — stay pinned at
          `blockIn.hidden` (opacity 0) forever, in the viewport, unreachable.
          Measured before the fix: All → Healthcare → Logistics → All left
          0 of 4 rows visible with the ledger blank. Reduced-motion users never
          saw it, because the globals.css override forces opacity 1.
          Re-keying remounts the group so the reveal runs for the new set. */}
      <WorkList key={active ?? "all"} projects={filtered} />

      {filtered.length === 0 && (
        <p className="border-b border-rule py-9 text-body text-ink-muted">
          No systems filed under this domain yet.
        </p>
      )}
    </div>
  );
}
