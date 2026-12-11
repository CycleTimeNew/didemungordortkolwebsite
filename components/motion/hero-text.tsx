"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Staggers the hero copy in once, on page load. */
export function HeroText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial="hidden"
      animate="shown"
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } }}
    >
      {children}
    </motion.div>
  );
}

export function HeroLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      variants={{ hidden: { opacity: 0, y: 22 }, shown: { opacity: 1, y: 0 } }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
