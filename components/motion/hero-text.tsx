"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Staggers the opening copy in once, on page load. As the page scrolls on,
 * the block lifts and softens so the next section takes over.
 */
export function HeroText({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1, 0.2]);

  return (
    <motion.div
      ref={ref}
      data-scroll-fx=""
      className={className}
      style={{ y, opacity }}
      initial="hidden"
      animate="shown"
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } } }}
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
      variants={{ hidden: { opacity: 0, y: 34 }, shown: { opacity: 1, y: 0 } }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
