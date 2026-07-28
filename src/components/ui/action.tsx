import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The site has exactly THREE action treatments. Do not invent a fourth.
 *
 *  signal — the one high-emphasis CTA per view (filled, signal colour)
 *  outline — secondary navigation-grade action (hairline border)
 *  bare   — inline text action with an animated underline
 *
 * Every variant is square-ish (radius-card = 4px). Pills are off-brand.
 */
type Variant = "signal" | "outline" | "bare";
type Size = "sm" | "md" | "lg";

// Durations and curves are intentionally absent: globals.css sets
// `--default-transition-duration`/`--default-transition-timing-function` to the
// house hover tokens (240ms, outQuart), so a bare `transition-*` is already
// on-system. Re-stating them here is what let eight hand-copied cubic-beziers
// drift out of sync with src/lib/motion.ts in the first place.
const base =
  "group/action relative inline-flex items-center justify-center gap-2 font-mono text-label uppercase tracking-[0.14em] " +
  "transition-[color,background-color,border-color,opacity] " +
  "disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  signal:
    "rounded-(--radius-card) bg-signal text-signal-ink hover:bg-ink hover:text-paper",
  outline:
    "rounded-(--radius-card) border border-rule-strong text-ink hover:border-signal hover:text-signal",
  bare: "text-ink hover:text-signal",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3",
  md: "h-11 px-5",
  lg: "h-14 px-7",
};

type ActionProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  /** Renders the ↗ affordance. Defaults on for external links. */
  arrow?: boolean;
  className?: string;
};

export function ActionLink({
  href,
  variant = "outline",
  size = "md",
  arrow,
  className,
  children,
  ...rest
}: ActionProps & ComponentProps<typeof Link>) {
  const external = typeof href === "string" && /^(https?:|mailto:|tel:)/.test(href);
  const showArrow = arrow ?? external;

  return (
    <Link
      href={href}
      className={cn(
        base,
        variants[variant],
        variant === "bare" ? "h-auto px-0" : sizes[size],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      <span className="relative">
        {children}
        {variant === "bare" && (
          <span
            aria-hidden
            className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform group-hover/action:scale-x-100"
          />
        )}
      </span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden
          className="size-3.5 transition-transform group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5"
        />
      )}
    </Link>
  );
}

export function ActionButton({
  variant = "signal",
  size = "md",
  arrow = false,
  className,
  children,
  ...rest
}: ActionProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(
        base,
        variants[variant],
        variant === "bare" ? "h-auto px-0" : sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && <ArrowUpRight aria-hidden className="size-3.5" />}
    </button>
  );
}
