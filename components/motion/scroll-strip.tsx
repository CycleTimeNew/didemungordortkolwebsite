"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { Fragment, useRef } from "react";

/**
 * One line of large type that travels sideways as the page is scrolled past
 * it. Decorative: the words add nothing the surrounding sections do not say,
 * so it is hidden from assistive technology.
 */
export function ScrollStrip({ words }: { words: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["3%", "-42%"]);
  const row = [...words, ...words, ...words];

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-y border-ink/10 py-[clamp(1.5rem,3.5vw,2.75rem)]">
      <motion.div
        data-scroll-fx=""
        className="flex w-max items-center gap-[clamp(1.25rem,3.5vw,3rem)] whitespace-nowrap font-display text-[clamp(3.25rem,10vw,7.5rem)] leading-[1.05]"
        style={{ x }}
      >
        {row.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span className={index % 2 === 0 ? "text-sage-deep" : "text-forest/60"}>{word}</span>
            <span className="pebble inline-block size-[0.22em] shrink-0 bg-sand" />
          </Fragment>
        ))}
      </motion.div>
    </div>
  );
}
