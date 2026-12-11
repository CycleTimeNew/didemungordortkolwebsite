"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ word, progress, from, to }: { word: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.16, 1]);
  return (
    <motion.span data-scroll-fx="" style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

/**
 * A statement that comes into focus word by word as it is scrolled through.
 * The words are ordinary inline text, so it reads normally to assistive
 * technology and without script.
 */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 58%"] });
  const words = text.split(" ");
  const span = words.length + 3;

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word key={`${word}-${index}`} word={word} progress={scrollYProgress} from={index / span} to={(index + 4) / span} />
      ))}
    </p>
  );
}
