"use client";

import { ThemeProvider as NextThemes, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/client-state";

/**
 * next-themes writes `data-theme` on <html>, which is exactly what the
 * `@custom-variant dark` in globals.css targets. Do not switch to the `class`
 * strategy without updating that variant.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      themes={["light", "dark"]}
    >
      {children}
    </NextThemes>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // Theme is unknown until hydration; render a stable placeholder so the button
  // never flashes the wrong icon or shifts layout.
  const mounted = useHydrated();

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} theme`
          : "Switch theme"
      }
      className={cn(
        "group inline-flex size-9 items-center justify-center rounded-(--radius-card)",
        "border border-rule text-ink-muted",
        "transition-colors hover:border-signal hover:text-signal",
        className,
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun aria-hidden className="size-4" />
        ) : (
          <Moon aria-hidden className="size-4" />
        )
      ) : (
        <span aria-hidden className="size-4" />
      )}
    </button>
  );
}
