import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  /** Delay before the reveal starts, in seconds. */
  delay?: number;
  /** Distance to travel during the reveal, in px. */
  distance?: number;
  /** Direction of the entry motion. */
  direction?: Direction;
  /** Total duration in seconds. */
  duration?: number;
  /** Starts the animation only once. */
  once?: boolean;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "span";
}

const DIRECTION_MAP: Record<Direction, (d: number) => { x: number; y: number }> = {
  up: (d) => ({ x: 0, y: d }),
  down: (d) => ({ x: 0, y: -d }),
  left: (d) => ({ x: d, y: 0 }),
  right: (d) => ({ x: -d, y: 0 }),
  none: () => ({ x: 0, y: 0 }),
};

/**
 * Lightweight scroll-reveal wrapper.
 * Wrap any block to fade + translate it in when it enters the viewport.
 * Respects prefers-reduced-motion automatically.
 */
export function Reveal({
  children,
  delay = 0,
  distance = 32,
  direction = "up",
  duration = 0.85,
  once = true,
  className,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "0px 0px -10% 0px" });
  const prefersReduced = useReducedMotion();

  const { x, y } = DIRECTION_MAP[direction](distance);

  const initial = prefersReduced
    ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
    : { opacity: 0, x, y, filter: "blur(6px)" };

  const animate = inView
    ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
    : initial;

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={initial}
      animate={animate}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
