"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * SIGNATURE BACKGROUND — a data lattice that responds to the pointer.
 *
 * A dot grid where each node brightens and displaces slightly toward the
 * cursor. It reads as an instrument surface / sensor field, which is the visual
 * argument for Mouhannad's dashboard and monitoring work.
 *
 * Performance contract (do not regress):
 *  - Canvas 2D, DPR-capped at 2.
 *  - rAF runs ONLY while the element intersects the viewport.
 *  - A frame is painted ONLY when the image would actually differ. The loop
 *    still ticks, but `paintIfDirty` compares a quantised pointer+ink
 *    signature and returns early otherwise. Without this the canvas cleared
 *    6.2 megapixels and stroked ~1450 arcs every frame with a stationary
 *    pointer, and was the sole source of every long task on the site.
 *  - Coarse pointers never start a loop at all — `active` can never become
 *    true there, so one settled frame is the whole animation.
 *  - The canvas origin is cached; `getBoundingClientRect` is called on resize
 *    and scroll, never per pointer event.
 *  - Pointer position is read from a ref; no React state, so zero re-renders.
 *  - `prefers-reduced-motion` → one static frame, no loop at all.
 *  - Purely decorative: aria-hidden, never carries information.
 */
export function Lattice({
  className,
  spacing = 34,
  radius = 1.1,
  influence = 130,
}: {
  className?: string;
  /** px between nodes */
  spacing?: number;
  /** base dot radius in px */
  radius?: number;
  /** px radius of pointer influence */
  influence?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    // Declared here rather than beside the listener registration below: `start`
    // reads it, and `start` can be invoked by the IntersectionObserver before
    // that point in the effect body, which would be a temporal-dead-zone throw.
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;

    // Cached canvas origin. Reading getBoundingClientRect() inside
    // `pointermove` forced a layout on every event while Lenis was mutating
    // transforms — 0.23ms each under CPU throttling, and a 1000Hz mouse makes
    // that material. Refreshed on resize and scroll instead.
    let originX = 0;
    let originY = 0;
    const readOrigin = () => {
      const rect = canvas.getBoundingClientRect();
      originX = rect.left;
      originY = rect.top;
    };

    // Signature of the last painted frame. The loop used to clear a 6.2-megapixel
    // buffer and stroke ~1450 arcs every frame even when the output was
    // pixel-identical, which was the single source of every long task measured
    // on this site (31 tasks >50ms in a 3s window at 6x CPU, 69% of the main
    // thread blocked, with the pointer never moving). Now a frame is only
    // painted when the inputs actually changed.
    let lastSig = "";
    let needsPaint = true;

    // Read the ink colour from the live theme so the lattice follows dark/light.
    let inkRGB = "255,255,255";
    const readInk = () => {
      const probe = getComputedStyle(canvas).color; // inherits `currentColor`
      const m = probe.match(/-?[\d.]+/g);
      if (m && m.length >= 3) {
        inkRGB = `${Math.round(+m[0])},${Math.round(+m[1])},${Math.round(+m[2])}`;
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readInk();
      originX = rect.left;
      originY = rect.top;
      // Resizing clears the backing store, so the next frame must repaint.
      needsPaint = true;
      if (reduced) draw();
    };

    /** Paint one node into an arbitrary context, applying pointer influence. */
    const node = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      px: number,
      py: number,
      active: boolean,
    ) => {
      let alpha = 0.22;
      let r = radius;
      let ox = 0;
      let oy = 0;

      if (active && !reduced) {
        const dx = px - x;
        const dy = py - y;
        const dist = Math.hypot(dx, dy);
        if (dist < influence) {
          // Smooth falloff — quadratic, so the edge of influence is soft.
          const t = 1 - dist / influence;
          const f = t * t;
          alpha = 0.22 + f * 0.62;
          r = radius + f * 1.5;
          // Nodes lean toward the cursor: a magnetised field, not a ripple.
          ox = (dx / (dist || 1)) * f * 4.5;
          oy = (dy / (dist || 1)) * f * 4.5;
        }
      }

      c.beginPath();
      c.arc(x + ox, y + oy, r, 0, Math.PI * 2);
      c.fillStyle = `rgba(${inkRGB},${alpha})`;
      c.fill();
    };

    /**
     * Full repaint of the grid.
     *
     * MEASURED DEAD END — do not "optimise" this by caching the resting grid
     * to an offscreen canvas and blitting it with `drawImage`, redrawing only
     * the influenced window on top. It sounds strictly cheaper (≈60 arcs
     * instead of ≈1450) and it is measurably WORSE: rescaling a
     * 2880x2144 bitmap through the DPR transform every frame costs more than
     * the path fills it replaces. Measured under continuous pointer input,
     * long tasks per 3s window: 1x/2x/4x/6x CPU went 0/0/0/50 with this plain
     * loop, and 0/0/36/60 with the cached-bitmap version.
     *
     * What actually fixed the cost was not painting when nothing changed —
     * see `paintIfDirty`.
     */
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const { x: px, y: py, active } = pointer.current;

      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          node(ctx, i * spacing, j * spacing, px, py, active);
        }
      }
    };

    /** Only repaint when the inputs that affect the image have changed. */
    const paintIfDirty = () => {
      const { x, y, active } = pointer.current;
      // Quantised to whole pixels: sub-pixel pointer jitter cannot move a dot
      // by a visible amount, so it must not trigger a full repaint.
      const sig = active
        ? `${inkRGB}|${Math.round(x)},${Math.round(y)}`
        : `${inkRGB}|idle`;
      if (!needsPaint && sig === lastSig) return;
      lastSig = sig;
      needsPaint = false;
      draw();
    };

    const loop = () => {
      paintIfDirty();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || raf) return;
      // A coarse pointer never sets `active`, so the image can never change.
      // Paint one settled frame and never start a loop at all — this was
      // burning ~180 provably-identical frames every 3s on touch.
      if (!finePointer) {
        draw();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.current = {
        x: e.clientX - originX,
        y: e.clientY - originY,
        active: true,
      };
    };
    const onPointerLeave = () => {
      pointer.current.active = false;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0 },
    );

    // The cached origin moves with the page, so refresh it on scroll rather
    // than per pointer event. Passive, and it only writes two numbers.
    const onScroll = () => readOrigin();

    const ro = new ResizeObserver(resize);
    const themeObserver = new MutationObserver(() => {
      readInk();


      needsPaint = true;
      if (reduced) draw();
    });

    resize();
    io.observe(canvas);
    ro.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Coarse pointers never hover, so skip the listeners entirely on touch.
    if (finePointer && !reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [influence, radius, spacing]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      // `text-ink` is read by the effect above to derive the dot colour.
      className={cn("pointer-events-none block size-full text-ink", className)}
    />
  );
}
