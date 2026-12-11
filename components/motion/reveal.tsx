"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Distance travelled while fading in, in pixels. */
  distance?: number;
};

/**
 * A slow rise and fade as a block enters the viewport. Used for a few key blocks per
 * page, not for every element. Without JavaScript the block is simply visible
 * (see the noscript rule in the root layout).
 */
export function Reveal({ children, className, delay = 0, distance = 38 }: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
