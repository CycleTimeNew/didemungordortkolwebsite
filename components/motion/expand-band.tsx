"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * A full-width band that arrives as an inset, rounded panel and opens out to
 * the edges of the window while it scrolls into place.
 */
export function ExpandBand({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 22%"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 12% 0% 12% round 3rem)", "inset(0% 0% 0% 0% round 0rem)"]);

  return (
    <motion.section ref={ref} data-scroll-fx="" aria-labelledby={labelledBy} className={className} style={{ clipPath }}>
      {children}
    </motion.section>
  );
}
