import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * A magnetic, two-layer cursor inspired by premium fashion sites.
 * - A small accent dot follows the mouse instantly.
 * - A larger ring trails it with a soft lerp.
 * - Hovering interactive targets (a, button, [data-cursor], [role="button"], inputs)
 *   expands the ring and dims the dot.
 *
 * Hidden automatically when:
 * - the device has a coarse pointer (touch),
 * - the user prefers reduced motion.
 *
 * The cursor is portaled to <body> so no parent stacking context can hide it.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    // Place the cursor immediately so it's visible before the first move.
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1)`;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(var(--cursor-scale, 1))`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const HOVER_SELECTOR =
      'a, button, [role="button"], [data-cursor="hover"], input, select, textarea, label, summary';

    const onPointerOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(HOVER_SELECTOR)) {
        ring.style.setProperty("--cursor-scale", "1.7");
        ring.classList.add("cursor-ring-hover");
        dot.classList.add("cursor-dot-hover");
      }
    };
    const onPointerOut = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(HOVER_SELECTOR)) {
        ring.style.setProperty("--cursor-scale", "1");
        ring.classList.remove("cursor-ring-hover");
        dot.classList.remove("cursor-dot-hover");
      }
    };

    const onMouseDown = () => {
      ring.style.setProperty("--cursor-scale", "0.8");
    };
    const onMouseUp = () => {
      ring.style.setProperty(
        "--cursor-scale",
        ring.classList.contains("cursor-ring-hover") ? "1.7" : "1",
      );
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("pointerout", onPointerOut, true);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("pointerout", onPointerOut, true);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled || typeof document === "undefined") return null;

  return createPortal(
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden />
    </>,
    document.body,
  );
}
