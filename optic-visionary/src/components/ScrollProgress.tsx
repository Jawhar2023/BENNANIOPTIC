import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Slim accent-coloured progress bar fixed at the top of the viewport.
 * Width is driven by a spring on scrollYProgress so it feels organic.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-transparent via-[#ff2e93] to-[#ff8ec6] shadow-[0_0_18px_rgba(255,46,147,0.5)]"
      style={{ scaleX }}
    />
  );
}
