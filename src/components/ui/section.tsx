import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { RevealLines, RuleDraw } from "@/components/motion/reveal";

/**
 * Every major section on the site uses this. It is what makes the pages read as
 * one document: a mono index numeral in the margin, a hairline rule that draws
 * itself, and a display heading revealed by mask.
 *
 * Agents: do NOT hand-roll section headers. Extend this if you need a variant.
 */
export function Section({
  id,
  index,
  label,
  children,
  className,
  bleed = false,
}: {
  id?: string;
  /** Mono numeral, e.g. "01". */
  index?: string;
  /** Small uppercase label beside the numeral. */
  label?: string;
  children: ReactNode;
  className?: string;
  /** Skip the shell container (for full-bleed content like marquees). */
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-label` : undefined}
      className={cn("relative scroll-mt-24", className)}
    >
      <div className={bleed ? undefined : "shell"}>
        {(index || label) && (
          <div className="mb-8 md:mb-12">
            <RuleDraw className="mb-4" />
            <div className="flex items-baseline gap-4">
              {index && (
                <span aria-hidden className="meta text-signal">
                  {index}
                </span>
              )}
              {label && (
                <h2 id={id ? `${id}-label` : undefined} className="meta">
                  {label}
                </h2>
              )}
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/**
 * The large display headline inside a section. Pass lines separately — one
 * array entry per visual line — so the mask reveal clips correctly.
 */
export function SectionTitle({
  lines,
  className,
  as = "h3",
}: {
  lines: ReactNode[];
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <RevealLines
      as={as}
      lines={lines}
      className={cn(
        "text-h2 font-medium text-balance text-ink [font-feature-settings:'ss01']",
        className,
      )}
    />
  );
}

/** Editorial emphasis — the display serif, italic. Use sparingly, for contrast. */
export function Accent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <em
      className={cn(
        "font-display font-normal not-italic italic text-signal",
        className,
      )}
    >
      {children}
    </em>
  );
}
