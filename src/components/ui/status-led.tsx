import { cn } from "@/lib/utils";

/**
 * The status LED. A pulsing signal dot — the visual shorthand for "live" that
 * ties the site to Mouhannad's monitoring/tracking work.
 *
 * The pulse is CSS-only and is silenced by the reduced-motion rule in
 * globals.css, leaving a solid dot.
 */
export function StatusLed({
  label,
  className,
  tone = "signal",
}: {
  label: string;
  className?: string;
  tone?: "signal" | "amber";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        className,
      )}
    >
      <span aria-hidden className="relative flex size-2 shrink-0">
        {/* Halo: transform + opacity only, and it takes its colour from the
            tone rather than a hardcoded token, so an amber LED pulses amber. */}
        <span
          className={cn(
            "absolute inset-0 rounded-full motion-reduce:hidden",
            tone === "signal" ? "bg-signal" : "bg-amber",
          )}
          style={{ animation: "led-ring 2.4s var(--ease-out-quart) infinite" }}
        />
        {/* Solid core — the part that must survive reduced motion. */}
        <span
          className={cn(
            "absolute inset-0 rounded-full",
            tone === "signal" ? "bg-signal" : "bg-amber",
          )}
        />
      </span>
      <span className="meta text-ink-muted">{label}</span>
    </span>
  );
}

/** Small square tag for stack items and domains. */
export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-(--radius-hair) border border-rule px-2",
        "font-mono text-mono-xs uppercase tracking-[0.08em] text-ink-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
