"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}=+*#";

/**
 * Terminal-style scramble. Resolves left-to-right so the word stays readable
 * while it settles — a fully random scramble is noise, this reads as decoding.
 *
 * Accessibility: the real text is always in the DOM for screen readers via an
 * `sr-only` span; the animated glyphs are aria-hidden. Reduced motion skips the
 * effect entirely. Width is reserved so hover never reflows the layout.
 */
export function ScrambleText({
  text,
  className,
  /** ms per character step */
  speed = 14,
  /** trigger on hover (default) or once on mount */
  trigger = "hover",
}: {
  text: string;
  className?: string;
  speed?: number;
  trigger?: "hover" | "mount";
}) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const frame = useRef<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = null;
  }, []);

  const run = useCallback(() => {
    if (reduced) return;
    stop();
    let step = 0;
    const total = text.length;

    timer.current = setInterval(() => {
      step += 1;
      // `ceil`, not `floor`: with `floor` the first frame after hover had ZERO
      // settled characters, so the nav label rendered as pure noise at the
      // exact moment of interaction. `ceil` locks the first character
      // immediately, so the word only ever decodes — it is never destroyed.
      const settled = Math.ceil(step / 2);
      setDisplay(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < settled) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (settled >= total) {
        stop();
        setDisplay(text);
      }
    }, speed);
  }, [reduced, speed, stop, text]);

  useEffect(() => {
    if (trigger === "mount") run();
    return stop;
  }, [run, stop, trigger]);

  useEffect(() => stop, [stop]);

  return (
    <span
      className={cn("relative inline-block", className)}
      onMouseEnter={trigger === "hover" ? run : undefined}
      onFocus={trigger === "hover" ? run : undefined}
    >
      {/* Reserves final width so scrambling never shifts layout. */}
      <span aria-hidden className="invisible block">
        {text}
      </span>
      <span aria-hidden className="absolute inset-0 block tabular-nums">
        {display}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
