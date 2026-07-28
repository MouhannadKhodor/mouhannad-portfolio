"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Magnetic hover — the element leans toward the cursor while it is over it.
 *
 * This is the ONE place the site uses a spring, because physical attraction is
 * the metaphor. Keep it low-amplitude (`strength` ≤ 0.35): a big pull reads as
 * a toy. Disabled for coarse pointers and reduced motion.
 */
export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 26, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 26, mass: 0.4 });

  const onPointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      // `style` is passed unconditionally: branching it on useReducedMotion()
      // would differ from the server render and trigger a hydration mismatch.
      // x/y start at 0 and `onPointerMove` bails out under reduced motion, so
      // the transform simply never changes for those users.
      style={{ x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  );
}
