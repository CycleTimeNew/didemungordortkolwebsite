"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Wraps a vertical sequence and draws a thin line beside it as the visitor
 * scrolls through, so the steps read as one continuous path.
 */
export function ScrollLine({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 72%", "end 62%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6 });

  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      <span aria-hidden="true" className="absolute left-[0.6875rem] top-3 bottom-3 w-px bg-ink/12" />
      <motion.span
        aria-hidden="true"
        data-scroll-line=""
        className="absolute left-[0.6875rem] top-3 bottom-3 w-px origin-top bg-forest"
        style={{ scaleY }}
      />
      {children}
    </div>
  );
}
