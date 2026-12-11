"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type DriftProps = {
  className?: string;
  /** Vertical travel in pixels over the time the shape is on screen. */
  y?: number;
  rotate?: number;
  /** Scale reached by the time the shape leaves the screen. */
  scale?: number;
};

/** A decorative shape that moves a little as the page scrolls past it. */
export function Drift({ className, y = 70, rotate = 0, scale = 1 }: DriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const moveY = useTransform(scrollYProgress, [0, 1], [y, -y]);
  const turn = useTransform(scrollYProgress, [0, 1], [0, rotate]);
  const grow = useTransform(scrollYProgress, [0, 1], [1, scale]);

  return <motion.div ref={ref} aria-hidden="true" data-scroll-fx="" className={className} style={{ y: moveY, rotate: turn, scale: grow }} />;
}
