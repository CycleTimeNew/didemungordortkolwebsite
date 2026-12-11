"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Hairline at the top of the window that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      data-scroll-progress=""
      className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[3px] origin-left bg-forest"
      style={{ scaleX }}
    />
  );
}
